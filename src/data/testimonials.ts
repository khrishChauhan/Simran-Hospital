export interface Testimonial {
  id: string;
  patientName: string;
  attendantNote: string;
  department: string;
  doctorName: string;
  procedure: string;
  quote: string;
  rating: number;
  date: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    patientName: 'Mr. Harpreet Singh',
    attendantNote: 'Recovered from Acute Cardiac Emergency',
    department: 'Simran Advanced Heart Centre',
    doctorName: 'Dr. Rajesh Sharma',
    procedure: 'Primary Angioplasty (PTCA)',
    quote:
      'My father arrived at Simran Hospital Emergency with severe chest pain at 2 AM. Within 35 minutes he was in the Cath Lab. Dr. Rajesh Sharma and the CCU nursing team saved his life with extraordinary speed and warmth.',
    rating: 5,
    date: 'November 2026',
  },
  {
    id: 't2',
    patientName: 'Mrs. Priya & Mr. Amit Verma',
    attendantNote: 'High-Risk Maternity & NICU Care',
    department: 'Gynaecology and Obstetric',
    doctorName: 'Dr. Simran Kaur',
    procedure: 'High-Risk Delivery & Level III NICU',
    quote:
      'From our very first antenatal visit to bringing our baby home, Dr. Simran Kaur gave us immense confidence. The maternity suite felt comforting and the NICU doctors kept us informed at every step.',
    rating: 5,
    date: 'October 2026',
  },
  {
    id: 't3',
    patientName: 'Mrs. Sunita Devi',
    attendantNote: 'Bilateral Total Knee Replacement',
    department: 'Simran Centre for Bone & Joints',
    doctorName: 'Dr. Vikram Malhotra',
    procedure: 'Total Knee Replacement',
    quote:
      'After six years of painful arthritis, I was walking in the corridor the very next day after my knee replacement at Simran Hospital. The physiotherapy team made recovery smooth and encouraging.',
    rating: 5,
    date: 'October 2026',
  },
  {
    id: 't4',
    patientName: 'Mr. Deepak Tiwari',
    attendantNote: 'Keyhole Gallbladder Surgery',
    department: 'Simran Centre for Advanced Surgery',
    doctorName: 'Dr. Arvind Nair',
    procedure: 'Laparoscopic Cholecystectomy',
    quote:
      'Zero hassle from admission to discharge. The modular OT standards, clear billing, and Dr. Arvind Nair’s reassuring follow-up made my surgery completely stress-free.',
    rating: 5,
    date: 'September 2026',
  },
  {
    id: 't5',
    patientName: 'Mrs. Kavita Bansal',
    attendantNote: 'Laser Kidney Stone Treatment',
    department: 'Simran Centre for Renal Disease & Urology',
    doctorName: 'Dr. Prakash Joshi',
    procedure: 'RIRS Flexible Laser Lithotripsy',
    quote:
      'My kidney stone was cleared without a single external cut, and I returned home in 24 hours. Truly grateful to the entire Simran Hospital urology care team.',
    rating: 5,
    date: 'September 2026',
  },
];
