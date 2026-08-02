import React from 'react';
import { Star, MessageSquare, Plus, CheckCircle2, User, MapPin } from 'lucide-react';
import { Language, Review } from '../types';
import { translations } from '../data/translations';

interface ReviewsSectionProps {
  lang: Language;
  reviews: Review[];
  onOpenRateModal: () => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  lang,
  reviews,
  onOpenRateModal,
}) => {
  const t = translations[lang];

  // Calculate average rating
  const avgRating = (
    reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)
  ).toFixed(1);

  return (
    <div className="space-y-8 py-4">
      {/* Title & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold mb-2">
            <Star className="w-3.5 h-3.5 text-amber-700 fill-amber-700" />
            <span>Customer Experiences in Ilorin</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif-natural font-bold text-stone-900 tracking-tight">
            {t.reviewsTitle}
          </h2>
          <p className="text-sm text-stone-600 mt-1">{t.reviewsSubtitle}</p>
        </div>

        <button
          onClick={onOpenRateModal}
          className="bg-amber-800 hover:bg-amber-900 text-white px-5 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-2xs transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-amber-200" />
          <span>{t.leaveReview}</span>
        </button>
      </div>

      {/* Overview Stats Bar */}
      <div className="bg-white border border-[#E7DFD3] rounded-2xl p-6 flex flex-wrap items-center justify-around gap-6 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="text-4xl font-serif-natural font-bold text-stone-900">{avgRating}</div>
          <div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <p className="text-xs text-stone-500 font-medium mt-1">Based on {reviews.length} local reviews</p>
          </div>
        </div>

        <div className="h-8 w-px bg-[#E7DFD3] hidden md:block"></div>

        <div className="text-center">
          <p className="text-2xl font-serif-natural font-bold text-emerald-800">100%</p>
          <p className="text-xs text-stone-500 font-medium">Digital Weight Accuracy</p>
        </div>

        <div className="h-8 w-px bg-[#E7DFD3] hidden md:block"></div>

        <div className="text-center">
          <p className="text-2xl font-serif-natural font-bold text-amber-900">Ilorin Wide</p>
          <p className="text-xs text-stone-500 font-medium">Fast Doorstep Delivery</p>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((rev) => {
          const productName = lang === 'ar' ? rev.productNameAr || rev.productNameEn : rev.productNameEn;

          return (
            <div
              key={rev.id}
              className="bg-white border border-[#E7DFD3] p-6 rounded-2xl space-y-4 flex flex-col justify-between shadow-xs hover:border-amber-300 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= rev.rating
                            ? 'fill-amber-500 text-amber-500'
                            : 'text-stone-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-stone-400 font-medium">{rev.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed italic">
                  "{rev.comment}"
                </p>

                {productName && (
                  <span className="inline-block bg-[#F4EFE6] text-amber-900 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-[#E7DFD3]">
                    {productName}
                  </span>
                )}
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                    <User className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="font-bold text-stone-900 leading-tight">{rev.customerName}</p>
                    <p className="text-[10px] text-stone-500 flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5 text-stone-400" />
                      {rev.location}
                    </p>
                  </div>
                </div>

                {rev.verified && (
                  <span className="text-[10px] text-emerald-800 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

