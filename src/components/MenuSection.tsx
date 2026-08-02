import React, { useState } from 'react';
import { Flame, Star, ShoppingBag, Filter, Search, ShieldAlert, Sparkles, Plus, Check } from 'lucide-react';
import { Category, Language, Product } from '../types';
import { translations } from '../data/translations';

interface MenuSectionProps {
  lang: Language;
  products: Product[];
  onAddToCart: (product: Product, quantity: number) => void;
  onOpenRateModal: (product: Product) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  lang,
  products,
  onAddToCart,
  onOpenRateModal,
}) => {
  const t = translations[lang];
  const isAr = lang === 'ar';

  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [addedItemIds, setAddedItemIds] = useState<{ [key: string]: boolean }>({});

  const categories: { id: Category; label: string }[] = [
    { id: 'all', label: t.catAll },
    { id: 'refill', label: t.catRefill },
    { id: 'cylinders', label: t.catCylinders },
    { id: 'accessories', label: t.catAccessories },
    { id: 'safety', label: t.catSafety },
  ];

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const name = isAr ? p.nameAr : p.nameEn;
    const desc = isAr ? p.descriptionAr : p.descriptionEn;
    const matchesSearch =
      name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAdd = (product: Product) => {
    onAddToCart(product, 1);
    setAddedItemIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1800);
  };

  return (
    <div className="space-y-8 py-4">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold mb-2">
            <Flame className="w-3.5 h-3.5 text-amber-700" />
            <span>Golden Gas Plant Catalog</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif-natural font-bold text-stone-900 tracking-tight">
            {t.menuTitle}
          </h2>
          <p className="text-sm text-stone-600 mt-1 max-w-2xl">{t.menuSubtitle}</p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isAr ? 'بحث في المنتجات...' : 'Search gas items, stoves...'}
            className="w-full bg-white border border-[#E7DFD3] rounded-xl pl-9 pr-4 py-2 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                isActive
                  ? 'bg-amber-800 text-white shadow-2xs font-bold'
                  : 'bg-white text-stone-700 hover:bg-stone-100 border border-[#E7DFD3]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => {
          const name = isAr ? product.nameAr : product.nameEn;
          const desc = isAr ? product.descriptionAr : product.descriptionEn;
          const unit = isAr ? product.unitAr : product.unitEn;
          const isAdded = !!addedItemIds[product.id];

          return (
            <div
              key={product.id}
              className="bg-white border border-[#E7DFD3] hover:border-amber-400 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 group hover:shadow-md"
            >
              {/* Image & Badge Header */}
              <div className="relative h-48 overflow-hidden bg-stone-100">
                <img
                  src={product.image}
                  alt={name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent"></div>

                {product.popular && (
                  <span className="absolute top-3 left-3 bg-amber-800 text-amber-50 font-bold text-[10px] uppercase px-2 py-0.5 rounded-full shadow-2xs flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-200 fill-amber-200" />
                    {t.popularTag}
                  </span>
                )}

                <button
                  onClick={() => onOpenRateModal(product)}
                  className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-amber-900 hover:bg-white px-2.5 py-1 rounded-full text-xs font-bold border border-amber-200 flex items-center gap-1 transition cursor-pointer shadow-2xs"
                  title={t.rateThisItem}
                >
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>{product.rating}</span>
                </button>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-serif-natural font-bold text-stone-900 text-base group-hover:text-amber-800 transition line-clamp-2">
                      {name}
                    </h3>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                    {desc}
                  </p>
                </div>

                {/* Rating & Review info */}
                <div className="flex items-center justify-between text-xs text-stone-500 border-t border-stone-100 pt-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="font-bold text-stone-800">{product.rating}</span>
                    <span>{t.reviewsCount.replace('{count}', product.reviewCount.toString())}</span>
                  </div>
                  <button
                    onClick={() => onOpenRateModal(product)}
                    className="text-amber-800 hover:underline font-bold text-[11px]"
                  >
                    {t.rateThisItem}
                  </button>
                </div>

                {/* Pricing & Add Button */}
                <div className="flex items-center justify-between pt-1 gap-3">
                  <div>
                    <span className="text-xs text-stone-400 block font-medium">Price</span>
                    <span className="text-xl font-serif-natural font-bold text-stone-900">
                      ₦{product.price.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-stone-500 ml-1">/{unit}</span>
                  </div>

                  <button
                    onClick={() => handleAdd(product)}
                    disabled={isAdded}
                    className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition cursor-pointer ${
                      isAdded
                        ? 'bg-emerald-800 text-white'
                        : 'bg-amber-800 hover:bg-amber-900 text-white shadow-2xs'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-200" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 text-amber-200" />
                        <span>{t.addToCart}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-[#E7DFD3]">
          <p className="text-stone-500 text-sm font-medium">No gas products match your search.</p>
        </div>
      )}
    </div>
  );
};

