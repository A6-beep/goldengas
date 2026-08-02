import React, { useState } from 'react';
import { X, Star, Check } from 'lucide-react';
import { Language, Product, Review } from '../types';
import { translations } from '../data/translations';

interface ReviewModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  targetProduct?: Product | null;
  onAddReview: (review: Review) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  lang,
  isOpen,
  onClose,
  products,
  targetProduct,
  onAddReview,
}) => {
  if (!isOpen) return null;

  const t = translations[lang];
  const isAr = lang === 'ar';

  const [customerName, setCustomerName] = useState('');
  const [location, setLocation] = useState('Tanke, Ilorin');
  const [selectedProductId, setSelectedProductId] = useState<string>(
    targetProduct ? targetProduct.id : ''
  );
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !comment) return;

    const chosenProduct = products.find((p) => p.id === selectedProductId);

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId: chosenProduct?.id,
      productNameEn: chosenProduct?.nameEn || 'Golden Gas Station Service',
      productNameAr: chosenProduct?.nameAr || 'خدمة محطة جولدن جاس',
      customerName,
      location: location || 'Ilorin, Kwara State',
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
      verified: true,
    };

    onAddReview(newReview);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white border border-[#E7DFD3] rounded-3xl w-full max-w-md p-6 relative space-y-5 text-stone-900 shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 p-1.5 rounded-xl bg-stone-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div>
          <h3 className="text-xl font-serif-natural font-bold text-stone-900">{t.leaveReview}</h3>
          <p className="text-xs text-stone-500">Golden Gas Skid Plant - Ilorin, Kwara State</p>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <p className="text-sm font-serif-natural font-bold text-stone-900">Thank you for rating Golden Gas!</p>
            <p className="text-xs text-stone-500">Your review has been published.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Star selector */}
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1.5">{t.ratingStars}</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 cursor-pointer transition transform hover:scale-110"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= rating
                          ? 'fill-amber-500 text-amber-500'
                          : 'text-stone-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product dropdown option */}
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Item / Service Rated</label>
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-800"
              >
                <option value="">General Skid Plant Service (Ilorin)</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {isAr ? p.nameAr : p.nameEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Customer Name */}
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">{t.yourName}</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Alhaji Mustapha / Mrs. Titilayo"
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800"
              />
            </div>

            {/* Customer Area in Ilorin */}
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">{t.reviewLocation}</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Tanke, Fate, Gaa Akanbi, Adewole, Challenge"
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800"
              />
            </div>

            {/* Comment */}
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">{t.reviewComment}</label>
              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us about the gas flame quality, weight accuracy, or delivery speed..."
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-800 hover:bg-amber-900 text-white font-bold py-3 rounded-xl text-xs transition cursor-pointer shadow-2xs"
            >
              {t.submitReview}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

