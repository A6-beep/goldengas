import { Review } from '../types';

export const initialReviews: Review[] = [
  {
    id: 'rev-1',
    productId: 'lpg-refill-12.5kg',
    productNameEn: '12.5kg Cooking Gas Refill',
    productNameAr: 'تعبئة غاز 12.5 كجم',
    customerName: 'Alhaji Abdulrahman K.',
    location: 'Tanke, Ilorin',
    rating: 5,
    comment: 'Golden Gas has the best gas quality in Ilorin! Pure blue flame with zero soot under my pots. The mass meter is 100% accurate.',
    date: '2026-07-22',
    verified: true
  },
  {
    id: 'rev-2',
    productId: 'lpg-custom-kg',
    productNameEn: 'LPG Cooking Gas Refill (Per Kg)',
    productNameAr: 'تعبئة غاز طهي (لكل كجم)',
    customerName: 'Mrs. Folake Olayemi',
    location: 'Fate Road, Ilorin',
    rating: 5,
    comment: 'I ordered home doorstep delivery for my 2 cylinders. The rider arrived in less than 30 minutes. Exceptional service in Kwara!',
    date: '2026-07-19',
    verified: true
  },
  {
    id: 'rev-3',
    productId: 'safe-auto-regulator',
    productNameEn: 'Auto-Cut Safety LPG Regulator',
    productNameAr: 'منظم غاز آمن',
    customerName: 'Dr. Ibrahim Alabi',
    location: 'Adewole Estate, Ilorin',
    rating: 5,
    comment: 'Bought the auto-cut safety regulator. Now my wife feels completely secure while cooking. Good pricing too.',
    date: '2026-07-15',
    verified: true
  },
  {
    id: 'rev-4',
    productId: 'cyl-12.5kg-composite',
    productNameEn: '12.5kg Composite Fiber Cylinder',
    productNameAr: 'أسطوانة ألياف مركبة 12.5 كجم',
    customerName: 'Chef Maryam Salami',
    location: 'Challenge Area, Ilorin',
    rating: 5,
    comment: 'The composite cylinder is so light and I can actually see the gas level inside. Thank you Golden Gas Skid!',
    date: '2026-07-10',
    verified: true
  },
  {
    id: 'rev-5',
    productId: 'lpg-refill-50kg',
    productNameEn: '50kg Industrial Gas Refill',
    productNameAr: 'تعبئة غاز صناعي 50 كجم',
    customerName: 'Manager, Harmony Bakery',
    location: 'Gaa Akanbi, Ilorin',
    rating: 5,
    comment: 'We have a weekly bulk gas delivery contract with Golden Gas for our bakery ovens. Never had a single minute of downtime.',
    date: '2026-07-02',
    verified: true
  }
];
