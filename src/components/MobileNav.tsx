import React from 'react';
import { Home, Flame, Truck, Building2, Star, ShoppingBag } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface MobileNavProps {
  lang: Language;
  activeSection: string;
  onNavigate: (section: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  lang,
  activeSection,
  onNavigate,
  cartCount,
  onOpenCart,
}) => {
  const t = translations[lang];

  const tabs = [
    { id: 'about', label: t.navHome, icon: Home },
    { id: 'menu', label: t.navMenu, icon: Flame },
    { id: 'homeservice', label: lang === 'ar' ? 'التوصيل' : 'Delivery', icon: Truck },
    { id: 'bulk', label: lang === 'ar' ? 'الجملة' : 'Bulk', icon: Building2 },
    { id: 'reviews', label: lang === 'ar' ? 'التقييم' : 'Reviews', icon: Star },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F4EFE6]/95 backdrop-blur-md border-t border-[#E7DFD3] px-2 py-1.5 shadow-lg">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-lg text-xs font-medium transition cursor-pointer ${
                isActive ? 'text-amber-900 font-bold' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <div className={`p-1 rounded-lg ${isActive ? 'bg-amber-100 text-amber-800' : ''}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] mt-0.5 max-w-[50px] truncate">{tab.label}</span>
            </button>
          );
        })}

        {/* Cart Quick Tab */}
        <button
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center py-1 px-2 rounded-lg text-xs font-medium text-amber-900 cursor-pointer"
        >
          <div className="p-1 rounded-lg bg-amber-800 text-white font-bold shadow-2xs">
            <ShoppingBag className="w-5 h-5" />
          </div>
          {cartCount > 0 && (
            <span className="absolute -top-1 right-2 bg-emerald-800 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
              {cartCount}
            </span>
          )}
          <span className="text-[10px] mt-0.5 font-bold">{t.navCart}</span>
        </button>
      </div>
    </div>
  );
};

