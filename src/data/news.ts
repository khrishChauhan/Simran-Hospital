export interface NewsItem {
  id: string;
  type: 'news' | 'event';
  title: string;
  date: string;
  category: string;
  summary: string;
  fullContent: string;
  location: string;
  imageTheme: 'heart' | 'camp';
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
  excerpt: string;
  content: string;
}

export const NEWS_EVENTS: NewsItem[] = [
  {
    id: 'heart-cath-upgrade',
    type: 'news',
    title: 'Simran Hospital Launches Next-Gen Bi-Plane Cath Lab & 24x7 Heart Attack Response',
    date: '18 Nov 2026',
    category: 'Clinical Milestone',
    summary:
      'Simran Advanced Heart Centre strengthens Golden-Hour cardiac emergency readiness with an ultra-low-dose Bi-Plane Cath Lab and dedicated 24-bed Cardiac ICU.',
    fullContent:
      'Simran Hospital has inaugurated its upgraded Bi-Plane Flat-Panel Cardiac Catheterization Lab equipped with IVUS and FFR precision guidance. Designed to cut radiation exposure by up to 45% while improving vessel imaging clarity, the suite allows our interventional cardiologists to perform primary angioplasties with a Door-to-Balloon target under 45 minutes round-the-clock.',
    location: 'Simran Advanced Heart Centre',
    imageTheme: 'heart',
  },
  {
    id: 'mega-health-camp',
    type: 'event',
    title: 'Annual Free Cardiac, Bone Density & Diabetes Mega Screening Camp at Simran Hospital',
    date: '02 Dec 2026',
    category: 'Community Outreach',
    summary:
      'Over 650 residents benefited from complimentary ECGs, blood sugar screening, DEXA bone checks, and specialist consultations at our campus health drive.',
    fullContent:
      'As part of our commitment to preventive healthcare, Simran Hospital organized a full-day Community Preventive Screening Camp led by specialists from Internal Medicine, Cardiology, and Orthopaedics. Attendees received free baseline blood glucose tests, blood pressure profiling, ECG evaluations, and personalized diet and lifestyle guidance.',
    location: 'Simran Hospital Main Atrium',
    imageTheme: 'camp',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'early-signs-heart-attack',
    title: 'Recognizing Subtle Signs of a Heart Attack & Why the First 60 Minutes Matter',
    date: '25 Nov 2026',
    author: 'Dr. Rajesh Sharma, Chief Interventional Cardiologist',
    readTime: '4 min read',
    category: 'Heart Health',
    excerpt:
      'Beyond classic chest pain, jaw discomfort, unexplained sweating, and breathlessness can signal an acute coronary event. Learn how rapid Golden-Hour triage saves heart muscle.',
    content:
      'Every minute counts when a coronary artery becomes blocked. While crushing central chest tightness is the textbook symptom, many patients—especially women, seniors, and people with diabetes—experience atypical signs like upper back ache, indigestion, cold sweats, or sudden fatigue. Seeking immediate ECG triage within the first 60 minutes enables timely angioplasty and preserves long-term heart pumping function.',
  },
  {
    id: 'joint-replacement-recovery',
    title: 'Modern Knee Replacement: Walking Within 24 Hours with Fast-Track Rehab',
    date: '14 Nov 2026',
    author: 'Dr. Vikram Malhotra, Chief Orthopaedic Surgeon',
    readTime: '5 min read',
    category: 'Bone & Joints',
    excerpt:
      'Advances in tissue-sparing alignment and multimodal pain control have transformed total knee replacement from months of bed rest to next-day assisted walking.',
    content:
      'Patients often delay knee replacement out of fear of prolonged immobility. At Simran Centre for Bone & Joints, precision alignment, minimal muscle disruption, and ultrasound-guided regional nerve blocks allow most patients to stand and walk with support within 24 hours of surgery.',
  },
  {
    id: 'preventive-lab-screening',
    title: 'Why Annual Preventive Health Checks Catch Silent Metabolic Risks Early',
    date: '03 Nov 2026',
    author: 'Dr. Neha Kapoor, Head - Internal Medicine',
    readTime: '3 min read',
    category: 'Preventive Care',
    excerpt:
      'Fatty liver, pre-diabetes, thyroid imbalance, and high cholesterol rarely cause symptoms in early stages. A yearly baseline panel helps reverse risks early.',
    content:
      'Lifestyle disorders build quietly over years. Regular annual screening with HbA1c, lipid profiling, kidney markers, and thyroid evaluation empowers physicians to intervene with simple lifestyle changes long before complications arise.',
  },
];

export const SIMRAN_UPDATES_GALLERY = [
  { id: 'u1', title: 'World Heart Day Walkathon & CPR Demo', date: '29 Sep 2026', tag: 'Community' },
  { id: 'u2', title: 'Nursing Excellence & Infection Control CME', date: '12 Oct 2026', tag: 'Academics' },
  { id: 'u3', title: 'Free Maternal Wellness & Nutrition Workshop', date: '24 Oct 2026', tag: 'Mother & Child' },
  { id: 'u4', title: 'Advanced Laparoscopy Hands-On Symposium', date: '08 Nov 2026', tag: 'Surgical CME' },
  { id: 'u5', title: 'Senior Citizens Mobility & Bone Health Camp', date: '19 Nov 2026', tag: 'Outreach' },
  { id: 'u6', title: '24x7 Trauma Team Emergency Drill', date: '28 Nov 2026', tag: 'Emergency' },
];
