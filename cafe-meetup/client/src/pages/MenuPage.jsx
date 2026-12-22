import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useCart } from '../context/CartContext';

const CATEGORIES = ['All', 'Beverages', 'Starters', 'Main Course', 'Desserts', 'Specials'];

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [dietary, setDietary] = useState('all');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sidebarTab, setSidebarTab] = useState('cart');
  const [pastOrders, setPastOrders] = useState([]);
  const navigate = useNavigate();

  const { items: cartItems, totals, favoriteIds, addItem, updateQuantity, toggleFavorite } =
    useCart();

  useEffect(() => {
    setLoading(true);
    api
      .getMenu({ category: activeCategory, dietary, search })
      .then((res) => setMenuItems(res.items || []))
      .catch(() => setMenuItems([]))
      .finally(() => setLoading(false));
  }, [activeCategory, dietary, search]);

  useEffect(() => {
    if (sidebarTab === 'orders') {
      api
        .getOrders()
        .then((res) => setPastOrders(res.orders || []))
        .catch(() => {});
    }
  }, [sidebarTab]);

  const grouped = useMemo(() => {
    const map = new Map();
    for (const item of menuItems) {
      if (!map.has(item.category)) map.set(item.category, []);
      map.get(item.category).push(item);
    }
    return Array.from(map.entries());
  }, [menuItems]);

  const favoriteItems = useMemo(
    () => menuItems.filter((item) => favoriteIds.includes(item.id)),
    [menuItems, favoriteIds]
  );

  return (
    <div className="flex-grow flex w-full max-w-screen-2xl mx-auto">
      <div className="flex-grow flex flex-col w-full relative">
        <section className="px-margin-mobile md:px-margin-desktop py-lg md:py-xl">
          <div className="max-w-3xl mx-auto text-center mb-lg">
            <h1 className="font-ornate text-headline-lg-mobile md:text-headline-xl text-[#6B1D1D] mb-sm">
              Our Culinary Offerings
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Explore Sunlight Brew&apos;s small-batch roasts and artisanal vegetarian delights,
              crafted with passion and locally sourced ingredients.
            </p>
          </div>

          <div className="max-w-2xl mx-auto relative flex items-center">
            <span className="material-symbols-outlined absolute left-4 text-outline">search</span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for a roast, dish, ingredient, or craving..."
              className="w-full bg-surface-container-highest border-none rounded-full py-4 pl-12 pr-12 font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-[#6B1D1D] focus:bg-surface transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-4 text-on-surface-variant hover:text-[#6B1D1D] transition-colors"
                aria-label="Clear search"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-sm mt-md">
            <button
              onClick={() => setDietary('all')}
              className={`font-label-md text-label-md px-4 py-2 rounded-full border transition-colors flex items-center gap-2 ${
                dietary === 'all'
                  ? 'bg-[#F5E6D3] text-[#6B1D1D] border-[#6B1D1D]'
                  : 'bg-surface-container-high hover:bg-surface-container-highest text-on-surface border-outline-variant'
              }`}
            >
              <span>All Items</span>
            </button>
            <button
              onClick={() => setDietary('vegan')}
              className={`font-label-md text-label-md px-4 py-2 rounded-full border transition-colors flex items-center gap-2 ${
                dietary === 'vegan'
                  ? 'bg-[#F5E6D3] text-[#6B1D1D] border-[#6B1D1D]'
                  : 'bg-surface-container-high hover:bg-surface-container-highest text-on-surface border-outline-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[#10B981] icon-fill text-[18px]">
                eco
              </span>
              <span>Vegan</span>
            </button>
            <button
              onClick={() => setDietary('gluten-free')}
              className={`font-label-md text-label-md px-4 py-2 rounded-full border transition-colors flex items-center gap-2 ${
                dietary === 'gluten-free'
                  ? 'bg-[#F5E6D3] text-[#6B1D1D] border-[#6B1D1D]'
                  : 'bg-surface-container-high hover:bg-surface-container-highest text-on-surface border-outline-variant'
              }`}
            >
              <span>Gluten-Free</span>
            </button>
          </div>
        </section>

        <div className="sticky top-[68px] z-40 bg-background/95 backdrop-blur-md border-b border-surface-container-highest py-sm px-margin-mobile md:px-margin-desktop shadow-sm">
          <div className="flex overflow-x-auto no-scrollbar gap-lg md:justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap font-label-md text-label-md pb-1 px-2 transition-colors ${
                  activeCategory === cat
                    ? 'text-[#6B1D1D] border-b-2 border-[#6B1D1D] font-bold'
                    : 'text-on-surface-variant hover:text-[#6B1D1D]'
                }`}
              >
                {cat === 'All' ? 'All Categories' : cat}
              </button>
            ))}
          </div>
        </div>

        <section className="px-margin-mobile md:px-margin-desktop py-lg md:py-xl space-y-xl">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-72 rounded-xl bg-surface-container-low animate-pulse" />
              ))}
            </div>
          ) : grouped.length === 0 ? (
            <div className="text-center py-xl bg-surface-container-low rounded-xl">
              <span className="material-symbols-outlined text-4xl text-outline mb-2">
                search_off
              </span>
              <p className="font-headline-md text-headline-md text-on-surface">No dishes found</p>
              <p className="text-on-surface-variant mt-1">
                Try clearing your search or switching dietary filters.
              </p>
            </div>
          ) : (
            grouped.map(([categoryName, items]) => (
              <div key={categoryName}>
                <div className="mb-lg flex items-center gap-4">
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">
                    {categoryName}
                  </h2>
                  <div className="h-[1px] flex-grow bg-surface-container-highest" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                  {items.map((item) => {
                    const isFav = favoriteIds.includes(item.id);
                    if (item.is_featured) {
                      return (
                        <div
                          key={item.id}
                          className="col-span-1 md:col-span-2 bg-white rounded-xl ambient-shadow ambient-shadow-hover overflow-hidden flex flex-col md:flex-row relative group"
                        >
                          {item.badge && (
                            <div className="absolute top-4 left-4 z-10 bg-[#F5E6D3] text-[#6B1D1D] font-label-md text-caption px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                              <span className="material-symbols-outlined text-[14px]">star</span>
                              <span>{item.badge}</span>
                            </div>
                          )}
                          <button
                            onClick={() => toggleFavorite(item.id)}
                            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-[#6B1D1D] shadow-sm hover:scale-105 transition-transform"
                            aria-label="Toggle favorite"
                          >
                            <span
                              className={`material-symbols-outlined text-[20px] ${
                                isFav ? 'icon-fill text-error' : ''
                              }`}
                            >
                              favorite
                            </span>
                          </button>
                          <div className="w-full md:w-1/2 h-64 md:h-auto min-h-[280px] relative">
                            <img
                              src={item.image_url}
                              alt={item.name}
                              className="absolute inset-0 w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-md flex flex-col justify-between w-full md:w-1/2 bg-[#FEFDF9]">
                            <div>
                              <div className="flex justify-between items-start mb-sm gap-2 pr-8 md:pr-0">
                                <h3 className="font-headline-md text-headline-md text-[#6B1D1D]">
                                  {item.name}
                                </h3>
                                <span className="font-headline-md text-headline-md text-tertiary shrink-0">
                                  ₹{item.price_inr}
                                </span>
                              </div>
                              <p className="font-body-md text-body-md text-on-surface-variant mb-md">
                                {item.description}
                              </p>
                              {item.dietary_note && (
                                <div className="flex items-center gap-2 mb-md">
                                  <span className="material-symbols-outlined text-[#10B981] icon-fill text-[18px]">
                                    eco
                                  </span>
                                  <span className="font-caption text-caption text-on-surface-variant">
                                    {item.dietary_note}
                                  </span>
                                </div>
                              )}
                            </div>
                            <button
                              onClick={() => addItem(item)}
                              className="w-full bg-[#6B1D1D] text-white font-label-md text-label-md py-3 rounded-lg hover:bg-primary transition-colors duration-200 flex justify-center items-center gap-2 mt-auto"
                            >
                              <span className="material-symbols-outlined">add_shopping_cart</span>
                              Add to Cart
                            </button>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={item.id}
                        className="bg-white rounded-xl ambient-shadow ambient-shadow-hover flex flex-col overflow-hidden relative group"
                      >
                        <div className="h-48 relative">
                          <img
                            src={item.image_url}
                            alt={item.name}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <button
                            onClick={() => toggleFavorite(item.id)}
                            className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-[#6B1D1D] shadow-sm hover:scale-105 transition-transform"
                            aria-label="Toggle favorite"
                          >
                            <span
                              className={`material-symbols-outlined text-[18px] ${
                                isFav ? 'icon-fill text-error' : ''
                              }`}
                            >
                              favorite
                            </span>
                          </button>
                        </div>
                        <div className="p-md flex flex-col flex-grow">
                          <div className="flex justify-between items-start mb-sm gap-2">
                            <h3 className="font-headline-md text-[22px] text-on-surface">
                              {item.name}
                            </h3>
                            <span className="font-headline-md text-[22px] text-tertiary shrink-0">
                              ₹{item.price_inr}
                            </span>
                          </div>
                          <p className="font-body-md text-[14px] text-on-surface-variant mb-md line-clamp-2">
                            {item.description}
                          </p>
                          <div className="mt-auto pt-sm flex justify-between items-center border-t border-surface-container-highest">
                            <div className="flex items-center gap-1">
                              {item.is_vegan ? (
                                <>
                                  <span className="material-symbols-outlined text-[#10B981] icon-fill text-[16px]">
                                    eco
                                  </span>
                                  <span className="font-caption text-caption text-on-surface-variant">
                                    {item.dietary_note || 'Vegan'}
                                  </span>
                                </>
                              ) : (
                                <span className="font-caption text-caption text-on-surface-variant">
                                  {item.dietary_note || 'Vegetarian'}
                                </span>
                              )}
                            </div>
                            <button
                              onClick={() => addItem(item)}
                              className="text-[#6B1D1D] hover:text-tertiary transition-colors p-2 rounded-full hover:bg-surface-container"
                              aria-label={`Add ${item.name} to cart`}
                            >
                              <span className="material-symbols-outlined">add</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </section>
      </div>

      <aside className="hidden xl:flex flex-col w-80 shrink-0 bg-surface-container-low shadow-xl h-[calc(100vh-68px)] sticky top-[68px] right-0 p-md overflow-y-auto border-l border-surface-variant">
        <div className="mb-md">
          <h2 className="font-headline-md text-headline-md text-[#6B1D1D]">Your Cart</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Sunlight Brew Kitchen</p>
        </div>

        <nav className="flex flex-col gap-2 mb-md">
          {[
            { id: 'cart', icon: 'shopping_cart', label: 'Current Order' },
            { id: 'orders', icon: 'history', label: 'Past Orders' },
            { id: 'favorites', icon: 'favorite', label: 'My Favorites' },
            { id: 'rewards', icon: 'loyalty', label: 'Rewards' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSidebarTab(tab.id)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 font-label-md text-label-md transition-all text-left ${
                sidebarTab === tab.id
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="flex-grow flex flex-col gap-3 overflow-y-auto">
          {sidebarTab === 'cart' &&
            (cartItems.length === 0 ? (
              <div className="flex-grow border-2 border-dashed border-surface-container-highest rounded-xl flex items-center justify-center text-on-surface-variant opacity-60 p-4 text-center font-body-md text-caption">
                Select items from the menu to build your order.
              </div>
            ) : (
              cartItems.map((ci) => (
                <div
                  key={ci.id}
                  className="bg-surface-container-lowest rounded-xl p-3 flex items-center justify-between gap-2 ambient-shadow"
                >
                  <div className="min-w-0">
                    <p className="font-label-md text-sm text-on-surface truncate">{ci.name}</p>
                    <p className="font-caption text-caption text-tertiary">
                      ₹{ci.price_inr * ci.quantity}
                    </p>
                  </div>
                  <div className="flex items-center bg-surface-container rounded-full px-2 py-0.5 shrink-0">
                    <button
                      onClick={() => updateQuantity(ci.id, -1)}
                      className="px-1.5 text-on-surface-variant hover:text-[#6B1D1D] font-bold"
                    >
                      −
                    </button>
                    <span className="px-1.5 text-xs font-semibold">{ci.quantity}</span>
                    <button
                      onClick={() => updateQuantity(ci.id, 1)}
                      className="px-1.5 text-on-surface-variant hover:text-[#6B1D1D] font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))
            ))}

          {sidebarTab === 'orders' &&
            (pastOrders.length === 0 ? (
              <p className="text-caption text-on-surface-variant p-2">No past orders yet.</p>
            ) : (
              pastOrders.slice(0, 5).map((ord) => (
                <div
                  key={ord.id}
                  className="bg-surface-container-lowest rounded-xl p-3 text-sm ambient-shadow"
                >
                  <div className="flex justify-between font-semibold text-[#6B1D1D]">
                    <span>{ord.id}</span>
                    <span>₹{ord.total_inr}</span>
                  </div>
                  <p className="text-caption text-on-surface-variant mt-1">
                    {ord.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                  </p>
                </div>
              ))
            ))}

          {sidebarTab === 'favorites' &&
            (favoriteItems.length === 0 ? (
              <p className="text-caption text-on-surface-variant p-2">
                Tap the heart icon on any dish to save it here.
              </p>
            ) : (
              favoriteItems.map((fav) => (
                <div
                  key={fav.id}
                  className="bg-surface-container-lowest rounded-xl p-3 flex items-center justify-between gap-2 ambient-shadow"
                >
                  <div className="min-w-0">
                    <p className="font-label-md text-sm text-on-surface truncate">{fav.name}</p>
                    <p className="font-caption text-caption text-tertiary">₹{fav.price_inr}</p>
                  </div>
                  <button
                    onClick={() => addItem(fav)}
                    className="text-[#6B1D1D] hover:bg-surface-container p-1.5 rounded-full"
                    title="Add to order"
                  >
                    <span className="material-symbols-outlined text-[18px]">add</span>
                  </button>
                </div>
              ))
            ))}

          {sidebarTab === 'rewards' && (
            <div className="bg-secondary-container/60 rounded-xl p-4 text-center space-y-2">
              <span className="material-symbols-outlined text-3xl text-[#6B1D1D]">loyalty</span>
              <p className="font-headline-md text-lg text-[#6B1D1D]">Sunlight Roasters Club</p>
              <p className="font-caption text-caption text-on-surface-variant">
                Free delivery on orders above ₹1,000 and complimentary pour-over every 5th visit.
              </p>
            </div>
          )}
        </div>

        <div className="pt-md mt-auto border-t border-surface-container-highest">
          <div className="flex justify-between items-center mb-4 font-headline-md text-[18px]">
            <span>Total</span>
            <span>₹{totals.subtotal}</span>
          </div>
          <button
            onClick={() => navigate('/ordering')}
            className="w-full bg-[#6B1D1D] text-white font-label-md text-label-md py-3 rounded-lg hover:bg-primary transition-colors duration-200 shadow-md"
          >
            Checkout Now
          </button>
        </div>
      </aside>
    </div>
  );
}
