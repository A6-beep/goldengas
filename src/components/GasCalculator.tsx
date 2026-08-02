import React, { useState } from 'react';
import { Calculator, Flame, Plus, Minus, Check, ShoppingBag } from 'lucide-react';
import { Language, Product } from '../types';
import { translations } from '../data/translations';

interface GasCalculatorProps {
  lang: Language;
  onAddToCart: (product: Product, quantity: number, customKg?: number) => void;
}

export const GasCalculator: React.FC<GasCalculatorProps> = ({ lang, onAddToCart }) => {
  const t = translations[lang];
  const ratePerKg = 1250; // NGN 1,250 per kg
  const [kg, setKg] = useState<number>(12.5);
  const [added, setAdded] = useState<boolean>(false);

  const presets = [3, 6, 12.5, 25, 50];

  const totalPrice = Math.round(kg * ratePerKg);
  // Rough rule of thumb: 1kg gas lasts ~2.8 days for average domestic cooking for a family of 4
  const estimatedDays = Math.round(kg * 2.8);

  const handleAddCustomRefill = () => {
    const customProduct: Product = {
      id: `custom-refill-${kg}kg`,
      nameEn: `Custom LPG Refill (${kg} kg)`,
      nameAr: `تعبئة غاز مخصصة (${kg} كجم)`,
      category: 'refill',
      price: ratePerKg,
      unitEn: 'per kg',
      unitAr: 'لكل كجم',
      descriptionEn: `Custom measured ${kg}kg pure blue flame LPG gas refill.`,
      descriptionAr: `تعبئة غاز مخصصة بحجم ${kg} كجم بشعلة زرقاء نقية.`,
      rating: 5.0,
      reviewCount: 1,
      image: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=600&q=80',
    };

    onAddToCart(customProduct, 1, kg);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-white border border-[#E7DFD3] rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-serif-natural font-bold text-stone-900">{t.calcTitle}</h2>
          <p className="text-xs sm:text-sm text-stone-600">{t.calcSubtitle}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center bg-[#F4EFE6] p-6 rounded-2xl border border-[#E7DFD3]">
        {/* Controls Column */}
        <div className="space-y-6">
          {/* Preset Buttons */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-2 uppercase tracking-wider">
              {t.presetSizes}
            </label>
            <div className="flex flex-wrap gap-2">
              {presets.map((size) => (
                <button
                  key={size}
                  onClick={() => setKg(size)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    kg === size
                      ? 'bg-amber-800 text-white shadow-2xs scale-105'
                      : 'bg-white hover:bg-stone-100 text-stone-800 border border-[#E7DFD3]'
                  }`}
                >
                  {size} kg
                </button>
              ))}
            </div>
          </div>

          {/* Range Slider & Manual Input */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs font-bold text-stone-700">
              <span>{t.enterKg}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setKg((prev) => Math.max(1, Math.round((prev - 0.5) * 10) / 10))}
                  className="w-7 h-7 rounded-lg bg-white hover:bg-stone-100 text-stone-800 flex items-center justify-center border border-[#E7DFD3] font-bold"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  type="number"
                  min="0.5"
                  max="500"
                  step="0.5"
                  value={kg}
                  onChange={(e) => setKg(Math.max(0.5, parseFloat(e.target.value) || 1))}
                  className="w-20 bg-white border border-amber-800/40 rounded-lg px-2 py-1 text-center font-bold text-amber-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-800"
                />
                <span className="text-stone-500">kg</span>
                <button
                  onClick={() => setKg((prev) => Math.round((prev + 0.5) * 10) / 10)}
                  className="w-7 h-7 rounded-lg bg-white hover:bg-stone-100 text-stone-800 flex items-center justify-center border border-[#E7DFD3] font-bold"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <input
              type="range"
              min="1"
              max="50"
              step="0.5"
              value={kg <= 50 ? kg : 50}
              onChange={(e) => setKg(parseFloat(e.target.value))}
              className="w-full h-2 bg-stone-300 rounded-lg appearance-none cursor-pointer accent-amber-800"
            />
          </div>
        </div>

        {/* Output Column */}
        <div className="bg-white border border-amber-300/80 rounded-2xl p-6 text-center space-y-4 relative overflow-hidden shadow-xs">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100/40 rounded-full blur-2xl pointer-events-none"></div>

          <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">{t.estimatedCost}</span>
          <div className="text-4xl sm:text-5xl font-serif-natural font-bold text-stone-900">
            ₦{totalPrice.toLocaleString()}
          </div>
          <p className="text-xs text-stone-500 font-medium">
            ({kg} kg × ₦{ratePerKg.toLocaleString()}/kg)
          </p>

          <div className="pt-2 border-t border-stone-200 space-y-1">
            <p className="text-xs text-stone-500 font-medium">{t.estimatedUsage}</p>
            <p className="text-xs sm:text-sm font-bold text-emerald-800">
              {t.daysSupply.replace('{days}', estimatedDays.toString())}
            </p>
          </div>

          <button
            onClick={handleAddCustomRefill}
            disabled={added}
            className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer ${
              added
                ? 'bg-emerald-800 text-white'
                : 'bg-amber-800 hover:bg-amber-900 text-white shadow-2xs'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4 text-emerald-200" />
                <span>Added to Order!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4 text-amber-200" />
                <span>{t.addToCartCalc}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

