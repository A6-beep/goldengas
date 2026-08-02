import React from 'react';
import { Flame, ShieldCheck, Clock, MapPin, Phone, MessageCircle, Sparkles, Scale, Gauge, ArrowRight, ArrowLeft, Truck } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import heroTruckImg from '../assets/images/hero_lpg_truck_1785469955304.jpg';

interface AboutSectionProps {
  lang: Language;
  onNavigateToMenu: () => void;
  onNavigateToDelivery: () => void;
  onNavigateToBulk: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  lang,
  onNavigateToMenu,
  onNavigateToDelivery,
  onNavigateToBulk,
}) => {
  const t = translations[lang];
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-12 py-6">
      {/* HERO BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-[#2A2421] border border-[#3D3531] p-6 sm:p-10 lg:p-12 text-amber-50 shadow-md">
        {/* Background Decorative Warm Accent */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-900/60 border border-amber-700/50 text-amber-200 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Ilorin's Most Trusted LPG Skid Plant</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif-natural font-bold text-amber-50 tracking-tight leading-tight">
              {t.heroTitle}
            </h1>

            <p className="text-stone-300 text-base sm:text-lg font-normal leading-relaxed">
              {t.heroSubtitle}
            </p>

            {/* Call-to-action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onNavigateToMenu}
                className="bg-amber-800 hover:bg-amber-900 text-white px-6 py-3.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-xs transition cursor-pointer"
              >
                <Flame className="w-4 h-4 text-amber-300" />
                <span>{t.navMenu}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>

              <a
                href="tel:08105642834"
                className="bg-stone-800 hover:bg-stone-700 text-amber-100 px-5 py-3.5 rounded-xl font-bold text-sm flex items-center gap-2 border border-stone-700 transition"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>{t.callUs}</span>
              </a>

              <a
                href="https://wa.me/2348105642834?text=Hello%20Golden%20Gas%20Ilorin,%20I%20would%20like%20to%20order%20cooking%20gas"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-800 hover:bg-emerald-900 text-emerald-50 px-5 py-3.5 rounded-xl font-bold text-sm flex items-center gap-2 transition shadow-2xs"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                <span>{t.whatsappUs}</span>
              </a>
            </div>
          </div>

          {/* Hero Featured Image: Real LPG Delivery Truck & Skid Station */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-amber-500/20 shadow-2xl group">
              <img
                src={heroTruckImg}
                alt="Golden Gas LPG Delivery Truck loaded with cooking gas cylinders in Ilorin"
                referrerPolicy="no-referrer"
                className="w-full h-64 sm:h-80 lg:h-88 object-cover transform group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-3 left-3 right-3 bg-stone-900/85 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-stone-700/60 flex items-center justify-between text-xs text-amber-200">
                <span className="font-bold flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-amber-400" />
                  Ilorin Doorstep Delivery Truck
                </span>
                <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-semibold text-[10px]">
                  Active Fleet
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Plant Status Badge Box */}
        <div className="mt-8 pt-6 border-t border-stone-800 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-300 relative z-10">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>{t.plantHours}</span>
          </div>
          <div className="flex items-center gap-2 text-amber-100 font-semibold">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>{t.skidLocation}</span>
          </div>
        </div>
      </div>

      {/* QUICK METRICS GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white border border-[#E7DFD3] p-5 rounded-2xl flex flex-col justify-between space-y-2 shadow-xs">
          <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">{t.metricRateLabel}</span>
          <p className="text-2xl sm:text-3xl font-serif-natural font-bold text-stone-900">{t.metricRate}</p>
          <p className="text-xs text-stone-500">Standard Refill Rate</p>
        </div>

        <div className="bg-white border border-[#E7DFD3] p-5 rounded-2xl flex flex-col justify-between space-y-2 shadow-xs">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">{t.metricPurityLabel}</span>
          <p className="text-2xl sm:text-3xl font-serif-natural font-bold text-stone-900">{t.metricPurity}</p>
          <p className="text-xs text-stone-500">Zero Sludge Guarantee</p>
        </div>

        <div className="bg-white border border-[#E7DFD3] p-5 rounded-2xl flex flex-col justify-between space-y-2 shadow-xs">
          <span className="text-xs font-bold text-amber-900 uppercase tracking-wider">{t.metricSpeedLabel}</span>
          <p className="text-2xl sm:text-3xl font-serif-natural font-bold text-stone-900">{t.metricSpeed}</p>
          <p className="text-xs text-stone-500">Digital Flow Metering</p>
        </div>

        <div className="bg-white border border-[#E7DFD3] p-5 rounded-2xl flex flex-col justify-between space-y-2 shadow-xs">
          <span className="text-xs font-bold text-stone-700 uppercase tracking-wider">{t.metricDeliveryLabel}</span>
          <p className="text-2xl sm:text-3xl font-serif-natural font-bold text-stone-900">{t.metricDelivery}</p>
          <p className="text-xs text-stone-500">Across Ilorin Metropolis</p>
        </div>
      </div>

      {/* KNOW MORE ABOUT US / DETAILED STORY */}
      <div className="bg-white border border-[#E7DFD3] rounded-3xl p-6 sm:p-10 space-y-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-800">{t.aboutTitle}</span>
            <h2 className="text-2xl sm:text-4xl font-serif-natural font-bold text-stone-900 mt-1">{t.aboutHeading}</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-emerald-100 text-emerald-900 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-200">
              Verified Plant Registration
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 text-stone-700 leading-relaxed text-sm sm:text-base">
            <p>{t.aboutDesc1}</p>
            <p>{t.aboutDesc2}</p>
            
            <div className="pt-2 space-y-2.5">
              <div className="flex items-center gap-3 text-sm font-semibold text-stone-900">
                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-800 shrink-0">
                  <Scale className="w-4 h-4" />
                </div>
                <span>{t.safetyBadge1}</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-stone-900">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span>{t.safetyBadge2}</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-stone-900">
                <div className="w-8 h-8 rounded-lg bg-amber-200/60 flex items-center justify-center text-amber-900 shrink-0">
                  <Flame className="w-4 h-4" />
                </div>
                <span>{t.safetyBadge3}</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-stone-900">
                <div className="w-8 h-8 rounded-lg bg-stone-200 flex items-center justify-center text-stone-800 shrink-0">
                  <Gauge className="w-4 h-4" />
                </div>
                <span>{t.safetyBadge4}</span>
              </div>
            </div>
          </div>

          {/* Location & Quick Contact Card */}
          <div className="bg-[#F4EFE6] border border-[#E7DFD3] p-6 rounded-2xl space-y-6">
            <h3 className="text-lg font-serif-natural font-bold text-stone-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-amber-800" />
              <span>Golden Gas Skid Station Location</span>
            </h3>

            <div className="space-y-3 text-xs sm:text-sm text-stone-700">
              <div className="flex justify-between py-2 border-b border-[#E7DFD3]">
                <span className="text-stone-500">State & LGA:</span>
                <span className="font-bold text-stone-900">Ilorin East / South, Kwara State</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E7DFD3]">
                <span className="text-stone-500">Address:</span>
                <span className="font-bold text-stone-900">Fate Road, Offa Garba Area, Ilorin</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E7DFD3]">
                <span className="text-stone-500">Contact Line:</span>
                <span className="font-bold text-amber-900">08105642834</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E7DFD3]">
                <span className="text-stone-500">Serving Areas:</span>
                <span className="font-medium text-stone-800 text-right">Tanke, Fate, Adewole, Challenge, Gaa Akanbi, Taiwo, Kulende, Unilorin</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={onNavigateToDelivery}
                className="bg-amber-800 hover:bg-amber-900 text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-2xs"
              >
                <span>Request Home Service</span>
              </button>
              <button
                onClick={onNavigateToBulk}
                className="bg-white hover:bg-stone-100 text-stone-800 font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 border border-[#E7DFD3] transition cursor-pointer shadow-2xs"
              >
                <span>Schedule Bulk Gas</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

