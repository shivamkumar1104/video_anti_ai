import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useCart } from '../context/CartContext';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useCart();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await api.subscribeNewsletter(email.trim());
      showToast(res.message || 'Subscribed!');
      setEmail('');
    } catch (err) {
      showToast(err.message || 'Could not subscribe');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="w-full bg-surface-container-highest border-t border-surface-variant mt-auto">
      {/* Roastery-style Centered Brand & Contact Showcase */}
      <div className="max-w-screen-2xl mx-auto px-margin-mobile md:px-margin-desktop pt-xl pb-lg flex flex-col items-center border-b border-outline-variant/40">
        <BrandLogo size="md" showContact />
      </div>

      <div className="max-w-screen-2xl mx-auto px-margin-mobile md:px-margin-desktop py-lg grid grid-cols-1 md:grid-cols-4 gap-gutter">
        <div className="flex flex-col gap-3">
          <span className="font-ornate text-lg font-bold text-[#6B1D1D]">
            SUNLIGHT BREW
          </span>
          <p className="font-caption text-caption text-on-surface-variant max-w-xs">
            © {new Date().getFullYear()} Sunlight Brew Coffee House. Artisanal Roastery &amp;
            Vegetarian Kitchen.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-label-md text-label-md text-on-surface mb-1">Explore</h4>
          <Link
            to="/menu"
            className="font-body-md text-body-md text-on-surface-variant hover:text-[#6B1D1D] hover:underline decoration-tertiary transition-all"
          >
            Menu
          </Link>
          <Link
            to="/reservations"
            className="font-body-md text-body-md text-on-surface-variant hover:text-[#6B1D1D] hover:underline decoration-tertiary transition-all"
          >
            Reservations
          </Link>
          <Link
            to="/ordering"
            className="font-body-md text-body-md text-on-surface-variant hover:text-[#6B1D1D] hover:underline decoration-tertiary transition-all"
          >
            Order Online
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-label-md text-label-md text-on-surface mb-1">About</h4>
          <Link
            to="/about"
            className="font-body-md text-body-md text-on-surface-variant hover:text-[#6B1D1D] hover:underline decoration-tertiary transition-all"
          >
            Our Story
          </Link>
          <Link
            to="/reservations"
            className="font-body-md text-body-md text-on-surface-variant hover:text-[#6B1D1D] hover:underline decoration-tertiary transition-all"
          >
            Business Hours
          </Link>
          <Link
            to="/about"
            className="font-body-md text-body-md text-on-surface-variant hover:text-[#6B1D1D] hover:underline decoration-tertiary transition-all"
          >
            Privacy &amp; Terms
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-label-md text-label-md text-on-surface mb-1">Newsletter</h4>
          <p className="font-caption text-caption text-on-surface-variant">
            Single-origin drops, tasting nights &amp; seasonal roasts.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2 mt-1">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="bg-surface border border-outline-variant rounded-md px-3 py-2 text-sm w-full focus:ring-primary focus:border-primary"
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#6B1D1D] text-white px-3 rounded-md hover:bg-primary transition-colors disabled:opacity-60"
              aria-label="Subscribe"
            >
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}
