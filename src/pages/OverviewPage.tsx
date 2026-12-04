import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  HeartPulse,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AnimatedCounter, Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

const EMPANELMENTS = [
  'CGHS & ECHS Healthcare Panels',
  'ESIC Cashless Beneficiaries',
  'Star Health & Allied Insurance',
  'HDFC ERGO Health Insurance',
  'ICICI Lombard General Insurance',
  'Bajaj Allianz & Care Health',
  'MediAssist & Vidal Health TPA',
  'Public Sector & Corporate Tie-ups',
];

const FACILITIES = [
  {
    title: 'Class-100 Modular Operating Theatres',
    desc: '8 HEPA-filtered laminar airflow OTs supporting cardiac, neuro, orthopaedic, and laparoscopic surgeries.',
  },
  {
    title: '85+ Critical Care & Specialized ICU Beds',
    desc: 'Dedicated MICU, SICU, CCU, Neuro ICU, and Level III NICU with 24x7 intensivist coverage.',
  },
  {
    title: 'Bi-Plane Cath Lab & 3-Tesla MRI Suite',
    desc: 'Ultra-low-dose cardiac catheterization, 128-slice CT, and 24x7 automated central pathology lab.',
  },
  {
    title: '24x7 Blood Bank, Pharmacy & Trauma Bay',
    desc: 'Immediate blood component availability, inpatient pharmacy, and GPS-tracked ACLS ambulances.',
  },
];

export const OverviewPage: React.FC = () => {
  return (
    <div className="bg-[#f8fafb] min-h-screen pb-20">
      <section className="bg-gradient-to-b from-[#f0f9fb] to-[#f8fafb] border-b border-black/5 py-12">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#00aecd] mb-2">
              About Simran Hospital
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#373435]">
              Compassion, Precision &amp; Ethical Healthcare
            </h1>
            <p className="text-sm text-[#666666] mt-2 max-w-2xl">
              Discover our clinical leadership, vision, modern infrastructure, and commitment to patient safety.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 mt-8 space-y-8">
        <Reveal>
          <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xs border border-black/6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl font-bold text-[#373435]">
                Simran Hospital — <span className="text-[#00aecd]">Overview</span>
              </h2>
              <p className="text-sm text-[#555555] leading-relaxed">
                Simran Hospital is a 350-bed super-specialty healthcare institution designed to deliver holistic tertiary medical care under one roof. Guided by the core promise{' '}
                <strong>&ldquo;Caring for what matters the most&rdquo;</strong>, we unite full-time senior specialists, evidence-based clinical protocols, and empathetic nursing teams.
              </p>
              <p className="text-sm text-[#555555] leading-relaxed">
                Every patient pathway—from preventive health screenings and outpatient consultations to complex heart, neuro, orthopaedic, and critical care interventions—is engineered for safety, transparency, and rapid recovery.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { icon: Building2, val: '350+', lbl: 'Hospital Beds' },
                  { icon: Users, val: '120+', lbl: 'Specialists' },
                  { icon: HeartPulse, val: '85+', lbl: 'ICU Beds' },
                  { icon: ShieldCheck, val: '24x7', lbl: 'Emergency' },
                ].map(({ icon: Icon, val, lbl }) => (
                  <div key={lbl} className="bg-[#f8fafb] border border-black/5 rounded-2xl p-3.5 text-center">
                    <Icon className="w-5 h-5 text-[#00aecd] mx-auto mb-1" />
                    <p className="text-lg font-extrabold text-[#373435]">
                      <AnimatedCounter value={val} />
                    </p>
                    <p className="text-[11px] text-[#666666] font-semibold">{lbl}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src="/images/hospital-exterior.jpg"
                alt="Simran Hospital Campus"
                className="rounded-3xl w-full h-72 object-cover shadow-md border border-black/6"
              />
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section
            id="chairman-message"
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xs border border-black/6 border-l-4 border-l-[#00aecd]"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#00aecd] mb-1">
              Leadership Perspective
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#373435] mb-4">
              Chairman&apos;s Message
            </h2>
            <blockquote className="text-sm text-[#555555] leading-relaxed italic mb-4">
              &ldquo;When families walk through the doors of Simran Hospital, they place their deepest trust in our hands. Our responsibility goes far beyond clinical equipment—it lies in listening attentively, explaining every treatment option transparently, and standing beside every patient with dignity and skill.&rdquo;
            </blockquote>
            <p className="text-sm font-bold text-[#373435]">Dr. H. S. Oberoi, Chairman &amp; Managing Director</p>
            <p className="text-xs text-[#868686]">Simran Hospital Group</p>
          </section>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StaggerItem>
            <div id="vision-mission" className="h-full bg-white rounded-3xl p-6 sm:p-7 shadow-2xs border border-black/6">
              <div className="w-11 h-11 rounded-2xl bg-[#00aecd]/12 text-[#00aecd] flex items-center justify-center mb-3">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#373435] mb-2">Our Vision</h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                To be the region&apos;s most trusted multi-specialty hospital, recognized for clinical excellence, ethical medical practices, patient-first compassion, and continuous innovation in life-saving care.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="h-full bg-white rounded-3xl p-6 sm:p-7 shadow-2xs border border-black/6">
              <div className="w-11 h-11 rounded-2xl bg-[#f1624b]/12 text-[#f1624b] flex items-center justify-center mb-3">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#373435] mb-2">Our Mission</h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                To provide accessible, affordable, and outcome-driven healthcare through NABH-aligned safety protocols, skilled medical teams, and transparent communication with patients and families.
              </p>
            </div>
          </StaggerItem>
        </StaggerGroup>

        <Reveal>
          <section
            id="facilities"
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xs border border-black/6"
          >
            <h2 className="text-xl font-bold text-[#373435] mb-5">Hospital Facilities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {FACILITIES.map((f) => (
                <div
                  key={f.title}
                  className="p-5 rounded-2xl bg-[#f8fafb] border border-black/5 space-y-1.5"
                >
                  <h3 className="text-sm font-bold text-[#00aecd]">{f.title}</h3>
                  <p className="text-xs text-[#555555] leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section
            id="empanelment"
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xs border border-black/6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div>
                <h2 className="text-xl font-bold text-[#373435] flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#00aecd]" />
                  Insurance &amp; Empanelment Partners
                </h2>
                <p className="text-xs text-[#666666] mt-1">
                  Cashless hospitalization support across leading TPAs, government panels, and corporate insurers.
                </p>
              </div>
              <Link
                to="/contact-us"
                className="px-5 py-2.5 rounded-full bg-[#00aecd] text-white text-xs font-bold uppercase"
              >
                Verify TPA Coverage
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {EMPANELMENTS.map((emp) => (
                <div
                  key={emp}
                  className="flex items-center gap-2 p-3.5 rounded-2xl bg-[#f8fafb] border border-black/5 text-xs font-semibold text-[#373435]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#00aecd] shrink-0" />
                  <span>{emp}</span>
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
};
