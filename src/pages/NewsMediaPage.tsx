import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Calendar, MapPin, Play, Quote, X } from 'lucide-react';
import { BLOG_POSTS, BlogPost, NEWS_EVENTS } from '../data/news';
import { TESTIMONIALS } from '../data/testimonials';
import { Reveal, SMOOTH_EASE, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

export const NewsMediaPage: React.FC = () => {
  const [activeBlog, setActiveBlog] = useState<BlogPost | null>(null);

  return (
    <div className="bg-[#f8fafb] min-h-screen pb-20">
      <section className="bg-gradient-to-b from-[#f0f9fb] to-[#f8fafb] border-b border-black/5 py-12">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#00aecd] mb-2">
              Simran Hospital Press &amp; Community
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#373435]">
              News, Media &amp; Patient Stories
            </h1>
            <p className="text-sm text-[#666666] mt-2 max-w-2xl">
              Stay updated with clinical milestones, community screening drives, doctor wellness blogs, and patient testimonials from Simran Hospital.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 mt-10 space-y-14">
        <section id="news">
          <Reveal>
            <h2 id="events" className="text-xl font-bold text-[#373435] mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#00aecd]" />
              Hospital News &amp; Events
            </h2>
          </Reveal>
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NEWS_EVENTS.map((item) => (
              <StaggerItem key={item.id}>
                <div className="h-full bg-white rounded-3xl overflow-hidden shadow-2xs border border-black/6 flex flex-col">
                  <img
                    src={
                      item.imageTheme === 'heart'
                        ? '/images/cardiac-icu.jpg'
                        : '/images/health-camp.jpg'
                    }
                    alt={item.title}
                    className="h-56 w-full object-cover"
                  />
                  <div className="p-6 flex-1 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold uppercase text-[#00aecd]">{item.category}</span>
                      <span className="font-bold px-2.5 py-0.5 rounded-full bg-[#f1624b]/12 text-[#f1624b]">
                        {item.date}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#373435]">{item.title}</h3>
                    <p className="text-xs font-semibold text-[#666666] flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#00aecd]" />
                      {item.location}
                    </p>
                    <p className="text-sm text-[#555555] leading-relaxed">{item.fullContent}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        <section id="blog">
          <Reveal>
            <h2 className="text-xl font-bold text-[#373435] mb-6 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#00aecd]" />
              Doctor Health Blogs
            </h2>
          </Reveal>
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <StaggerItem key={post.id}>
                <article className="h-full bg-white rounded-2xl p-6 shadow-2xs border border-black/6 flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#00aecd]/12 text-[#00aecd] text-[11px] font-bold uppercase mb-2.5">
                      {post.category} • {post.readTime}
                    </span>
                    <h3 className="text-base font-bold text-[#373435] mb-2">{post.title}</h3>
                    <p className="text-xs text-[#868686] mb-3">
                      {post.author} • {post.date}
                    </p>
                    <p className="text-sm text-[#555555] leading-relaxed mb-4">{post.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveBlog(post)}
                    className="self-start text-xs font-bold text-[#00aecd] hover:underline uppercase"
                  >
                    Read Full Article &rarr;
                  </button>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        <section id="testimonials">
          <Reveal>
            <h2 className="text-xl font-bold text-[#373435] mb-6 flex items-center gap-2">
              <Quote className="w-5 h-5 text-[#00aecd]" />
              Patient Speaks — Testimonials
            </h2>
          </Reveal>
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <StaggerItem key={t.id}>
                <div className="h-full bg-white rounded-2xl border border-black/6 border-t-2 border-t-[#00aecd] p-6 shadow-2xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#f8fafb] border border-black/5 text-[#373435]">
                        {t.procedure}
                      </span>
                      <span className="text-xs text-[#868686]">{t.date}</span>
                    </div>
                    <p className="text-sm text-[#555555] leading-relaxed mb-4">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-3 border-t border-black/5">
                    <p className="text-sm font-bold text-[#373435]">{t.patientName}</p>
                    <p className="text-xs text-[#00aecd] font-semibold">{t.department}</p>
                    <p className="text-[11px] text-[#868686]">{t.doctorName}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        <Reveal>
          <section
            id="corporate-video"
            className="bg-[#082f42] text-white rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden">
              <img
                src="/images/hospital-exterior.jpg"
                alt="Simran Hospital Corporate Overview"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-[#e53d34] flex items-center justify-center shadow-lg">
                  <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#00aecd] text-[11px] font-bold uppercase">
                Corporate Film
              </span>
              <h2 className="text-2xl font-bold">Simran Hospital || Corporate Overview</h2>
              <p className="text-sm text-white/85 leading-relaxed">
                Experience a guided walkthrough of our 350-bed clinical infrastructure—covering our 24x7 Trauma &amp; Emergency Wing, Bi-Plane Cardiac Cath Lab, Class-100 Modular Operating Theatres, and Level III NICU.
              </p>
            </div>
          </section>
        </Reveal>
      </div>

      <AnimatePresence>
        {activeBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActiveBlog(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden"
            >
              <div className="bg-[#00aecd] text-white px-5 py-4 flex items-center justify-between">
                <span className="text-xs font-bold uppercase">{activeBlog.category}</span>
                <button
                  type="button"
                  onClick={() => setActiveBlog(null)}
                  className="p-1 rounded-full hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-lg font-bold text-[#373435]">{activeBlog.title}</h3>
                <p className="text-xs text-[#868686]">
                  {activeBlog.author} • {activeBlog.date} • {activeBlog.readTime}
                </p>
                <p className="text-sm text-[#555555] leading-relaxed">{activeBlog.content}</p>
                <div className="pt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveBlog(null)}
                    className="px-5 py-2 rounded-full bg-[#00aecd] text-white text-xs font-bold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
