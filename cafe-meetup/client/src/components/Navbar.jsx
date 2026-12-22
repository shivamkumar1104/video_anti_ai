import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import BrandLogo from './BrandLogo';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/reservations', label: 'Reservations' },
  { to: '/ordering', label: 'Ordering' },
  { to: '/about', label: 'About Us' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totals } = useCart();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-md shadow-sm">
      <div className="max-w-screen-2xl mx-auto flex justify-between items-center px-margin-mobile md:px-margin-desktop py-base">
        <Link to="/" className="flex items-center">
          <BrandLogo size="nav" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-gutter">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive
                  ? 'text-[#6B1D1D] border-b-2 border-[#6B1D1D] font-bold pb-1 font-label-md text-label-md transition-all duration-200'
                  : 'text-on-surface-variant hover:text-[#6B1D1D] transition-all duration-200 font-label-md text-label-md pb-1'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/ordering"
            className="relative p-2 rounded-full text-on-surface-variant hover:text-[#6B1D1D] hover:bg-surface-container transition-colors"
            title="View Order Cart"
          >
            <span className="material-symbols-outlined">shopping_bag</span>
            {totals.count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#6B1D1D] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totals.count}
              </span>
            )}
          </Link>
          <button
            onClick={() => navigate('/reservations')}
            className="bg-[#6B1D1D] text-white px-6 py-2 rounded-full font-label-md text-label-md hover:bg-primary transition-colors duration-200 shadow-sm"
          >
            Reserve Now
          </button>
        </div>

        {/* Mobile actions */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            to="/ordering"
            className="relative p-2 rounded-full text-[#6B1D1D]"
            aria-label="Cart"
          >
            <span className="material-symbols-outlined">shopping_bag</span>
            {totals.count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#6B1D1D] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totals.count}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="text-[#6B1D1D] p-1"
            aria-label="Toggle Menu"
          >
            <span className="material-symbols-outlined text-[28px]">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-t border-surface-variant px-margin-mobile py-4 flex flex-col gap-3 shadow-md">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? 'text-[#6B1D1D] font-bold py-2 border-l-4 border-[#6B1D1D] pl-3 font-label-md'
                  : 'text-on-surface-variant py-2 pl-3 font-label-md'
              }
            >
              {item.label}
            </NavLink>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              navigate('/reservations');
            }}
            className="mt-2 bg-[#6B1D1D] text-white px-6 py-2.5 rounded-full font-label-md text-label-md hover:bg-primary transition-colors"
          >
            Reserve Now
          </button>
        </div>
      )}
    </header>
  );
}
