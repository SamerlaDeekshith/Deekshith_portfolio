import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experienceData = [
  {
    period: 'Aug 2026 — Sep 2026',
    role: 'National Internship Program — Pega',
    organization: 'Pegasystems Worldwide India Private Limited',
    location: 'India',
    description:
      'Completed 60 hours of industry-integrated learning focused on workflow automation and low-code application development. Built a Movie Ticket Booking System and gained practical experience with application implementation.',
    highlights: ['Workflow Automation', 'Pega', 'Low-Code Development', 'Movie Ticket Booking'],
    certificateUrl: 'https://drive.google.com/file/d/1rVWvKNHS0fapkTXe8fqWQwCbCnjGIYSB/view?usp=drive_link',
  },
];

const Experience = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      cardsRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
        },
      }
    );
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full bg-[#090909] py-24 md:py-32 px-6 md:px-12 text-white overflow-hidden"
    >
      <div className="absolute left-[-140px] top-1/3 w-[420px] h-[420px] rounded-full bg-red-600/10 blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-black/80 border border-red-600/40 text-xs font-mono uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
            <span className="text-red-500 font-bold">EPISODE 02</span>
            <span className="text-white/40">|</span>
            <span>CAREER EXPERIENCE</span>
          </div>
          <h2 className="mt-5 text-4xl md:text-6xl font-black tracking-tighter">
            PROFESSIONAL <span className="text-red-600">EXPERIENCE.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-5 md:left-10 top-0 bottom-0 w-px bg-gradient-to-b from-red-600 via-red-600/30 to-transparent" />

          {experienceData.map((experience, index) => (
            <article
              key={experience.role}
              ref={(el) => (cardsRef.current[index] = el)}
              className="relative pl-14 md:pl-24 pb-10"
            >
              <div className="absolute left-3.5 md:left-8 top-8 h-3.5 w-3.5 rounded-full border-2 border-red-500 bg-[#090909] shadow-[0_0_18px_rgba(229,9,20,0.9)]" />

              <div className="group p-7 md:p-10 rounded-[28px] border border-white/10 bg-[#141414]/90 overflow-hidden hover:border-red-600/50 transition-colors duration-500">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500 bg-gradient-to-br from-red-600/10 via-transparent to-transparent" />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-7 md:gap-12">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.18em] text-red-500 font-bold">
                      {experience.period}
                    </p>
                    <p className="mt-3 text-xs font-mono uppercase tracking-widest text-white/40">
                      {experience.location}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl md:text-3xl font-black leading-tight group-hover:text-red-500 transition-colors">
                      {experience.role}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-white/70">
                      {experience.organization}
                    </p>
                    <p className="mt-5 text-sm md:text-base text-white/60 leading-relaxed max-w-3xl">
                      {experience.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {experience.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="px-3 py-1.5 rounded border border-white/10 bg-white/[0.04] text-[11px] font-mono text-white/70"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>

                    {experience.certificateUrl && (
                      <a
                        href={experience.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-red-500 hover:text-red-400 transition-colors"
                      >
                        View Pega Internship Certificate
                        <span aria-hidden="true">&rarr;</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
