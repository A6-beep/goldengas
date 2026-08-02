import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Truck, MapPin, MessageCircle, Phone, CheckCircle2, Sparkles } from 'lucide-react';
import { CartItem, Language } from '../types';
import { translations } from '../data/translations';

interface CartDrawerProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  lang,
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const t = translations[lang];
  const isAr = lang === 'ar';

  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderSent, setOrderSent] = useState(false);

  const deliveryFee = deliveryMethod === 'delivery' ? 1000 : 0; // ₦1,000 doorstep delivery fee in Ilorin

  const subtotal = cartItems.reduce((acc, item) => {
    const itemPrice = item.customKg
      ? item.customKg * item.product.price
      : item.product.price * item.quantity;
    return acc + itemPrice;
  }, 0);

  const grandTotal = subtotal + deliveryFee;

  const generateWhatsAppUrl = () => {
    const itemsList = cartItems
      .map((item) => {
        const name = isAr ? item.product.nameAr : item.product.nameEn;
        if (item.customKg) {
          return `• ${name} (${item.customKg}kg) x 1 = ₦${(item.customKg * item.product.price).toLocaleString()}`;
        }
        return `• ${name} x ${item.quantity} = ₦${(item.product.price * item.quantity).toLocaleString()}`;
      })
      .join('%0A');

    const orderText = `*NEW GAS ORDER - GOLDEN GAS SKID ILORIN*%0A%0A*Items:*%0A${itemsList}%0A%0A*Subtotal:* ₦${subtotal.toLocaleString()}%0A*Delivery Fee:* ₦${deliveryFee.toLocaleString()} (${deliveryMethod === 'delivery' ? 'Home Delivery in Ilorin' : 'Self-Pickup at Skid'})%0A*TOTAL AMOUNT:* ₦${grandTotal.toLocaleString()}%0A%0A*Customer Name:* ${customerName || 'Customer'}%0A*Phone:* ${customerPhone || 'Not specified'}%0A*Address/Notes:* ${deliveryAddress || 'Skid Station Pickup'}`;

    return `https://wa.me/2348105642834?text=${orderText}`;
  };

  const handleCompleteOrder = (method: 'whatsapp' | 'call') => {
    setOrderSent(true);
    if (method === 'whatsapp') {
      window.open(generateWhatsAppUrl(), '_blank');
    } else {
      window.location.href = 'tel:08105642834';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white border-l border-[#E7DFD3] w-full max-w-md h-full flex flex-col justify-between text-stone-900 shadow-2xl relative">
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#E7DFD3] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-natural font-bold text-base text-stone-900">{t.cartTitle}</h3>
              <p className="text-[10px] text-stone-500">{cartItems.length} item(s)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-700 p-1.5 rounded-xl bg-stone-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content / List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto" />
              <p className="text-sm font-semibold text-stone-500">{t.cartEmpty}</p>
              <button
                onClick={onClose}
                className="bg-amber-800 hover:bg-amber-900 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-2xs cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : orderSent ? (
            <div className="py-12 text-center space-y-4 bg-[#F4EFE6] p-6 rounded-2xl border border-emerald-300">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-serif-natural font-bold text-stone-900">{t.orderSuccessTitle}</h4>
              <p className="text-xs text-stone-700 leading-relaxed">
                {t.orderSuccessMsg}
              </p>
              <div className="space-y-2 pt-2">
                <a
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-2xs"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-200" />
                  <span>{t.confirmOrderWhatsApp}</span>
                </a>
                <a
                  href="tel:08105642834"
                  className="w-full bg-white hover:bg-stone-100 text-amber-900 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 border border-[#E7DFD3] shadow-2xs"
                >
                  <Phone className="w-4 h-4 text-amber-800" />
                  <span>Call 08105642834</span>
                </a>
              </div>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                {cartItems.map((item) => {
                  const name = isAr ? item.product.nameAr : item.product.nameEn;
                  const itemPrice = item.customKg
                    ? item.customKg * item.product.price
                    : item.product.price;

                  return (
                    <div
                      key={item.product.id}
                      className="bg-[#F4EFE6] border border-[#E7DFD3] rounded-2xl p-3.5 flex items-center gap-3 justify-between"
                    >
                      <div className="w-12 h-12 rounded-xl bg-white shrink-0 overflow-hidden border border-[#E7DFD3]">
                        <img
                          src={item.product.image}
                          alt={name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-stone-900 truncate">{name}</h4>
                        <p className="text-xs font-serif-natural font-bold text-amber-900 mt-0.5">
                          ₦{(itemPrice * (item.customKg ? 1 : item.quantity)).toLocaleString()}
                        </p>
                      </div>

                      {item.customKg ? (
                        <div className="text-xs text-stone-700 font-bold bg-white px-2.5 py-1 rounded-lg border border-[#E7DFD3]">
                          {item.customKg} kg
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 bg-white px-2 py-1 rounded-lg border border-[#E7DFD3]">
                          <button
                            onClick={() => onUpdateQty(item.product.id, item.quantity - 1)}
                            className="w-5 h-5 rounded flex items-center justify-center text-stone-600 hover:text-stone-900 hover:bg-stone-100"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-4 text-center text-stone-900">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                            className="w-5 h-5 rounded flex items-center justify-center text-stone-600 hover:text-stone-900 hover:bg-stone-100"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      )}

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-stone-400 hover:text-red-700 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Order Options */}
              <div className="bg-[#F4EFE6] border border-[#E7DFD3] rounded-2xl p-4 space-y-3">
                <label className="block text-xs font-bold text-stone-700">{t.orderType}</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('delivery')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition flex flex-col items-center gap-1 cursor-pointer ${
                      deliveryMethod === 'delivery'
                        ? 'bg-amber-800 text-white font-bold shadow-2xs'
                        : 'bg-white text-stone-700 border border-[#E7DFD3] hover:bg-stone-100'
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    <span>Home Delivery</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition flex flex-col items-center gap-1 cursor-pointer ${
                      deliveryMethod === 'pickup'
                        ? 'bg-amber-800 text-white font-bold shadow-2xs'
                        : 'bg-white text-stone-700 border border-[#E7DFD3] hover:bg-stone-100'
                    }`}
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Skid Pickup</span>
                  </button>
                </div>

                {/* Form fields for contact */}
                <div className="space-y-2 pt-2">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your Name (e.g. Alhaji Sanni)"
                    className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800"
                  />
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Phone Number (e.g. 08105642834)"
                    className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800"
                  />
                  {deliveryMethod === 'delivery' && (
                    <input
                      type="text"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Delivery Address & Area in Ilorin"
                      className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800"
                    />
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer / Price Summary */}
        {cartItems.length > 0 && !orderSent && (
          <div className="p-5 border-t border-[#E7DFD3] bg-[#F4EFE6] space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-stone-600">
                <span>{t.subtotal}</span>
                <span className="font-bold text-stone-900">₦{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>{t.deliveryFee}</span>
                <span className="font-bold text-amber-900">
                  {deliveryMethod === 'delivery' ? '₦1,000' : 'FREE (Pickup)'}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-stone-900 pt-2 border-t border-stone-300">
                <span>{t.totalAmount}</span>
                <span className="text-amber-900 text-lg font-serif-natural">₦{grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => handleCompleteOrder('whatsapp')}
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-2xs"
              >
                <MessageCircle className="w-4 h-4 text-emerald-200" />
                <span>WhatsApp</span>
              </button>

              <button
                onClick={() => handleCompleteOrder('call')}
                className="bg-amber-800 hover:bg-amber-900 text-white font-bold py-3 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-2xs"
              >
                <Phone className="w-4 h-4 text-amber-200" />
                <span>Call to Order</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

