import express from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { db } from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'sunlight-brew-api', timestamp: new Date().toISOString() });
});

app.get('/api/menu', (req, res) => {
  const { category, dietary, search } = req.query;
  let sql = 'SELECT * FROM menu_items WHERE 1=1';
  const params = [];

  if (category && category !== 'All') {
    sql += ' AND category = ?';
    params.push(category);
  }
  if (dietary === 'vegan') {
    sql += ' AND is_vegan = 1';
  } else if (dietary === 'gluten-free') {
    sql += ' AND is_gluten_free = 1';
  }
  if (search && String(search).trim()) {
    sql += ' AND (LOWER(name) LIKE ? OR LOWER(description) LIKE ?)';
    const term = `%${String(search).trim().toLowerCase()}%`;
    params.push(term, term);
  }

  sql += ' ORDER BY is_featured DESC, rowid ASC';
  const items = db.prepare(sql).all(...params);
  res.json({ items });
});

app.get('/api/favorites', (_req, res) => {
  const rows = db.prepare(`
    SELECT m.* FROM menu_items m
    INNER JOIN favorites f ON f.item_id = m.id
  `).all();
  res.json({ items: rows, ids: rows.map((r) => r.id) });
});

app.post('/api/favorites/toggle', (req, res) => {
  const { itemId } = req.body || {};
  if (!itemId) return res.status(400).json({ error: 'itemId is required' });

  const existing = db.prepare('SELECT item_id FROM favorites WHERE item_id = ?').get(itemId);
  if (existing) {
    db.prepare('DELETE FROM favorites WHERE item_id = ?').run(itemId);
    return res.json({ favorited: false, itemId });
  }
  db.prepare('INSERT INTO favorites (item_id) VALUES (?)').run(itemId);
  return res.json({ favorited: true, itemId });
});

app.get('/api/orders', (_req, res) => {
  const rows = db.prepare('SELECT * FROM orders ORDER BY created_at DESC LIMIT 20').all();
  const orders = rows.map((row) => ({
    ...row,
    items: JSON.parse(row.items_json),
  }));
  res.json({ orders });
});

app.post('/api/orders', (req, res) => {
  const { customerName, phone, streetAddress, deliveryInstructions, paymentMethod, items } = req.body || {};

  if (!customerName || !phone || !streetAddress) {
    return res.status(400).json({ error: 'Full name, phone number, and street address are required.' });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Your cart is empty.' });
  }

  let subtotal = 0;
  const resolvedItems = [];
  const findItem = db.prepare('SELECT id, name, price_inr, image_url FROM menu_items WHERE id = ?');

  for (const entry of items) {
    const qty = Math.max(1, Math.min(20, Number(entry.quantity) || 1));
    const menuItem = findItem.get(entry.id);
    if (!menuItem) {
      return res.status(400).json({ error: `Menu item not found: ${entry.id}` });
    }
    subtotal += menuItem.price_inr * qty;
    resolvedItems.push({
      id: menuItem.id,
      name: menuItem.name,
      price_inr: menuItem.price_inr,
      image_url: menuItem.image_url,
      quantity: qty,
    });
  }

  const taxes = Math.round(subtotal * 0.05 * 100) / 100;
  const deliveryFee = subtotal >= 1000 ? 0 : 40;
  const total = Math.round((subtotal + taxes + deliveryFee) * 100) / 100;
  const id = `ORD-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const createdAt = new Date().toISOString();

  db.prepare(`
    INSERT INTO orders (id, customer_name, phone, street_address, delivery_instructions, payment_method, items_json, subtotal_inr, taxes_inr, delivery_fee_inr, total_inr, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?)
  `).run(
    id,
    String(customerName).trim(),
    String(phone).trim(),
    String(streetAddress).trim(),
    deliveryInstructions ? String(deliveryInstructions).trim() : '',
    paymentMethod || 'card',
    JSON.stringify(resolvedItems),
    subtotal,
    taxes,
    deliveryFee,
    total,
    createdAt
  );

  res.status(201).json({
    order: {
      id,
      customerName,
      phone,
      streetAddress,
      deliveryInstructions: deliveryInstructions || '',
      paymentMethod: paymentMethod || 'card',
      items: resolvedItems,
      subtotal_inr: subtotal,
      taxes_inr: taxes,
      delivery_fee_inr: deliveryFee,
      total_inr: total,
      status: 'confirmed',
      created_at: createdAt,
    },
  });
});

const TIME_SLOTS = [
  { time: '12:00 PM', period: 'lunch', baseStatus: 'unavailable' },
  { time: '12:30 PM', period: 'lunch', baseStatus: 'unavailable' },
  { time: '1:00 PM', period: 'lunch', baseStatus: 'available' },
  { time: '1:30 PM', period: 'lunch', baseStatus: 'available' },
  { time: '2:00 PM', period: 'lunch', baseStatus: 'available' },
  { time: '6:00 PM', period: 'dinner', baseStatus: 'available' },
  { time: '6:30 PM', period: 'dinner', baseStatus: 'high-demand' },
  { time: '7:00 PM', period: 'dinner', baseStatus: 'available' },
  { time: '7:30 PM', period: 'dinner', baseStatus: 'available' },
  { time: '8:00 PM', period: 'dinner', baseStatus: 'unavailable' },
];

app.get('/api/reservations/availability', (req, res) => {
  const { date } = req.query;
  const targetDate = date || new Date().toISOString().slice(0, 10);

  const bookedCounts = db.prepare(`
    SELECT time_slot, COUNT(*) as cnt
    FROM reservations
    WHERE res_date = ?
    GROUP BY time_slot
  `).all(targetDate);

  const countMap = Object.fromEntries(bookedCounts.map((r) => [r.time_slot, r.cnt]));

  const slots = TIME_SLOTS.map((slot) => {
    const booked = countMap[slot.time] || 0;
    let status = slot.baseStatus;
    if (status === 'available' && booked >= 3) status = 'high-demand';
    if (booked >= 6) status = 'unavailable';
    return {
      time: slot.time,
      period: slot.period,
      status,
      bookedCount: booked,
    };
  });

  res.json({ date: targetDate, slots });
});

app.get('/api/reservations', (_req, res) => {
  const reservations = db.prepare('SELECT * FROM reservations ORDER BY created_at DESC LIMIT 20').all();
  res.json({ reservations });
});

app.post('/api/reservations', (req, res) => {
  const { resDate, timeSlot, partySize, firstName, lastName, email, phone, specialRequests } = req.body || {};

  if (!resDate || !timeSlot || !partySize || !firstName || !lastName || !email || !phone) {
    return res.status(400).json({ error: 'All required guest and booking fields must be filled.' });
  }

  const slotMeta = TIME_SLOTS.find((s) => s.time === timeSlot);
  if (!slotMeta || slotMeta.baseStatus === 'unavailable') {
    return res.status(409).json({ error: `Time slot ${timeSlot} is unavailable.` });
  }

  const id = `RES-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const createdAt = new Date().toISOString();
  const status = slotMeta.baseStatus === 'high-demand' ? 'waitlist-priority' : 'confirmed';

  db.prepare(`
    INSERT INTO reservations (id, res_date, time_slot, party_size, first_name, last_name, email, phone, special_requests, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    resDate,
    timeSlot,
    partySize,
    String(firstName).trim(),
    String(lastName).trim(),
    String(email).trim(),
    String(phone).trim(),
    specialRequests ? String(specialRequests).trim() : '',
    status,
    createdAt
  );

  res.status(201).json({
    reservation: {
      id,
      resDate,
      timeSlot,
      partySize,
      firstName,
      lastName,
      email,
      phone,
      specialRequests: specialRequests || '',
      status,
      createdAt,
    },
  });
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const createdAt = new Date().toISOString();
  const info = db.prepare(`
    INSERT INTO contact_messages (name, email, message, created_at)
    VALUES (?, ?, ?, ?)
  `).run(String(name).trim(), String(email).trim(), String(message).trim(), createdAt);

  res.status(201).json({
    ok: true,
    id: Number(info.lastInsertRowid),
    message: 'Message sent successfully! We will get back to you soon.',
  });
});

app.post('/api/newsletter', (req, res) => {
  const { email } = req.body || {};
  if (!email || !String(email).includes('@')) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  const normalized = String(email).trim().toLowerCase();
  const createdAt = new Date().toISOString();
  db.prepare(`
    INSERT OR IGNORE INTO newsletter_subscribers (email, created_at)
    VALUES (?, ?)
  `).run(normalized, createdAt);

  res.status(201).json({ ok: true, email: normalized, message: 'Subscribed to Sunlight Brew Coffee House updates!' });
});

const clientDist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Sunlight Brew Coffee House API server listening on http://localhost:${PORT}`);
});
