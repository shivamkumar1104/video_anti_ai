import React from 'react';

/**
 * Ornate brand wordmark inspired by vintage roastery & botanical coffee-house typography.
 * "SUNLIGHT BREW" renders in large flared Cinzel Decorative serif with a custom
 * sun-blossom wreath emblem, paired with "Coffee House" underneath.
 */
export default function BrandLogo({ size = 'md', showContact = false }) {
  const isHero = size === 'hero';
  const isNav = size === 'nav';

  if (isNav) {
    return (
      <div className="flex items-center gap-2.5 select-none">
        <svg
          width="34"
          height="34"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0 text-[#6B1D1D]"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Sun rays */}
          <path
            d="M32 4V10M32 54V60M4 32H10M54 32H60M12.2 12.2L16.5 16.5M47.5 47.5L51.8 51.8M51.8 12.2L47.5 16.5M16.5 47.5L12.2 51.8"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Coffee blossom */}
          <circle cx="20" cy="18" r="3" fill="currentColor" />
          <circle cx="25" cy="14" r="2.2" fill="currentColor" />
          <path d="M16 24C16 20 19 18 22 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div className="leading-none">
          <div className="font-ornate text-[17px] md:text-[20px] font-black tracking-[0.06em] text-[#6B1D1D]">
            SUNLIGHT BREW
          </div>
          <div className="font-headline text-[12px] md:text-[13px] font-semibold tracking-[0.22em] text-primary uppercase mt-0.5">
            Coffee House
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center text-center select-none">
      {/* Ornate Sunburst & Botanical Crest */}
      <div className="relative flex flex-col items-center">
        <div className="flex items-center justify-center gap-3 md:gap-4 mb-1">
          <span className="h-[1px] w-10 md:w-16 bg-[#6B1D1D]/40" />
          <svg
            width={isHero ? 56 : 44}
            height={isHero ? 56 : 44}
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[#6B1D1D]"
            aria-hidden="true"
          >
            <path
              d="M40 8C57.673 8 72 22.327 72 40C72 57.673 57.673 72 40 72C22.327 72 8 57.673 8 40"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="40" cy="40" r="16" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="M40 16V21M40 59V64M16 40H21M59 40H64M23 23L26.5 26.5M53.5 53.5L57 57M57 23L53.5 26.5M26.5 53.5L23 57"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Botanical blossoms & leaves on left arc */}
            <circle cx="14" cy="28" r="3.5" fill="currentColor" />
            <circle cx="20" cy="18" r="4" fill="currentColor" />
            <circle cx="12" cy="39" r="2.8" fill="currentColor" />
            <path
              d="M15 33C19 31 23 33 24 37C20 38 16 37 15 33Z"
              fill="currentColor"
            />
            <path
              d="M22 22C26 20 29 22 29 26C25 27 22 25 22 22Z"
              fill="currentColor"
            />
          </svg>
          <span className="h-[1px] w-10 md:w-16 bg-[#6B1D1D]/40" />
        </div>

        {/* Main Large Brand Text */}
        <h1
          className={`font-ornate font-black tracking-[0.06em] text-[#6B1D1D] leading-[1.08] drop-shadow-sm ${
            isHero
              ? 'text-[38px] sm:text-[54px] md:text-[72px]'
              : 'text-[28px] sm:text-[36px] md:text-[42px]'
          }`}
        >
          SUNLIGHT BREW
        </h1>

        {/* Subtitle: Coffee House */}
        <p
          className={`font-headline font-bold tracking-[0.18em] text-[#6B1D1D]/90 mt-2 ${
            isHero ? 'text-[22px] sm:text-[28px] md:text-[34px]' : 'text-[18px] md:text-[22px]'
          }`}
        >
          Coffee House
        </p>
      </div>

      {/* Optional Roastery-style Contact Block */}
      {showContact && (
        <div className="w-full max-w-md mt-6 pt-5 border-t border-outline-variant/60 space-y-1.5">
          <p className="font-body-md text-[15px] text-on-surface-variant tracking-wide mb-2">
            Contact
          </p>
          <p className="font-body-md text-[15px] text-on-surface">
            <span className="font-bold">Call:</span>{' '}
            <a
              href="tel:+917207879056"
              className="font-bold text-[#6B1D1D] hover:underline"
            >
              +91- 72078 79056
            </a>
          </p>
          <p className="font-body-md text-[15px] text-on-surface">
            <span className="font-bold">Email:</span>{' '}
            <a
              href="mailto:support@sunlightbrew.co.in"
              className="text-on-surface hover:text-[#6B1D1D] hover:underline"
            >
              support@sunlightbrew.co.in
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
