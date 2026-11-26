import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import './Services.css';

gsap.registerPlugin(ScrollTrigger, Draggable);

const servicesData = [
  {
    id: '01',
    title: 'TEST CAMPAIGN SHOOTS',
    desc: 'Low-commitment, season-ready campaign concepts to experience our creative thinking first.',
    sub: ['MARKET FIT', 'STORYLINING', 'PRODUCTION'],
  },
  {
    id: '02',
    title: 'COMPETITOR DECODING',
    desc: 'We audit who is posting what, how often, and where your brand has an unfair opening.',
    sub: ['FREQUENCY', 'PERCEPTION', 'GAPS'],
  },
  {
    id: '03',
    title: 'CAMPAIGN STORYLINING',
    desc: 'Tailor-made concepts, scripts, and visual direction built around your product and season.',
    sub: ['CONCEPTS', 'SCRIPTS', 'APPROVALS'],
  },
  {
    id: '04',
    title: 'CINEMATIC SHOOTS',
    desc: 'High-craft ad films, photography, and platform-native storytelling where every frame has a purpose.',
    sub: ['FILMS', 'STILLS', 'DIRECTION'],
  },
  {
    id: '05',
    title: 'SOCIAL STORYTELLING',
    desc: 'No 5-reels-5-statics copy-paste. Intentional campaigns that make feeds impossible to scroll past.',
    sub: ['NO PACKAGES', 'CUSTOM SCOPE'],
  },
  {
    id: '06',
    title: 'EXPERIENTIAL & PR',
    desc: 'Launch moments, creators, press, and cultural activations aligned with your brand story.',
    sub: ['EVENTS', 'CREATORS', 'MEDIA'],
  },
  {
    id: '07',
    title: 'LAUNCH & INSIGHTS',
    desc: 'Campaign rollout, distribution alignment, and response analysis to shape what comes next.',
    sub: ['ROLLOUT', 'PERFORMANCE', 'ITERATION'],
  },
];

const Services = () => {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const dialRef = useRef(null);
  const contentRef = useRef(null);
  const gearRef = useRef(null);
  const knobRef = useRef(null);

  const total = servicesData.length;
  const angleIncrement = 360 / total;

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Pin the section and rotate the dial based on scroll progress
      // Total rotation needed to see all 6 items is -300 degrees (5 steps of 60)
      const totalRotation = -(total - 1) * angleIncrement;

      gsap.to(dialRef.current, {
        rotation: totalRotation,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          start: 'top top',
          end: '+=6000', // Increased to 6000px so it has plenty of time to go through all 7 items
          scrub: 0.2, // Reduced scrub delay to prevent the animation lagging behind the scroll and unpinning early

          onUpdate: (self) => {
            const progress = self.progress;

            // Animate gear rotation
            if (gearRef.current) {
              gsap.set(gearRef.current, { rotation: progress * 360 });
            }

            // Animate knob position (down the track)
            if (knobRef.current) {
              // The track is 250px tall. Knob is 40px tall. Max travel is 210px.
              gsap.set(knobRef.current, { y: progress * 210 });
            }

            const currentIndex = Math.round(progress * (total - 1));

            setActive((prev) => {
              if (prev !== currentIndex) {
                return currentIndex;
              }
              return prev;
            });
          },
        },
      });

      // Make the knob Draggable to reverse-control the scroll position!
      Draggable.create(knobRef.current, {
        type: 'y',
        bounds: '.svc-lever-track',
        onDrag: function () {
          const progress = this.y / 210;
          // Find the ScrollTrigger instance attached to this section
          const st = ScrollTrigger.getAll().find(
            (t) => t.trigger === sectionRef.current,
          );
          if (st) {
            const scrollPos =
              st.start +
              (st.end - st.start) * Math.max(0, Math.min(1, progress));
            window.scrollTo(0, scrollPos);
          }
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [angleIncrement, total]);

  // We can remove the click handler since it's driven purely by scroll now,
  // which provides the most bulletproof and cinematic UX.

  // Fade content when active changes
  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
      );
    }
  }, [active]);

  const activeService = servicesData[active];

  return (
    <div className="svc-safe-wrapper">
      <section className="svc-clock-section" ref={sectionRef}>
        {/* Background wireframe hints */}
        <div className="svc-bg-lines">
          <div className="svc-line-v"></div>
          <div className="svc-line-h"></div>
        </div>

        <div className="svc-label-top">03 // WHAT WE ACTUALLY DO</div>

        <div className="svc-clock-container">
          {/* The Rotating Dial */}
          <div className="svc-dial" ref={dialRef}>
            {servicesData.map((svc, i) => {
              const rotation = i * angleIncrement;
              return (
                <div
                  key={svc.id}
                  className="svc-dial-item"
                  style={{ transform: `rotate(${rotation}deg)` }}
                >
                  <div
                    className={`svc-item-inner ${active === i ? 'is-active' : ''}`}
                  >
                    <span className="svc-dot"></span>
                    <span className="svc-item-title">{svc.title}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Content (Displays active service) */}
          <div className="svc-center-content" ref={contentRef}>
            <p className="svc-center-id">[{activeService.id}]</p>
            <h3 className="svc-center-title">{activeService.title}</h3>
            <p className="svc-center-desc">{activeService.desc}</p>
            <div className="svc-center-tags">
              {activeService.sub.map((tag, idx) => (
                <span key={idx}>{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* The Lottery Machine Lever (Scroll Indicator) */}
        <div className="svc-lever-container">
          <div className="svc-lever-gear" ref={gearRef}>
            <svg viewBox="0 0 100 100" className="svc-gear-svg">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="rgba(247, 244, 237, 0.4)"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              {Array.from({ length: 8 }).map((_, i) => (
                <line
                  key={i}
                  x1="50"
                  y1="0"
                  x2="50"
                  y2="10"
                  stroke="rgba(247, 244, 237, 0.6)"
                  strokeWidth="4"
                  transform={`rotate(${i * 45} 50 50)`}
                />
              ))}
              <circle cx="50" cy="50" r="10" fill="rgba(247, 244, 237, 0.6)" />
            </svg>
          </div>
          <div className="svc-lever-track">
            <div
              className="svc-lever-knob"
              ref={knobRef}
              style={{ cursor: 'grab' }}
            >
              <div className="svc-knob-handle"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
