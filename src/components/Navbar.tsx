import React from 'react';
import { Flame, Globe, ShoppingBag, Phone, MessageCircle, MapPin } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  cartCount: number;
  onOpenCart: () => void;
  activeSection: string;
  onNavigate: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  cartCount,
  onOpenCart,
  activeSection,
  onNavigate,
}) => {
  const t = translations[lang];

  const navItems = [
    { id: 'about', label: t.navHome },
    { id: 'menu', label: t.navMenu },
    { id: 'calculator', label: t.calcTitle.split(' ')[0] + ' ' + (lang === 'ar' ? 'الحاسبة' : 'Calculator') },
    { id: 'homeservice', label: t.navServices },
    { id: 'bulk', label: t.navBulk },
    { id: 'reviews', label: t.navReviews },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md text-stone-900 border-b border-[#E7DFD3] shadow-xs">
      {/* Top Bar with location & contact */}
      <div className="bg-[#8C5228] text-amber-50 text-xs font-medium py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-semibold text-amber-100">{t.openStatus}</span>
            <span className="hidden sm:inline text-amber-300/60">•</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-amber-100">
              <MapPin className="w-3 h-3 text-amber-300" />
              {t.locationTag}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:08105642834"
              className="hover:underline flex items-center gap-1 font-bold text-amber-50"
            >
              <Phone className="w-3 h-3 text-amber-300" />
              08105642834
            </a>
            <a
              href="https://wa.me/2348105642834?text=Hello%20Golden%20Gas%20Ilorin,%20I%20want%20to%20make%20an%20inquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-800 text-emerald-100 hover:bg-emerald-900 px-2.5 py-0.5 rounded text-[11px] font-bold flex items-center gap-1 transition shadow-2xs"
            >
              <MessageCircle className="w-3 h-3 text-emerald-300" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          onClick={() => onNavigate('about')}
          className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-800 flex items-center justify-center text-amber-50 shadow-xs group-hover:bg-amber-900 transition-colors">
            <Flame className="w-6 h-6 fill-amber-100 text-amber-100" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif-natural font-bold text-xl tracking-tight text-stone-900 group-hover:text-amber-800 transition">
                {t.appName}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded border border-amber-200">
                SKID
              </span>
            </div>
            <p className="text-xs text-stone-500 font-medium">Ilorin, Kwara State</p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#F4EFE6] p-1 rounded-xl border border-[#E7DFD3]">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? 'bg-amber-800 text-white font-bold shadow-xs'
                    : 'text-stone-700 hover:text-stone-900 hover:bg-stone-200/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls: Language Switcher & Cart */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <button
            onClick={onToggleLang}
            className="flex items-center gap-1.5 bg-[#F4EFE6] hover:bg-[#EAE2D5] text-stone-800 px-3 py-1.5 rounded-xl border border-[#E7DFD3] text-xs font-bold transition cursor-pointer"
            title="Switch Language / تغيير اللغة"
          >
            <Globe className="w-4 h-4 text-amber-700" />
            <span>{t.switchLang}</span>
          </button>

          {/* Cart Icon */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 bg-amber-800 hover:bg-amber-900 text-white px-3.5 py-1.5 rounded-xl font-bold text-sm shadow-xs transition cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-amber-200" />
            <span className="hidden sm:inline">{t.navCart}</span>
            {cartCount > 0 && (
              <span className="bg-amber-100 text-amber-950 text-xs font-black px-2 py-0.5 rounded-full border border-amber-300">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
