export interface HealthPackage {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice: number;
  testsCount: number;
  turnaround: string;
  fastingRequired: boolean;
  recommendedFor: string;
  badge?: string;
  tests: string[];
}

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: 'preventive-health',
    slug: 'simran-preventive-health-check',
    name: 'Simran Preventive Health Check',
    subtitle: 'Comprehensive annual full-body wellness & metabolic screening',
    price: 2499,
    originalPrice: 4200,
    testsCount: 64,
    turnaround: 'Same Day Digital Report',
    fastingRequired: true,
    recommendedFor: 'Adults 25+ years seeking annual baseline preventive assessment',
    badge: 'Most Popular',
    tests: [
      'Complete Blood Count (CBC) & ESR',
      'Fasting Blood Sugar & HbA1c',
      'Complete Lipid Profile (Cholesterol, HDL, LDL, Triglycerides)',
      'Liver Function Test (LFT) — 11 Parameters',
      'Kidney Function Test (KFT) & Serum Electrolytes',
      'Thyroid Profile (T3, T4, TSH)',
      'Urine Routine & Microscopy',
      '12-Lead Digital ECG & Chest X-Ray (PA)',
      'Internal Medicine Physician Consultation',
    ],
  },
  {
    id: 'cardiac-screening',
    slug: 'simran-cardiac-screening-package',
    name: 'Simran Cardiac Screening Package',
    subtitle: 'Targeted heart health, risk marker & non-invasive cardiac evaluation',
    price: 3999,
    originalPrice: 6500,
    testsCount: 52,
    turnaround: 'Same Day Report + Cardio Consult',
    fastingRequired: true,
    recommendedFor: 'Individuals with hypertension, diabetes, family heart history, or age 35+',
    badge: 'Heart Care',
    tests: [
      '2D Echocardiography with Color Doppler',
      'Treadmill Stress Test (TMT) / Cardiac Risk Check',
      '12-Lead Electrocardiogram (ECG)',
      'hs-CRP (High Sensitivity C-Reactive Protein)',
      'Complete Lipid Profile & Apo-B Ratio',
      'Fasting Blood Sugar, HbA1c & Kidney Panel',
      'Serum Electrolytes & Complete Blood Count',
      'Chest X-Ray & Senior Cardiologist Consultation',
    ],
  },
  {
    id: 'gastro-screening',
    slug: 'simran-gastro-screening-package',
    name: 'Simran Gastro Screening Package',
    subtitle: 'Liver, pancreas, stomach & digestive health diagnostic panel',
    price: 3299,
    originalPrice: 5400,
    testsCount: 44,
    turnaround: 'Same Day Report',
    fastingRequired: true,
    recommendedFor: 'Patients experiencing acidity, bloating, fatty liver, or abdominal discomfort',
    tests: [
      'Ultrasound Whole Abdomen & Pelvis',
      'Extended Liver Function Test (LFT)',
      'Serum Amylase & Lipase (Pancreatic Screen)',
      'Hepatitis B (HBsAg) & Hepatitis C Screening',
      'H. Pylori Stool Antigen / Antibody Screen',
      'Complete Blood Count & ESR',
      'Stool Routine & Occult Blood Test',
      'Gastroenterologist Consultation',
    ],
  },
  {
    id: 'kidney-screening',
    slug: 'simran-kidney-screening-package',
    name: 'Simran Kidney Screening Package',
    subtitle: 'Renal function, microalbuminuria & urinary tract stone check',
    price: 2199,
    originalPrice: 3600,
    testsCount: 38,
    turnaround: 'Within 6 Hours',
    fastingRequired: false,
    recommendedFor: 'Diabetic, hypertensive, or recurrent kidney stone patients',
    tests: [
      'Ultrasound KUB (Kidney, Ureter, Bladder)',
      'Serum Creatinine, Blood Urea & Uric Acid',
      'Serum Electrolytes (Sodium, Potassium, Chloride)',
      'Urine Microalbumin / Creatinine Ratio',
      'Serum Calcium & Phosphorus',
      'Fasting Blood Sugar & HbA1c',
      'Urine Routine, Microscopy & Culture Screen',
      'Nephrologist / Urologist Consultation',
    ],
  },
];
