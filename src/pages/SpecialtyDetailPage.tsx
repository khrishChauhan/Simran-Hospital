import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Cpu,
  Stethoscope,
  UserRound,
} from 'lucide-react';
import { SPECIALTIES } from '../data/specialties';
import { DOCTORS } from '../data/doctors';
import { SpecialtyIcon } from '../components/SpecialtyVisual';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

export const SpecialtyDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();

  if (!slug) {
    return (
      <div className="bg-[#f8fafb] min-h-screen pb-20">
        <section className="bg-gradient-to-b from-[#f4faf5] to-[#f8fafb] border-b border-black/5 py-12">
          <div className="max-w-[1240px] mx-auto px-4">
            <Reveal>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#006c28] mb-2">
                Simran Hospital Clinical Departments
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#004448]">
                Centres of Excellence &amp; Specialties
              </h1>
              <p className="text-sm text-[#666666] mt-2 max-w-2xl">
                Explore all 16 specialized medical, surgical, and diagnostic departments delivering super-specialty care at Simran Hospital.
              </p>
            </Reveal>
          </div>
        </section>

        <div className="max-w-[1240px] mx-auto px-4 mt-8">
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SPECIALTIES.map((spec) => (
              <StaggerItem key={spec.id}>
                <Link
                  to={`/centres-of-excellence/${spec.slug}`}
                  className="group h-full bg-white rounded-2xl border border-black/6 p-5 shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#006c28]/10 text-[#006c28] group-hover:bg-[#006c28] group-hover:text-white transition-colors flex items-center justify-center">
                        <SpecialtyIcon iconName={spec.iconName} className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold text-[#868686]">
                        {spec.stats[0]?.value}
                      </span>
                    </div>
                    <h2 className="text-sm font-bold text-[#004448] group-hover:text-[#006c28] transition-colors mb-1.5">
                      {spec.title}
                    </h2>
                    <p className="text-xs text-[#666666] leading-relaxed line-clamp-2">
                      {spec.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-black/5 flex items-center justify-between text-xs font-bold text-[#006c28]">
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    );
  }

  const specialty = SPECIALTIES.find((s) => s.slug === slug) || SPECIALTIES[0];
  const deptDoctors = DOCTORS.filter((d) => d.specialtySlug === specialty.slug);

  return (
    <div className="bg-[#f8fafb] min-h-screen pb-20">
      <section className="bg-gradient-to-r from-[#004448] via-[#006c28] to-[#006c28] text-white py-14">
        <div className="max-w-[1240px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 text-xs text-white/80 mb-3">
              <Link to="/" className="hover:underline">Home</Link>
              <span>/</span>
              <Link to="/centres-of-excellence" className="hover:underline">
                Centres of Excellence
              </Link>
              <span>/</span>
              <span className="text-white font-semibold">{specialty.shortTitle}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold mb-3">{specialty.title}</h1>
            <p className="text-sm sm:text-base text-white/90 max-w-2xl mb-6">
              {specialty.tagline}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to={`/book-an-appointment?specialty=${encodeURIComponent(specialty.title)}`}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#f1624b] hover:bg-[#e53d34] text-white text-xs font-bold uppercase tracking-wide transition-colors"
              >
                <CalendarCheck className="w-4 h-4" />
                Book Consultation
              </Link>
              <Link
                to={`/find-a-doctor?specialty=${encodeURIComponent(specialty.title)}`}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/15 hover:bg-white hover:text-[#004448] border border-white/40 text-white text-xs font-bold uppercase tracking-wide transition-colors"
              >
                <Stethoscope className="w-4 h-4" />
                Meet Specialists
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
            {specialty.stats.map((st) => (
              <div
                key={st.label}
                className="bg-white/12 backdrop-blur-xs border border-white/20 rounded-2xl p-4 text-center lg:text-left lg:flex lg:items-center lg:justify-between"
              >
                <p className="text-xs text-white/85 font-semibold">{st.label}</p>
                <p className="text-lg sm:text-xl font-extrabold">{st.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <Reveal>
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xs border border-black/6">
              <h2 className="text-xl font-bold text-[#004448] mb-3">Clinical Overview</h2>
              <p className="text-sm text-[#555555] leading-relaxed mb-6">{specialty.description}</p>

              <h3 className="text-base font-bold text-[#004448] mb-3">Key Department Highlights</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {specialty.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#555555] bg-[#f8fafb] p-3.5 rounded-2xl border border-black/5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#006c28] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-6 shadow-2xs border border-black/6">
                <h3 className="text-base font-bold text-[#004448] mb-3 flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-[#006c28]" />
                  Treatments &amp; Procedures
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#555555]">
                  {specialty.procedures.map((proc) => (
                    <li key={proc} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#006c28] mt-2 shrink-0" />
                      <span>{proc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-2xs border border-black/6">
                <h3 className="text-base font-bold text-[#004448] mb-3 flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-[#f1624b]" />
                  Technology &amp; Infrastructure
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#555555]">
                  {specialty.equipment.map((eq) => (
                    <li key={eq} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f1624b] mt-2 shrink-0" />
                      <span>{eq}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {deptDoctors.length > 0 && (
            <Reveal delay={0.12}>
              <div className="bg-white rounded-3xl p-6 shadow-2xs border border-black/6">
                <h3 className="text-lg font-bold text-[#004448] mb-4">
                  Specialists in {specialty.shortTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {deptDoctors.map((doc) => (
                    <div
                      key={doc.id}
                      className="border border-black/6 rounded-2xl p-4 flex items-center gap-4 bg-[#f8fafb]"
                    >
                      <div className="w-14 h-14 rounded-2xl doctor-green-bg text-white flex items-center justify-center shrink-0">
                        <UserRound className="w-7 h-7" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-[#004448] truncate">{doc.name}</h4>
                        <p className="text-xs text-[#006c28] font-semibold truncate">
                          {doc.qualification}
                        </p>
                        <p className="text-[11px] text-[#666666] mt-0.5">{doc.opdTiming}</p>
                        <Link
                          to={`/book-an-appointment?doctor=${encodeURIComponent(doc.name)}&specialty=${encodeURIComponent(specialty.title)}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#f1624b] hover:underline mt-1.5"
                        >
                          Book OPD <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-3xl p-5 shadow-2xs border border-black/6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#004448] pb-3 mb-3 border-b border-black/6">
              All Centres &amp; Specialties
            </h3>
            <ul className="space-y-1 max-h-[420px] overflow-y-auto pr-1">
              {SPECIALTIES.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/centres-of-excellence/${item.slug}`}
                    className={`block px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      item.slug === specialty.slug
                        ? 'bg-[#006c28] text-white'
                        : 'text-[#555555] hover:bg-[#f1f1f1] hover:text-[#006c28]'
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#006c28] text-white rounded-3xl p-6 shadow-sm space-y-3">
            <h4 className="text-base font-bold">Need Clinical Guidance?</h4>
            <p className="text-xs text-white/90 leading-relaxed">
              Unsure which specialist or test you need? Talk to a Simran Hospital care coordinator.
            </p>
            <Link
              to="/contact-us?tab=expert"
              className="inline-block px-5 py-2 rounded-full bg-white text-[#006c28] text-xs font-bold uppercase"
            >
              Ask an Expert
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
};
