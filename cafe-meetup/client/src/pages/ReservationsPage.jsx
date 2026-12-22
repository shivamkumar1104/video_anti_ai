import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useCart } from '../context/CartContext';

const FEATURED_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAPutinrrGRyEPT-46dBR1WcaMgGpOr9qfqvrtun5ZyU86aDjRv87Venxfj8aNrH_4ICWIKJTj4y-uUrSSaebZ5-Dxyh9_b_vfvi-2yUfVhhPg5jlOb45gjaj17nVrRKHg7sOs_mb1-6z0Jj_ERAHk0HdeYP2yzSxD6jvcHGwlXtBU4RVMwSisQXlPN3tkG_cpTK7N7ai1S1jEIu-s-qpCE1LaE9JBQ5WEBce9M6vVzcH1jOn9ilCRdycHUDUxJgPlw0bUbbbAF8mh1';
const QR_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBe8ZBXd4JnduGtkoSZ1J3ieJUCbVQPiZfZj4u0Ph3zg6BJuK7JVLehVOk7TNE5md8dvMrooOtAKe3vpdApEki2h9ZxiNRjp_5yBJxJymFogWrF6Zxkaz2hwdkHNVXLWwCwzgzOrMLLFVL-oN4ijuPNSPyQzPRL1nDMHJkX0M10w1MCLO5sUUmqkI5FyoI27v6HTfq36eJa1NWij7uhkb5-w_EAf86EHpr3CD81j1uDuWXffUDHiA5u4Ph7_w15QrXclDhu1Qkvsw89';

export default function ReservationsPage() {
  const today = new Date().toISOString().slice(0, 10);
  const [resDate, setResDate] = useState(today);
  const [partySize, setPartySize] = useState('2 Guests');
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('1:00 PM');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(null);
  const { showToast } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    api
      .getReservationAvailability(resDate)
      .then((res) => {
        const fetched = res.slots || [];
        setSlots(fetched);
        if (!fetched.some((s) => s.time === selectedSlot && s.status !== 'unavailable')) {
          const firstAvail = fetched.find((s) => s.status !== 'unavailable');
          if (firstAvail) setSelectedSlot(firstAvail.time);
        }
      })
      .catch(() => {});
  }, [resDate]);

  const lunchSlots = slots.filter((s) => s.period === 'lunch');
  const dinnerSlots = slots.filter((s) => s.period === 'dinner');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      showToast('Please select an available time slot');
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.createReservation({
        resDate,
        timeSlot: selectedSlot,
        partySize,
        firstName,
        lastName,
        email,
        phone,
        specialRequests,
      });
      setConfirmed(res.reservation);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      showToast(err.message || 'Unable to complete reservation');
    } finally {
      setSubmitting(false);
    }
  };

  const renderSlotButton = (slot) => {
    const isDisabled = slot.status === 'unavailable';
    const isSelected = selectedSlot === slot.time;
    const isHighDemand = slot.status === 'high-demand';

    return (
      <button
        key={slot.time}
        type="button"
        disabled={isDisabled}
        onClick={() => setSelectedSlot(slot.time)}
        className={`py-2 px-1 text-center rounded-lg font-label-md text-label-md relative overflow-hidden transition-all ${
          isSelected
            ? 'bg-[#6B1D1D] text-white shadow-sm -translate-y-0.5'
            : 'border border-outline-variant text-on-surface-variant hover:border-[#6B1D1D] hover:text-[#6B1D1D]'
        } disabled:opacity-50 disabled:bg-surface-variant disabled:cursor-not-allowed`}
      >
        {slot.time}
        {isHighDemand && !isSelected && (
          <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
        )}
      </button>
    );
  };

  return (
    <main className="flex-grow w-full max-w-screen-2xl mx-auto px-margin-mobile md:px-margin-desktop py-lg md:py-xl grid grid-cols-1 lg:grid-cols-12 gap-lg relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="col-span-1 lg:col-span-12 mb-md text-center lg:text-left flex flex-col lg:flex-row justify-between items-center lg:items-end gap-md">
        <div className="max-w-2xl">
          <h1 className="font-ornate text-headline-lg-mobile md:text-headline-xl text-[#6B1D1D] mb-sm">
            Secure Your Table
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Join us at Sunlight Brew Coffee House for small-batch roasts and artisanal vegetarian
            dining.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[#6B1D1D] font-label-md text-label-md bg-secondary-container/40 px-4 py-2 rounded-full">
          <span className="material-symbols-outlined icon-fill">eco</span>
          <span>100% Plant-Based Kitchen</span>
        </div>
      </div>

      {confirmed ? (
        <div className="col-span-1 lg:col-span-12 flex flex-col items-center justify-center py-xl min-h-[540px]">
          <div className="bg-surface-container-lowest rounded-3xl p-lg max-w-2xl w-full text-center ambient-shadow relative overflow-hidden">
            <div className="w-20 h-20 bg-primary-container/20 rounded-full flex items-center justify-center mx-auto mb-md">
              <span className="material-symbols-outlined text-5xl text-[#6B1D1D] icon-fill">
                check_circle
              </span>
            </div>
            <h2 className="font-ornate text-headline-lg text-[#6B1D1D] mb-sm">
              Table Confirmed
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-sm">
              We look forward to serving you, <strong>{confirmed.firstName}</strong>. Booking ID:{' '}
              <span className="font-semibold text-[#6B1D1D]">{confirmed.id}</span>
            </p>
            <div className="bg-surface-container-low rounded-xl p-md flex flex-col sm:flex-row items-center justify-center gap-lg border border-outline-variant/50 text-left my-lg">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-on-surface-variant">event</span>
                  <span className="font-label-md text-label-md text-on-surface">
                    {confirmed.resDate}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-on-surface-variant">schedule</span>
                  <span className="font-label-md text-label-md text-on-surface">
                    {confirmed.timeSlot}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-on-surface-variant">group</span>
                  <span className="font-label-md text-label-md text-on-surface">
                    {confirmed.partySize}
                  </span>
                </div>
              </div>
              <div className="w-32 h-32 bg-white rounded-lg p-2 border border-outline flex items-center justify-center shrink-0">
                <img
                  src={QR_IMG}
                  alt="Reservation check-in QR code"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setConfirmed(null)}
                className="w-full sm:w-auto bg-surface-container-highest text-on-surface px-6 py-3 rounded-full font-label-md text-label-md hover:bg-surface-variant transition-colors border border-outline-variant"
              >
                Book Another Table
              </button>
              <button
                onClick={() => navigate('/menu')}
                className="w-full sm:w-auto bg-[#6B1D1D] text-white px-8 py-3 rounded-full font-label-md text-label-md hover:bg-primary transition-colors shadow-sm"
              >
                View Menu
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="col-span-1 lg:col-span-7 flex flex-col gap-lg">
            <div className="bg-surface-container-lowest rounded-2xl p-md md:p-lg ambient-shadow">
              <h2 className="font-headline-md text-headline-md text-on-surface mb-md flex items-center gap-2">
                <span className="material-symbols-outlined text-[#6B1D1D]">calendar_month</span>
                When will you join us?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md mb-lg">
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">
                    Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={resDate}
                      min={today}
                      onChange={(e) => setResDate(e.target.value)}
                      className="form-input-soft pl-10"
                    />
                    <span className="material-symbols-outlined absolute left-3 top-3.5 text-on-surface-variant/60 pointer-events-none">
                      event
                    </span>
                  </div>
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">
                    Party Size
                  </label>
                  <div className="relative">
                    <select
                      value={partySize}
                      onChange={(e) => setPartySize(e.target.value)}
                      className="form-input-soft pl-10 appearance-none"
                    >
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                      <option>5+ Guests (Call Us)</option>
                    </select>
                    <span className="material-symbols-outlined absolute left-3 top-3.5 text-on-surface-variant/60 pointer-events-none">
                      group
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-sm">
                <label className="block font-label-md text-label-md text-on-surface-variant mb-md">
                  Available Times (Lunch &amp; Dinner)
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {lunchSlots.map(renderSlotButton)}
                  <div className="col-span-full border-t border-surface-variant my-2" />
                  {dinnerSlots.map(renderSlotButton)}
                </div>
                <p className="font-caption text-caption text-on-surface-variant mt-sm flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-error rounded-full inline-block" />
                  Indicates high demand/waitlist likely.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl p-md md:p-lg ambient-shadow space-y-md">
              <h2 className="font-headline-md text-headline-md text-on-surface mb-md flex items-center gap-2">
                <span className="material-symbols-outlined text-[#6B1D1D]">person</span>
                Guest Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Aarav"
                    className="form-input-soft"
                  />
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Sharma"
                    className="form-input-soft"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aarav@example.com"
                    className="form-input-soft"
                  />
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 72078 79056"
                    className="form-input-soft"
                  />
                </div>
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">
                  Special Requests / Dietary Restrictions
                </label>
                <textarea
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Let us know if you are celebrating a special occasion or have severe allergies."
                  className="form-input-soft h-24 resize-none"
                />
              </div>

              <div className="pt-sm border-t border-surface-variant flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#6B1D1D] icon-fill">
                    check_circle
                  </span>
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    Table Status:{' '}
                    <strong className="text-on-surface">Available ({selectedSlot})</strong>
                  </span>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#6B1D1D] text-white px-8 py-3 rounded-full font-label-md text-label-md hover:bg-primary hover:-translate-y-0.5 transition-all duration-200 shadow-sm flex items-center gap-2 disabled:opacity-60"
                >
                  {submitting ? 'Booking...' : 'Book Now'}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          </form>

          <div className="col-span-1 lg:col-span-5 flex flex-col gap-lg">
            <div className="rounded-2xl overflow-hidden h-64 ambient-shadow relative group">
              <img
                src={FEATURED_IMG}
                alt="Sunlight Brew Coffee House dining room"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent flex items-end p-md">
                <p className="font-headline-md text-headline-md text-white">An Oasis of Flavor</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-md">
              <div className="bg-surface-container-low rounded-2xl p-md flex flex-col justify-between aspect-square ambient-shadow group hover:bg-secondary-container transition-colors">
                <span className="material-symbols-outlined text-4xl text-[#6B1D1D] group-hover:scale-110 transition-transform">
                  local_bar
                </span>
                <div>
                  <h3 className="font-label-md text-label-md text-on-surface">Craft Beverages</h3>
                  <p className="font-caption text-caption text-on-surface-variant mt-1">
                    Artisanal pour-overs and organic single-origin brews.
                  </p>
                </div>
              </div>
              <div className="bg-surface-container-low rounded-2xl p-md flex flex-col justify-between aspect-square ambient-shadow group hover:bg-secondary-container transition-colors">
                <span className="material-symbols-outlined text-4xl text-[#6B1D1D] group-hover:scale-110 transition-transform">
                  bakery_dining
                </span>
                <div>
                  <h3 className="font-label-md text-label-md text-on-surface">Fresh Daily</h3>
                  <p className="font-caption text-caption text-on-surface-variant mt-1">
                    House-baked sourdough and vegan pastries.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-surface-bright rounded-2xl p-md border border-outline-variant/30 ambient-shadow">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-sm">Visit Us</h3>
              <div className="flex items-start gap-3 mb-md">
                <span className="material-symbols-outlined text-[#6B1D1D] mt-1">location_on</span>
                <div>
                  <p className="font-body-md text-body-md text-on-surface">
                    Sunlight Brew Coffee House
                  </p>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Boring Road, Patna, Bihar 800001
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#6B1D1D] mt-1">schedule</span>
                <ul className="font-body-md text-body-md text-on-surface-variant space-y-1 w-full">
                  <li className="flex justify-between">
                    <span>Mon - Thu</span>
                    <span>11am - 9pm</span>
                  </li>
                  <li className="flex justify-between font-bold text-on-surface">
                    <span>Fri - Sat</span>
                    <span>11am - 11pm</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span>10am - 8pm</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
