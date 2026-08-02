import React, { useState } from 'react';
import { Truck, Calendar, Clock, MapPin, Check, Phone, MessageCircle } from 'lucide-react';
import { Language, DeliveryRequest } from '../types';
import { translations } from '../data/translations';

interface HomeServiceModalProps {
  lang: Language;
  onAddDeliveryRequest: (req: DeliveryRequest) => void;
}

export const HomeServiceModal: React.FC<HomeServiceModalProps> = ({
  lang,
  onAddDeliveryRequest,
}) => {
  const t = translations[lang];

  const ilorinAreas = [
    'Tanke (BUK/Pipeline/Oke-Odo)',
    'Fate Road / Offa Garba Area',
    'Gaa Akanbi',
    'Adewole Housing Estate',
    'Challenge & Post Office Area',
    'Taiwo Isale / Taiwo Oke',
    'Kulende & Sango Area',
    'Unilorin Permanent Site / Sanrab',
    'Sawmill / Airport Road',
    'Ita-Elepa / Asa Dam Road',
    'Other Area in Ilorin',
  ];

  const cylinderOptions = ['3kg', '6kg', '12.5kg Steel', '12.5kg Composite', '25kg', '50kg Industrial'];

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [areaInIlorin, setAreaInIlorin] = useState(ilorinAreas[0]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>(['12.5kg Steel']);
  const [preferredDate, setPreferredDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [preferredTime, setPreferredTime] = useState<string>(t.timeMorning);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleSize = (size: string) => {
    if (selectedSizes.includes(size)) {
      if (selectedSizes.length > 1) {
        setSelectedSizes(selectedSizes.filter((s) => s !== size));
      }
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone || !address) return;

    const request: DeliveryRequest = {
      id: `del-${Date.now()}`,
      customerName,
      phone,
      address,
      areaInIlorin,
      serviceType: 'home_refill',
      cylinderSizes: selectedSizes,
      preferredDate,
      preferredTime,
      notes,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    onAddDeliveryRequest(request);
    setSubmitted(true);
  };

  const constructWhatsAppMsg = () => {
    const text = `*HOME SERVICE REFILL REQUEST - GOLDEN GAS ILORIN*%0A%0A*Name:* ${customerName}%0A*Phone:* ${phone}%0A*Area:* ${areaInIlorin}%0A*Address:* ${address}%0A*Cylinders:* ${selectedSizes.join(', ')}%0A*Date:* ${preferredDate}%0A*Time:* ${preferredTime}%0A*Notes:* ${notes || 'None'}`;
    return `https://wa.me/2348105642834?text=${text}`;
  };

  return (
    <div className="bg-white border border-[#E7DFD3] rounded-3xl p-6 sm:p-10 text-stone-900 shadow-xs space-y-8">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
          <Truck className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-serif-natural font-bold text-stone-900">{t.homeServiceTitle}</h2>
          <p className="text-xs sm:text-sm text-stone-600 max-w-xl">{t.homeServiceSubtitle}</p>
        </div>
      </div>

      {submitted ? (
        <div className="bg-[#F4EFE6] border border-emerald-300 rounded-2xl p-8 text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
            <Check className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-serif-natural font-bold text-stone-900">{t.homeServiceSuccess}</h3>
            <p className="text-xs text-stone-700">
              Our delivery rider in Ilorin will contact you at <span className="text-amber-900 font-bold">{phone}</span> to collect your cylinder.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
            <a
              href={constructWhatsAppMsg()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-emerald-800 hover:bg-emerald-900 text-white px-6 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-2xs"
            >
              <MessageCircle className="w-4 h-4 text-emerald-200" />
              <span>Send Request on WhatsApp</span>
            </a>
            <button
              onClick={() => setSubmitted(false)}
              className="w-full sm:w-auto bg-white hover:bg-stone-100 text-stone-800 border border-[#E7DFD3] px-5 py-3 rounded-xl font-bold text-xs shadow-2xs"
            >
              Book Another Delivery
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6 bg-[#F4EFE6] p-6 rounded-2xl border border-[#E7DFD3]">
          {/* Customer Name */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">{t.yourName} *</label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. Mr. Ibrahim Olayiwola"
              className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">{t.yourPhone} *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 08105642834"
              className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800"
            />
          </div>

          {/* Area in Ilorin */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">{t.areaInIlorin} *</label>
            <select
              value={areaInIlorin}
              onChange={(e) => setAreaInIlorin(e.target.value)}
              className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-800"
            >
              {ilorinAreas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          {/* Street Address & Landmark */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">{t.yourAddress} *</label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House No, Street Name, Near Landmark..."
              className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800"
            />
          </div>

          {/* Cylinder Sizes Selection */}
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-stone-700 mb-1.5">{t.selectCylinderSizes}</label>
            <div className="flex flex-wrap gap-2">
              {cylinderOptions.map((sz) => {
                const isSelected = selectedSizes.includes(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => toggleSize(sz)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      isSelected
                        ? 'bg-amber-800 text-white font-bold shadow-2xs'
                        : 'bg-white text-stone-800 border border-[#E7DFD3] hover:bg-stone-100'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preferred Date */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">{t.preferredDate}</label>
            <input
              type="date"
              required
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-800"
            />
          </div>

          {/* Preferred Time Slot */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">{t.preferredTimeSlot}</label>
            <select
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-800"
            >
              <option value={t.timeMorning}>{t.timeMorning}</option>
              <option value={t.timeAfternoon}>{t.timeAfternoon}</option>
              <option value={t.timeEvening}>{t.timeEvening}</option>
            </select>
          </div>

          {/* Special Notes */}
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-stone-700 mb-1.5">{t.specialNotes}</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Call before coming, gate color is blue..."
              className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800 resize-none"
            ></textarea>
          </div>

          <div className="md:col-span-2 pt-2">
            <button
              type="submit"
              className="w-full bg-amber-800 hover:bg-amber-900 text-white font-bold py-3.5 rounded-xl text-sm shadow-2xs transition cursor-pointer"
            >
              {t.submitHomeService}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

