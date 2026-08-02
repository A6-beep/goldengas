import React, { useState } from 'react';
import { Building2, Calendar, Check, MessageCircle, Phone, RefreshCw } from 'lucide-react';
import { Language, BulkOrderRequest } from '../types';
import { translations } from '../data/translations';

interface BulkOrderModalProps {
  lang: Language;
  onAddBulkRequest: (req: BulkOrderRequest) => void;
}

export const BulkOrderModal: React.FC<BulkOrderModalProps> = ({
  lang,
  onAddBulkRequest,
}) => {
  const t = translations[lang];

  const businessTypes = [
    { value: 'bakery', label: t.typeBakery },
    { value: 'hotel', label: t.typeHotel },
    { value: 'restaurant', label: t.typeRestaurant },
    { value: 'school', label: t.typeSchool },
    { value: 'factory', label: t.typeFactory },
    { value: 'other', label: t.typeOther },
  ];

  const frequencies = [
    { value: 'one_time', label: t.freqOneTime },
    { value: 'weekly', label: t.freqWeekly },
    { value: 'bi_weekly', label: t.freqBiWeekly },
    { value: 'monthly', label: t.freqMonthly },
  ];

  const [businessName, setBusinessName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [businessType, setBusinessType] = useState<any>('bakery');
  const [estimatedKg, setEstimatedKg] = useState<number>(100);
  const [frequency, setFrequency] = useState<any>('weekly');
  const [preferredStartDate, setPreferredStartDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [specialRequirements, setSpecialRequirements] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !phone || !address) return;

    const req: BulkOrderRequest = {
      id: `bulk-${Date.now()}`,
      businessName,
      contactPerson,
      phone,
      email,
      address,
      businessType,
      estimatedKg,
      frequency,
      preferredStartDate,
      specialRequirements,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    onAddBulkRequest(req);
    setSubmitted(true);
  };

  const constructWhatsAppMsg = () => {
    const text = `*INDUSTRIAL BULK LPG ORDER - GOLDEN GAS ILORIN*%0A%0A*Business:* ${businessName}%0A*Contact Person:* ${contactPerson}%0A*Phone:* ${phone}%0A*Type:* ${businessType}%0A*Quantity:* ${estimatedKg} kg%0A*Frequency:* ${frequency}%0A*Address:* ${address}%0A*Start Date:* ${preferredStartDate}%0A*Special Notes:* ${specialRequirements || 'None'}`;
    return `https://wa.me/2348105642834?text=${text}`;
  };

  return (
    <div className="bg-white border border-[#E7DFD3] rounded-3xl p-6 sm:p-10 text-stone-900 shadow-xs space-y-8">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
          <Building2 className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-serif-natural font-bold text-stone-900">{t.bulkTitle}</h2>
          <p className="text-xs sm:text-sm text-stone-600 max-w-xl">{t.bulkSubtitle}</p>
        </div>
      </div>

      {submitted ? (
        <div className="bg-[#F4EFE6] border border-emerald-300 rounded-2xl p-8 text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
            <Check className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-serif-natural font-bold text-stone-900">{t.bulkSuccess}</h3>
            <p className="text-xs text-stone-700 max-w-md mx-auto">
              Our Kwara State industrial account manager will contact <span className="text-amber-900 font-bold">{businessName}</span> at <span className="text-amber-900 font-bold">{phone}</span> to finalize your supply agreement.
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
              <span>Connect with Corporate Sales via WhatsApp</span>
            </a>
            <button
              onClick={() => setSubmitted(false)}
              className="w-full sm:w-auto bg-white hover:bg-stone-100 text-stone-800 border border-[#E7DFD3] px-5 py-3 rounded-xl font-bold text-xs shadow-2xs"
            >
              Submit Another Bulk Form
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6 bg-[#F4EFE6] p-6 rounded-2xl border border-[#E7DFD3]">
          {/* Business Name */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">{t.businessName} *</label>
            <input
              type="text"
              required
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="e.g. Harmony Bakery / Kwara Grand Hotel"
              className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800"
            />
          </div>

          {/* Business Type */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">{t.businessType}</label>
            <select
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-800"
            >
              {businessTypes.map((bt) => (
                <option key={bt.value} value={bt.value}>
                  {bt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Contact Person */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">Contact Person Name</label>
            <input
              type="text"
              required
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              placeholder="Manager or Procurement Officer Name"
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

          {/* Quantity in Kg */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">{t.estimatedKgMonth} *</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="25"
                step="25"
                required
                value={estimatedKg}
                onChange={(e) => setEstimatedKg(parseInt(e.target.value) || 50)}
                className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-800 font-bold"
              />
              <span className="text-xs text-stone-500 font-bold">kg</span>
            </div>
          </div>

          {/* Frequency */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">{t.frequency}</label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-800"
            >
              {frequencies.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          {/* Business Address */}
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-stone-700 mb-1.5">{t.yourAddress} *</label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Factory / Bakery / Hotel Address in Ilorin or Kwara State"
              className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800"
            />
          </div>

          {/* Start Date */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">Preferred Supply Start Date</label>
            <input
              type="date"
              required
              value={preferredStartDate}
              onChange={(e) => setPreferredStartDate(e.target.value)}
              className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-800"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">Business Email (Optional)</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="info@yourcompany.com"
              className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800"
            />
          </div>

          {/* Requirements */}
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-stone-700 mb-1.5">Special Technical / Metering Requirements</label>
            <textarea
              rows={2}
              value={specialRequirements}
              onChange={(e) => setSpecialRequirements(e.target.value)}
              placeholder="e.g. Needs manifold connection, high-pressure regulator installation, evening delivery..."
              className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800 resize-none"
            ></textarea>
          </div>

          <div className="md:col-span-2 pt-2">
            <button
              type="submit"
              className="w-full bg-amber-800 hover:bg-amber-900 text-white font-bold py-3.5 rounded-xl text-sm shadow-2xs transition cursor-pointer"
            >
              {t.submitBulk}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

