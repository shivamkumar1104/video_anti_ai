import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useCart } from '../context/CartContext';

export default function OrderingPage() {
  const { items, totals, updateQuantity, clearCart, showToast } = useCart();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [upiId, setUpiId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (items.length === 0) {
      showToast('Your cart is empty. Add dishes from the menu first.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.createOrder({
        customerName,
        phone,
        streetAddress,
        deliveryInstructions,
        paymentMethod,
        items: items.map((i) => ({ id: i.id, quantity: i.quantity })),
      });
      setPlacedOrder(res.order);
      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      showToast(err.message || 'Could not place order');
    } finally {
      setSubmitting(false);
    }
  };

  if (placedOrder) {
    return (
      <main className="flex-grow w-full max-w-screen-2xl mx-auto px-margin-mobile md:px-margin-desktop py-xl flex items-center justify-center">
        <div className="bg-surface-container-lowest rounded-3xl p-lg max-w-xl w-full text-center ambient-shadow space-y-md">
          <div className="w-20 h-20 bg-primary-container/20 rounded-full flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-5xl text-[#6B1D1D] icon-fill">
              check_circle
            </span>
          </div>
          <h1 className="font-ornate text-headline-lg text-[#6B1D1D]">Order Confirmed</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Thank you, <strong>{placedOrder.customerName}</strong>! Your Sunlight Brew order{' '}
            <span className="font-semibold text-[#6B1D1D]">{placedOrder.id}</span> is being freshly
            prepared.
          </p>
          <div className="bg-surface-container-low rounded-xl p-md text-left space-y-2 border border-outline-variant/40">
            {placedOrder.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>
                  {item.quantity}× {item.name}
                </span>
                <span className="font-semibold">₹{item.price_inr * item.quantity}</span>
              </div>
            ))}
            <div className="border-t border-outline-variant/40 pt-2 flex justify-between font-bold text-[#6B1D1D]">
              <span>Total Paid</span>
              <span>₹{placedOrder.total_inr}</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-sm">
            <button
              onClick={() => setPlacedOrder(null)}
              className="bg-surface-container-highest text-on-surface px-6 py-3 rounded-full font-label-md text-label-md hover:bg-surface-variant"
            >
              Start New Order
            </button>
            <button
              onClick={() => navigate('/menu')}
              className="bg-[#6B1D1D] text-white px-8 py-3 rounded-full font-label-md text-label-md hover:bg-primary"
            >
              Browse Menu
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-grow w-full max-w-screen-2xl mx-auto px-margin-mobile md:px-margin-desktop py-lg">
      <form onSubmit={handleCheckout} className="flex flex-col lg:flex-row gap-lg">
        <div className="w-full lg:w-2/3 flex flex-col gap-lg">
          <div className="mb-sm">
            <h1 className="font-ornate text-headline-lg-mobile md:text-headline-xl text-[#6B1D1D] mb-xs">
              Your Order
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Review your items and complete checkout.
            </p>
          </div>

          <section className="bg-surface-container-lowest rounded-xl p-md ambient-shadow">
            <div className="flex justify-between items-center mb-md border-b border-surface-variant pb-sm">
              <h2 className="font-headline-md text-headline-md text-secondary">Items</h2>
              <button
                type="button"
                onClick={() => navigate('/menu')}
                className="font-label-md text-sm text-[#6B1D1D] hover:underline"
              >
                + Add more items
              </button>
            </div>

            {items.length === 0 ? (
              <div className="py-lg text-center text-on-surface-variant">
                <p className="mb-md">Your cart is currently empty.</p>
                <button
                  type="button"
                  onClick={() => navigate('/menu')}
                  className="bg-[#6B1D1D] text-white px-6 py-2 rounded-full font-label-md text-label-md hover:bg-primary"
                >
                  Explore Menu
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-sm border-b border-surface-variant last:border-b-0 ambient-shadow-hover p-sm rounded-lg"
                >
                  <div className="flex items-center gap-md">
                    <div
                      className="w-20 h-20 bg-cover bg-center rounded-lg shadow-sm shrink-0"
                      style={{ backgroundImage: `url('${item.image_url}')` }}
                    />
                    <div>
                      <h3 className="font-label-md text-label-md text-on-surface font-bold">
                        {item.name}
                      </h3>
                      <p className="font-caption text-caption text-on-surface-variant line-clamp-1">
                        {item.description}
                      </p>
                      {item.is_vegan ? (
                        <div className="flex items-center gap-xs mt-1">
                          <span className="material-symbols-outlined text-[#10B981] icon-fill text-[16px]">
                            eco
                          </span>
                          <span className="font-caption text-caption text-[#10B981]">Vegan</span>
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-md">
                    <div className="flex items-center bg-surface-container rounded-full px-sm py-xs">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        className="text-on-surface-variant hover:text-[#6B1D1D] px-2 font-bold"
                      >
                        −
                      </button>
                      <span className="font-label-md text-label-md px-2">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        className="text-on-surface-variant hover:text-[#6B1D1D] px-2 font-bold"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-headline-md text-[22px] text-[#6B1D1D] w-24 text-right">
                      ₹{item.price_inr * item.quantity}
                    </span>
                  </div>
                </div>
              ))
            )}
          </section>

          <section className="bg-surface-container-lowest rounded-xl p-md ambient-shadow">
            <h2 className="font-headline-md text-headline-md text-secondary mb-md border-b border-surface-variant pb-sm">
              Delivery Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div className="flex flex-col gap-xs">
                <label className="font-label-md text-label-md text-on-surface-variant">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ananya Verma"
                  className="bg-surface-container-low border-0 border-b border-surface-variant focus:border-[#6B1D1D] focus:ring-0 focus:outline-none px-sm py-xs font-body-md text-body-md transition-colors rounded-t-sm"
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label className="font-label-md text-label-md text-on-surface-variant">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 72078 79056"
                  className="bg-surface-container-low border-0 border-b border-surface-variant focus:border-[#6B1D1D] focus:ring-0 focus:outline-none px-sm py-xs font-body-md text-body-md transition-colors rounded-t-sm"
                />
              </div>
              <div className="flex flex-col gap-xs md:col-span-2">
                <label className="font-label-md text-label-md text-on-surface-variant">
                  Street Address
                </label>
                <input
                  type="text"
                  required
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  placeholder="42 Boring Canal Road, Patna"
                  className="bg-surface-container-low border-0 border-b border-surface-variant focus:border-[#6B1D1D] focus:ring-0 focus:outline-none px-sm py-xs font-body-md text-body-md transition-colors rounded-t-sm"
                />
              </div>
              <div className="flex flex-col gap-xs md:col-span-2">
                <label className="font-label-md text-label-md text-on-surface-variant">
                  Delivery Instructions (Optional)
                </label>
                <input
                  type="text"
                  value={deliveryInstructions}
                  onChange={(e) => setDeliveryInstructions(e.target.value)}
                  placeholder="Ring bell once, leave at front desk"
                  className="bg-surface-container-low border-0 border-b border-surface-variant focus:border-[#6B1D1D] focus:ring-0 focus:outline-none px-sm py-xs font-body-md text-body-md transition-colors rounded-t-sm"
                />
              </div>
            </div>
          </section>

          <section className="bg-surface-container-lowest rounded-xl p-md ambient-shadow border border-surface-variant">
            <div className="flex justify-between items-center mb-md border-b border-surface-variant pb-sm">
              <h2 className="font-headline-md text-headline-md text-secondary flex items-center gap-sm">
                <span className="material-symbols-outlined">payments</span>
                Payment Method
              </h2>
            </div>
            <div className="flex flex-col gap-sm">
              {[
                { id: 'card', icon: 'credit_card', label: 'Credit / Debit Card' },
                { id: 'upi', icon: 'qr_code_scanner', label: 'UPI / QR' },
                { id: 'wallet', icon: 'account_balance_wallet', label: 'Wallets' },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className="flex items-center p-sm border border-surface-variant rounded-lg cursor-pointer hover:bg-surface-container-low transition-colors"
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === opt.id}
                    onChange={() => setPaymentMethod(opt.id)}
                    className="text-[#6B1D1D] focus:ring-[#6B1D1D] mr-md"
                  />
                  <div className="flex-grow flex items-center gap-sm">
                    <span className="material-symbols-outlined text-secondary">{opt.icon}</span>
                    <span className="font-body-md text-body-md text-on-surface">{opt.label}</span>
                  </div>
                </label>
              ))}
            </div>

            {paymentMethod === 'card' && (
              <div className="mt-md bg-surface-bright p-md rounded-lg border border-surface-variant">
                <div className="flex flex-col gap-xs">
                  <input
                    type="text"
                    placeholder="Card Number"
                    className="bg-surface-container-lowest border-0 border-b border-surface-variant focus:border-[#6B1D1D] focus:ring-0 focus:outline-none px-sm py-xs font-body-md text-body-md transition-colors rounded-t-sm w-full mb-sm"
                  />
                  <div className="flex gap-sm">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="bg-surface-container-lowest border-0 border-b border-surface-variant focus:border-[#6B1D1D] focus:ring-0 focus:outline-none px-sm py-xs font-body-md text-body-md transition-colors rounded-t-sm w-1/2"
                    />
                    <input
                      type="text"
                      placeholder="CVC"
                      className="bg-surface-container-lowest border-0 border-b border-surface-variant focus:border-[#6B1D1D] focus:ring-0 focus:outline-none px-sm py-xs font-body-md text-body-md transition-colors rounded-t-sm w-1/2"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="mt-md bg-surface-bright p-md rounded-lg border border-surface-variant">
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="Enter UPI ID (e.g. ananya@okaxis)"
                  className="bg-surface-container-lowest border-0 border-b border-surface-variant focus:border-[#6B1D1D] focus:ring-0 focus:outline-none px-sm py-xs font-body-md text-body-md transition-colors rounded-t-sm w-full"
                />
              </div>
            )}
          </section>
        </div>

        <div className="w-full lg:w-1/3 flex flex-col gap-lg">
          <div className="glass-card rounded-xl p-md sticky top-28">
            <h3 className="font-headline-md text-headline-md text-[#6B1D1D] mb-md pb-sm border-b border-primary/20">
              Summary
            </h3>
            <div className="flex flex-col gap-sm font-body-md text-body-md text-on-surface">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{totals.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes &amp; Fees (5% GST)</span>
                <span>₹{totals.taxes}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>{totals.delivery === 0 ? 'Free' : `₹${totals.delivery}`}</span>
              </div>
              <div className="border-t border-primary/20 my-sm pt-sm flex justify-between items-center">
                <span className="font-headline-md text-headline-md text-[#6B1D1D]">Total</span>
                <span className="font-headline-lg text-headline-lg text-[#6B1D1D]">
                  ₹{totals.total}
                </span>
              </div>
            </div>
            <button
              type="submit"
              disabled={submitting || items.length === 0}
              className="w-full mt-md bg-[#6B1D1D] text-white font-label-md text-label-md py-sm rounded-lg hover:bg-primary transition-colors duration-200 shadow-md flex items-center justify-center gap-xs disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-[20px]">lock</span>
              {submitting ? 'Processing...' : 'Pay Securely'}
            </button>
            <p className="text-center font-caption text-caption text-on-surface-variant mt-sm">
              Transactions are encrypted and secure.
            </p>
          </div>
        </div>
      </form>
    </main>
  );
}
