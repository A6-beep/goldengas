import React from 'react';
import { Flame, MapPin, Phone, MessageCircle, Clock, ShieldAlert } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface FooterProps {
  lang: Language;
  onNavigate: (section: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const t = translations[lang];

  return (
    <footer className="bg-[#F4EFE6] border-t border-[#E7DFD3] text-stone-600 py-12 px-4">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-800 flex items-center justify-center text-amber-50 font-bold shadow-2xs">
                <Flame className="w-5 h-5 fill-amber-50 text-amber-50" />
              </div>
              <div>
                <span className="font-serif-natural font-bold text-lg text-stone-900 tracking-tight">{t.appName}</span>
                <p className="text-[10px] text-amber-900 font-bold uppercase tracking-wider">SKID PLANT ILORIN</p>
              </div>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Golden Gas Skid Station in Ilorin, Kwara State. Providing 100% pure blue flame LPG cooking gas, composite & steel cylinders, and doorstep delivery.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-amber-900 transition cursor-pointer">
                  {t.navHome}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-amber-900 transition cursor-pointer">
                  {t.navMenu}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('calculator')} className="hover:text-amber-900 transition cursor-pointer">
                  Gas Price & Usage Calculator
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('homeservice')} className="hover:text-amber-900 transition cursor-pointer">
                  {t.navServices}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('bulk')} className="hover:text-amber-900 transition cursor-pointer">
                  {t.navBulk}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('reviews')} className="hover:text-amber-900 transition cursor-pointer">
                  {t.navReviews}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">{t.quickContact}</h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                <span>{t.addressFull}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-800 shrink-0" />
                <a href="tel:08105642834" className="text-amber-900 font-bold hover:underline">
                  08105642834
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-800 shrink-0" />
                <a
                  href="https://wa.me/2348105642834"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-800 font-bold hover:underline"
                >
                  WhatsApp: 08105642834
                </a>
              </div>
              <div className="flex items-center gap-2 text-stone-500">
                <Clock className="w-4 h-4 text-stone-400 shrink-0" />
                <span>7:00 AM - 8:00 PM (Mon-Sat)</span>
              </div>
            </div>
          </div>

          {/* Safety Advice Box */}
          <div className="bg-white border border-[#E7DFD3] p-4 rounded-2xl space-y-2 shadow-xs">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
              <ShieldAlert className="w-4 h-4 text-amber-800" />
              <span>LPG Safety Tip</span>
            </div>
            <p className="text-[11px] text-stone-600 leading-relaxed">
              Always keep cooking gas cylinders upright in an open, ventilated area. Inspect regulator rubber seals and replace worn hoses every 2 years.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E7DFD3] flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} Golden Gas Skid Station. {t.rights}</p>
          <div className="flex items-center gap-4">
            <span>Ilorin, Kwara State, Nigeria</span>
            <span>•</span>
            <span className="text-amber-900 font-bold">08105642834</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

