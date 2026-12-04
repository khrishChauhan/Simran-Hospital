export interface NetworkFacility {
  id: string;
  name: string;
  category: 'Main Campus' | 'Specialty Wings' | 'Diagnostics' | 'Outreach & Emergency';
  type: string;
  address: string;
  bedsOrCapacity: string;
  highlights: string[];
  phone: string;
}

export const NETWORK_FACILITIES: NetworkFacility[] = [
  {
    id: 'main-campus',
    name: 'Simran Hospital — Main Multi-Specialty Campus',
    category: 'Main Campus',
    type: '350-Bed Tertiary Care Hospital',
    address: 'Plot 14, Healthcare Sector Avenue, Simran City',
    bedsOrCapacity: '350 Beds | 85+ ICU Beds | 8 Modular OTs',
    highlights: ['24x7 Emergency & Trauma', 'NABH-Aligned Quality Protocols', 'Central Blood Bank & Pharmacy'],
    phone: '+91 98000 00000',
  },
  {
    id: 'heart-wing',
    name: 'Simran Advanced Heart & Vascular Wing',
    category: 'Specialty Wings',
    type: 'Dedicated Cardiac Tower',
    address: 'Block B, Simran Hospital Campus',
    bedsOrCapacity: 'Bi-Plane Cath Lab | 24 CCU Beds',
    highlights: ['24x7 Primary Angioplasty', 'Cardiothoracic OT', 'Non-Invasive Echo & TMT Suite'],
    phone: '+91 98000 00001',
  },
  {
    id: 'mother-child-wing',
    name: 'Simran Mother & Child Care Pavilion',
    category: 'Specialty Wings',
    type: 'Maternity & Level III NICU Block',
    address: 'Block C, Simran Hospital Campus',
    bedsOrCapacity: '12 Birthing Suites | 18 NICU Beds',
    highlights: ['LDR Comfort Suites', '24x7 Neonatology', 'Paediatric Vaccination Clinic'],
    phone: '+91 98000 00002',
  },
  {
    id: 'imaging-diagnostics',
    name: 'Simran Diagnostics & 24x7 Central Lab',
    category: 'Diagnostics',
    type: '3T MRI, 128-Slice CT & Automated Pathology',
    address: 'Ground & First Floor, Diagnostics Wing',
    bedsOrCapacity: '150+ Daily Scans | 24x7 Lab Reporting',
    highlights: ['3-Tesla MRI & 128-Slice CT', 'Online Portal Reports', 'Home Sample Collection'],
    phone: '+91 98000 00003',
  },
  {
    id: 'daycare-opd',
    name: 'Simran City Polyclinic & Daycare Centre',
    category: 'Outreach & Emergency',
    type: 'Outpatient Consultation & Preventive Lab Hub',
    address: 'Sector 8 Commercial Plaza, Simran City',
    bedsOrCapacity: '14 OPD Suites | Daycare Minor OT',
    highlights: ['Evening Specialist OPDs', 'Preventive Health Packages', 'Pharmacy & ECG'],
    phone: '+91 98000 00004',
  },
  {
    id: 'trauma-ambulance',
    name: 'Simran Rapid Trauma & ACLS Ambulance Network',
    category: 'Outreach & Emergency',
    type: 'GPS-Tracked Critical Care Fleet',
    address: 'City-Wide Emergency Dispatch',
    bedsOrCapacity: '10 ACLS & Cardiac Ambulances',
    highlights: ['Ventilator on Wheels', 'Trained Paramedics', 'Direct Cath Lab Pre-Alert'],
    phone: '+91 98000 11222',
  },
];

export const NETWORK_STATS = [
  { value: '120+', label: 'Experienced Specialists' },
  { value: '350+', label: 'Inpatient Beds' },
  { value: '85+', label: '24/7 Emergency & ICU Beds' },
  { value: '14+', label: 'Centres & Specialties' },
];
