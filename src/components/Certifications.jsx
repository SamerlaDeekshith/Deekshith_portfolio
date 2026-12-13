import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const certifications = [
  {
    title: 'ServiceNow Certified System Administrator',
    issuer: 'ServiceNow',
    date: 'June 2026',
    code: 'CSA',
    certificateUrl: 'https://drive.google.com/file/d/1G_FJDI8elvVvwk6YDjvqDqi3TWGlX2Tm/view?usp=drive_link',
  },
  {
    title: 'ServiceNow Certified Application Developer',
    issuer: 'ServiceNow',
    date: 'July 2026',
    code: 'CAD',
    certificateUrl: 'https://drive.google.com/file/d/1ebhb5LWTSEw8gdOaRGKe5RJeooEubpIg/view?usp=drive_link',
  },
  {
    title: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    date: 'November 2024',
    code: 'AI',
    certificateUrl: 'https://drive.google.com/file/d/1-31zkj8QXX-a_h8F65pCZ0yNTrmxTkmf/view?usp=sharing',
  },
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte',
    date: 'June 2026',
    code: 'DA',
    certificateUrl: 'https://drive.google.com/file/d/14QTh1R1qxRcQdwqxAkcpwnyTXl9H7eS5/view?usp=drive_link',
  },
];

const Certifications = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const cards = cardRefs.current;

    gsap.fromTo(
      cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      }
    );
  }, []);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative w-full bg-[#050505] py-24 px-6 md:px-12 text-white overflow-hidden"
    >
      <div className="absolute top-20 right-10 w-[400px] h-[400px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded border border-red-600/30 bg-red-600/10 text-xs font-mono uppercase tracking-widest text-red-500">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
            EPISODE 03 // CREDENTIALS
          </div>
          <h2 className="mt-5 text-4xl md:text-6xl font-black tracking-tighter">
            CERTIFICATION <span className="text-red-600">ARCHIVE.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {certifications.map((certificate, index) => (
            <article
              key={certificate.title}
              ref={(el) => (cardRefs.current[index] = el)}
              className="group relative min-h-[220px] p-7 md:p-8 rounded-[28px] border border-white/10 bg-[#141414]/90 overflow-hidden hover:border-red-600/70 transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/40">
                    {certificate.issuer}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-red-600/40 bg-red-600/10 font-mono text-xs font-black text-red-500">
                    {certificate.code}
                  </span>
                </div>
                <div className="mt-10">
                  <h3 className="text-xl md:text-2xl font-black leading-tight">
                    <a
                      href={certificate.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${certificate.title} certificate`}
                      className="group-hover:text-red-500 transition-colors"
                    >
                      {certificate.title}
                    </a>
                  </h3>
                  <p className="mt-3 text-xs font-mono uppercase tracking-widest text-white/50">
                    Issued {certificate.date}
                  </p>
                  <a
                    href={certificate.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-mono uppercase tracking-widest text-red-500 hover:text-red-400 transition-colors"
                  >
                    View Certificate
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
