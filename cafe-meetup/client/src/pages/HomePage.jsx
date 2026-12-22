import React from 'react';
import { useNavigate } from 'react-router-dom';
import BrandLogo from '../components/BrandLogo';

const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA1nk-w0FfW1eQyO7axdfucxwTqHNvznPilT77JIuW0AVMNVqLNDJQ57m3Xe7rc2Ot_NyhBzF1uODRWCY0-zuNBB93WvoYVULdii3TkLNYHS4hb6R1xDTTcmOjSIvcHEg10_aH9jzwcAR7W8pv80D9Lz22rdyf2WtHagGYk8xckQ3yjH_QY71CUjb_pTuD8FPkgL_-Zh2FIdANWMwzdnW-z8yP-ZW2OSyHnH7awO9KzT3t-x2dhCoCmbFBp1zdYT1E6WtfIuZfm7c4z';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero Section */}
      <header className="relative w-full min-h-[780px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat w-full h-full z-0 before:content-[''] before:absolute before:inset-0 before:bg-surface/75 before:backdrop-blur-[2px]"
          style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
          aria-label="Warm, inviting coffee house interior with polished wooden tables and natural golden hour sunlight"
        />
        <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-5xl mx-auto flex flex-col items-center gap-6 py-12">
          <BrandLogo size="hero" />

          <p className="font-headline italic text-[22px] md:text-[26px] text-on-surface max-w-2xl mx-auto leading-snug">
            Small-batch artisanal roasts, golden-hour conversations, and 100% plant-forward
            culinary craft.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-2 w-full sm:w-auto justify-center">
            <button
              onClick={() => navigate('/reservations')}
              className="bg-[#6B1D1D] text-white rounded-full px-8 py-3 font-label-md text-label-md hover:bg-primary hover:-translate-y-0.5 transition-all duration-200 shadow-md"
            >
              Reserve a Table
            </button>
            <button
              onClick={() => navigate('/menu')}
              className="bg-secondary-container text-on-secondary-container rounded-full px-8 py-3 font-label-md text-label-md hover:bg-surface-tint hover:text-on-primary hover:-translate-y-0.5 transition-all duration-200 shadow-sm border border-outline-variant"
            >
              Order Online
            </button>
          </div>
        </div>
      </header>

      {/* Highlights Section (Bento Grid Style) */}
      <section className="py-xl px-margin-mobile md:px-margin-desktop bg-background w-full max-w-screen-2xl mx-auto -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {/* Highlight 1: Rating */}
          <div className="bg-surface-container-lowest rounded-xl p-md ambient-shadow ambient-shadow-hover flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center text-[#6B1D1D]">
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1", fontSize: '32px' }}
              >
                star
              </span>
            </div>
            <div>
              <h3 className="font-headline-md text-headline-md text-on-surface">4.8 Rating</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                Loved by locals &amp; travelers
              </p>
            </div>
          </div>

          {/* Highlight 2: Premium Cuisine */}
          <div className="bg-surface-container-lowest rounded-xl p-md ambient-shadow ambient-shadow-hover flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-surface-variant flex items-center justify-center text-[#6B1D1D]">
              <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>
                coffee
              </span>
            </div>
            <div>
              <h3 className="font-headline-md text-headline-md text-on-surface">
                Small-Batch Roasts
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                100% Artisanal Vegetarian
              </p>
            </div>
          </div>

          {/* Highlight 3: LGBTQ+ Friendly */}
          <div className="bg-secondary-fixed rounded-xl p-md ambient-shadow ambient-shadow-hover flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-surface-container-lowest flex items-center justify-center text-[#6B1D1D]">
              <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>
                diversity_1
              </span>
            </div>
            <div>
              <h3 className="font-headline-md text-headline-md text-on-surface">LGBTQ+ Friendly</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                Safe space for everyone
              </p>
            </div>
          </div>

          {/* Highlight 4: Women-Owned */}
          <div className="bg-[#6B1D1D] rounded-xl p-md ambient-shadow ambient-shadow-hover flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-surface-container-lowest flex items-center justify-center text-[#6B1D1D]">
              <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>
                female
              </span>
            </div>
            <div>
              <h3 className="font-headline-md text-headline-md text-white">Women-Owned</h3>
              <p className="font-body-md text-body-md text-white/80 mt-1">
                Empowering local community
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
