import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'sunlight_brew.db');
export const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS menu_items (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    price_inr INTEGER NOT NULL,
    image_url TEXT NOT NULL,
    is_vegan INTEGER DEFAULT 0,
    is_gluten_free INTEGER DEFAULT 0,
    badge TEXT,
    is_featured INTEGER DEFAULT 0,
    dietary_note TEXT
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    street_address TEXT NOT NULL,
    delivery_instructions TEXT,
    payment_method TEXT NOT NULL,
    items_json TEXT NOT NULL,
    subtotal_inr REAL NOT NULL,
    taxes_inr REAL NOT NULL,
    delivery_fee_inr REAL NOT NULL,
    total_inr REAL NOT NULL,
    status TEXT DEFAULT 'confirmed',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS reservations (
    id TEXT PRIMARY KEY,
    res_date TEXT NOT NULL,
    time_slot TEXT NOT NULL,
    party_size TEXT NOT NULL,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    special_requests TEXT,
    status TEXT DEFAULT 'confirmed',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS favorites (
    item_id TEXT PRIMARY KEY
  );

  CREATE TABLE IF NOT EXISTS contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    created_at TEXT NOT NULL
  );
`);

const SEED_MENU_ITEMS = [
  {
    id: 'bev-chocolate-coffee',
    name: 'Signature Chocolate Coffee',
    category: 'Beverages',
    description: 'Our renowned blend of artisanal espresso and rich, ethically sourced dark chocolate, topped with velvet-steamed almond milk and raw cacao dust.',
    price_inr: 450,
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBk0ATVpVOeOeAMCCkKeRWhw93drO6eyqreodfSdEDo3jWMGBDVfLx5MeUBfV_bzLUtdHcMac48Tlog7eGh-cLI7iubGZj9MjcyEcQiH0FjDH98gbWbKctXa9xZx9HQCzS6dhmmjp4igIpKnqEKtNjfaMtJ_O_sN9omCWky3kIBn40CtShpw2SYJiwaF_X0aT9Z8Puqm4RA3FrlQTW8pNkGttaDJkdFGXvJMkwq9PhS5UpkmLGiWXwt1vsrB5WgJe1cHYTXhRFrpPxc',
    is_vegan: 1,
    is_gluten_free: 1,
    badge: 'House Specialty',
    is_featured: 1,
    dietary_note: 'Vegan Option Available',
  },
  {
    id: 'bev-iced-matcha',
    name: 'Iced Matcha Latte',
    category: 'Beverages',
    description: 'Ceremonial grade matcha whisked with chilled oat milk and a touch of organic agave.',
    price_inr: 350,
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCgNpPfQNp6Ze1LoECmBMOEIl1WSIFCNo7bXOuKTNaWg88_sP4oBI9s6g6xQHgUvN7_KNMeLXp_9mxt6b2890xV7oIHD4z4tQRjnZcDNtTvaMxX24E1PLN0aBhLHfqV5Rf2Yk0ELaE-TdPFuJB6CYdkoj3sYTcrg6mCGlf6PH8dbhx4jC1oKPflw9R3YS_jUBdvzPg-ON3SMz-i02TJhSDnyYncb0bTaKS7DxvRHDZecrZOOk5sblVKrzB-74wOG9N6ts1g3vY9Us6N',
    is_vegan: 1,
    is_gluten_free: 1,
    badge: null,
    is_featured: 0,
    dietary_note: 'Vegan',
  },
  {
    id: 'bev-classic-cappuccino',
    name: 'Classic Cappuccino',
    category: 'Beverages',
    description: 'Perfectly balanced espresso topped with thick, velvety micro-foam.',
    price_inr: 280,
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0QBJph2_-zFKqo8XE_jeeJxnOpxlfs6S1bz6fWU_JQywjNRd76GYH4wmnu05B3q3XEHRfy2_4jfxHOB6IElvQ4GoQoJjQSDaQZZpu0CsPWIC9xWy_TOrAbIxHBEvdJDwmT1mQR04XUc-6djCptbHqna1Xg0iHBhU0rjOr_8maQnH0L3XphmzQrL1g-GeUlWjRiETJVCdFVQ9ZD0V4MeDgjyW1aPyfiW5nJh7D0L8zYa0uQy0VP6hc44vG_QHJLbjLIK3PQ_aC24aT',
    is_vegan: 0,
    is_gluten_free: 1,
    badge: null,
    is_featured: 0,
    dietary_note: null,
  },
  {
    id: 'bev-sunrise-elixir',
    name: 'Sunrise Elixir',
    category: 'Beverages',
    description: 'Cold-pressed orange, carrot, ginger, and a hint of turmeric for a morning boost.',
    price_inr: 300,
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAh0NMDpY8HwOayvYG5OW_Wq0sdUtCZpM94pA9MuB4HL9h1nGCDzgKVLg08tY5mZmo6-VJlIoSu7D3CNCDWZj-21PwZ3VXzl3keFGbRxz9wTuDl7cQq2vNcU-WgRfO_8yRvt-ju-XTeHvidEen3sxgruB7UCUfYbCeXEyDgZmvIejiA2AKHJuSv93L9rfjeM35Fzp7EEY56VZCxSaloDmZOFHkLuIQCCM9mcGzrPaKENQm2L-PuSfAeNMU8IPAKbRIqGeTKhd9r9y4d',
    is_vegan: 1,
    is_gluten_free: 1,
    badge: null,
    is_featured: 0,
    dietary_note: 'Vegan',
  },
  {
    id: 'bev-blooming-tea',
    name: 'Blooming Flora Tea',
    category: 'Beverages',
    description: 'Hand-tied jasmine and amaranth blossoms that unfurl elegantly in hot water.',
    price_inr: 380,
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeMxhwm74GxCMIrDTWlDvs5Ud3PII3DRSNsOZSNSwIKUul5KNulcQr4IaxMU-E9SlFkquIgY18FNF78WedDe6ZICdLmRx3rcVq5yMdGEngwcuXD29WqPJZJvat5CnDEz1KwGEwsIAIyYC99iouYd1e08-aJ1LmtR96TIWqwUGQzb2ceY8TQkqeZcelHjtoKFY78onlZiSLGTrD91pxe2Tl784a8LhiO2pX-Idc8bZQlIS5dMx_DSVFXobL0VgGdtHHL6-atw7bdTRD',
    is_vegan: 1,
    is_gluten_free: 1,
    badge: null,
    is_featured: 0,
    dietary_note: 'Vegan',
  },
  {
    id: 'str-avocado-toast',
    name: 'Artisan Avocado Toast',
    category: 'Starters',
    description: 'Thick sourdough toast topped with smashed avocado, cherry tomatoes, microgreens, red pepper flakes, and balsamic glaze.',
    price_inr: 480,
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUlkCuF6vnZDihkhnvNmyXsoIUbnomYIzq51UlGd3UYsLLqu5lK5O5ktnM6V2dtzCTEMSPuXsCeG2f94eztDP9YIxmjJSAD9okiMC4EwC-G06f14yJlYo7lz8V0VKTLAVpNChsMgajmGeiD6FKadaiXZOtMg-cD3QmrKT2b0o0droujBCL3MKPbqHzK_hD27kQzC1VMhFJHkM2zCfYaX9hCO8J722f4THorgL-CG7l-jAz03hD0Mu637pQClVSxl1HNiAX9H-P_-e8',
    is_vegan: 1,
    is_gluten_free: 0,
    badge: 'House Specialty',
    is_featured: 1,
    dietary_note: 'Vegan',
  },
  {
    id: 'str-truffle-bruschetta',
    name: 'Truffle Herb Bruschetta',
    category: 'Starters',
    description: 'Charred artisan baguette brushed with garlic olive oil, heirloom tomatoes, basil, and white truffle drizzle.',
    price_inr: 390,
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDr3b_azAvy9FmlqqxQPn46wOa7pPJ8QspPKBewYwePM70xYkWRDJMlJNnOIM6aZ5ONronkO5mXKS4bazUOe2VVXQ9b3dklb2-QqpDw9Guvz43pld11gW_G8YDkC_1r6ezy_nHSKWPqG5vxi9B7cWtPn9gsG_4joGgfet_q6OHToRlX330DarEpOG2IclkGQqq1nYdIS8K3vh2LBl807A9bwJSFUiksJpDLJnaNJ8VerwfQ8zvsrMN0Bs5flwglZ8Sm-z3i5UjJIN9S',
    is_vegan: 1,
    is_gluten_free: 0,
    badge: null,
    is_featured: 0,
    dietary_note: 'Vegan',
  },
  {
    id: 'main-wok-noodles',
    name: 'Wok-Tossed Veg Noodles',
    category: 'Main Course',
    description: 'Hand-pulled noodles stir-fried with seasonal crunchy vegetables in our signature house-made umami soy and ginger glaze, finished with toasted sesame.',
    price_inr: 650,
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_nJ_BOuo6obMjv-3fFZoKCpIO206R75uV5aR0i6PZcz4gMLTik1oPm3BYCiZUmzJh1jyT8U6f9wuhlWozMldjwYXBH9sbQ6APZmf9Cab8lGlSO2ICDrxQM2YpC-vXEPRjsxkYk2PVB2L04ET2lTHMhQ9Pkk5LnGgttKMlR5q0u0FM11W8h0qZCdYlfAgX3bZk--TptVpR8PbAhVMHu1SNYBOevN83_VpRiRWMMJrYvrEtbnlxXYFXsKatR-PHSxvFgENpuzEc79G2',
    is_vegan: 1,
    is_gluten_free: 0,
    badge: "Chef's Special",
    is_featured: 1,
    dietary_note: 'Vegan',
  },
  {
    id: 'main-mushroom-risotto',
    name: 'Wild Mushroom Risotto',
    category: 'Main Course',
    description: 'Arborio rice slow-cooked with a blend of wild forest mushrooms and aged parmesan.',
    price_inr: 850,
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHe0qYkAugj-rd99JY0QSXpPZg2f32BkW546M2Rq5_aO1E4_044ZmrZH1_HbCW_OiDw5qRE3rFZFPCQ0R28AV8LBeQZ_5tBmkLGYrGh6C1xpgM2s6UANwbGbft_aQDSFy3be6Jl6L6nXQSH-PLQ-hf8axsFT7LFHx8LjdiLrWD-5BQIQr0pF5y5pJVhfKjy77zgDMff2AQfTFlAjRgGFqhvoFwd8_a3muvLZSJVg8YaeHydDjG4gH4h8afWo86Fkgj-VHsZ-fXcsQL',
    is_vegan: 0,
    is_gluten_free: 1,
    badge: null,
    is_featured: 0,
    dietary_note: 'Gluten-Free',
  },
  {
    id: 'main-mediterranean-bowl',
    name: 'Mediterranean Bowl',
    category: 'Main Course',
    description: 'Crispy falafel, quinoa, fresh greens, kalamata olives, and house-made hummus.',
    price_inr: 720,
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEJzjGvJUHn2iqjJEIEBiUD5IvueK3wlXETYH9c0cP8gvqXpmltQyfEch_d4U4oey5DY0gGPdkOkNGysnK3Cn7wT7KpQjXzLi17ScxgENyiTvTHt1rAudyA8JmZgfa447FpBXl1mkcTn7PMlrFQBAjkAlwm1CnFpTNYa7vDDT1ZWVY3QsVNVM3h820gh8m1lpNTMBLMsO833PhK41o43VC_1llUwGA0UiAS7MUh3kWavy9c575ay_YzgiVgviLQNbEuNP2hHs7X9qn',
    is_vegan: 1,
    is_gluten_free: 1,
    badge: null,
    is_featured: 0,
    dietary_note: 'Vegan · Gluten-Free',
  },
  {
    id: 'des-vegan-croissant',
    name: 'Artisanal Vegan Croissant',
    category: 'Desserts',
    description: 'Flaky, golden-baked laminated pastry crafted with organic plant-based butter and served warm.',
    price_inr: 260,
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCn5Dtg1zSafi7rwfrA7F9RhumiBpZ6l1UwjcDPRjI2TgDQ3dspkmnW_VbfBSlv2XKNeL8hQdBbaN9_YFOQbHiUl8yJPmamO7uKGS7luQHO-YEO3eFk34pjl19lSmwVBQnSY2CRotTx-JRSE7FJ1m-GUMk0xVxHVK1XIy2bX---GSCI79Noy5NeI1Zwo6R7yrGNSYlH0PtOCtPYBHDNYpqge1JAx59fouCtklSdaH6g_4AtTL1-S33CveIAK_63ygzv69jrt5ftp2_B',
    is_vegan: 1,
    is_gluten_free: 0,
    badge: 'Fresh Daily',
    is_featured: 0,
    dietary_note: 'Vegan',
  },
  {
    id: 'des-cacao-tart',
    name: 'Dark Cacao & Hazelnut Tart',
    category: 'Desserts',
    description: 'Silky single-origin dark chocolate ganache over a toasted hazelnut almond crust.',
    price_inr: 420,
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBk0ATVpVOeOeAMCCkKeRWhw93drO6eyqreodfSdEDo3jWMGBDVfLx5MeUBfV_bzLUtdHcMac48Tlog7eGh-cLI7iubGZj9MjcyEcQiH0FjDH98gbWbKctXa9xZx9HQCzS6dhmmjp4igIpKnqEKtNjfaMtJ_O_sN9omCWky3kIBn40CtShpw2SYJiwaF_X0aT9Z8Puqm4RA3FrlQTW8pNkGttaDJkdFGXvJMkwq9PhS5UpkmLGiWXwt1vsrB5WgJe1cHYTXhRFrpPxc',
    is_vegan: 1,
    is_gluten_free: 1,
    badge: null,
    is_featured: 0,
    dietary_note: 'Vegan · Gluten-Free',
  },
  {
    id: 'spc-patna-platter',
    name: 'Sunlight Heritage Sharing Platter',
    category: 'Specials',
    description: 'A curated tasting board featuring sourdough crostini, spiced hummus, roasted seasonal vegetables, and two ceremonial matcha lattes.',
    price_inr: 1150,
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBW_2usHiGuN6Ld303DY5j_nX6b7iP2bDUq5Rlaq9-S_IuHwDbAm5M7B1H6EyRM5w06BpZEy0NbetVrDYNCvB5JD-haTZHz62eT425jgfVndYNylzfCBanwTU63ynGLjz_3inytc0rNtkA2Fy91JRAo7aoJ3XN6ofpXhAw91jE3CKZtauH0NyFfONwC7iajnneZJN9TjIbwdKtBJr8NBMGUGlzL1MK6H-3uHzmMh5g9om6fQyMYaV-w3-OgMUn-pN3pIFsINH2hqOtV',
    is_vegan: 1,
    is_gluten_free: 0,
    badge: "Chef's Special",
    is_featured: 1,
    dietary_note: 'Vegan',
  },
];

const countRow = db.prepare('SELECT COUNT(*) as cnt FROM menu_items').get();
if (countRow.cnt === 0) {
  const insert = db.prepare(`
    INSERT INTO menu_items (id, name, category, description, price_inr, image_url, is_vegan, is_gluten_free, badge, is_featured, dietary_note)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const item of SEED_MENU_ITEMS) {
    insert.run(
      item.id,
      item.name,
      item.category,
      item.description,
      item.price_inr,
      item.image_url,
      item.is_vegan,
      item.is_gluten_free,
      item.badge,
      item.is_featured,
      item.dietary_note
    );
  }
}

const favCount = db.prepare('SELECT COUNT(*) as cnt FROM favorites').get();
if (favCount.cnt === 0) {
  db.prepare('INSERT OR IGNORE INTO favorites (item_id) VALUES (?)').run('bev-chocolate-coffee');
  db.prepare('INSERT OR IGNORE INTO favorites (item_id) VALUES (?)').run('str-avocado-toast');
}
