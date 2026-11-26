import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import './Hero.css';

const Hero = ({ onSelectEnquiry }) => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.14, ease: 'power3.out', delay: 0.4 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id, enquiryType) => {
    if (enquiryType && onSelectEnquiry) {
      onSelectEnquiry(enquiryType);
    }
    const target = document.getElementById(id);
    if (!target) return;
    if (window.lenis) {
      window.lenis.scrollTo(target, { offset: 0, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="hero-safe-wrapper">
      <section
        className="hero-awwwards-container interactive"
        ref={containerRef}
        data-cursor="SCROLL"
      >
        {/* Background Cinematic Video */}
        <video
          className="hero-video-bg"
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000&auto=format&fit=crop"
        >
          <source src="https://cdn.pixabay.com/video/2019/04/24/23011-332483103_large.mp4" type="video/mp4" />
        </video>

        <div className="hero-scrim" aria-hidden="true" />

        {/* Foreground Typography */}
        <div className="hero-content">
          <div className="hero-left">
            <p className="hero-eyebrow hero-stagger">
              CREATIVE CAMPAIGN &amp; BRAND GROWTH STUDIO
            </p>
            <h1 className="hero-headline hero-stagger">
              Your Brand Deserves More Than Just Another Post.
            </h1>
            <p className="hero-mantra hero-stagger">
              We don&apos;t make posts. We make brands impossible to scroll past.
            </p>
          </div>

          <div className="hero-right">
            <p className="hero-subheadline hero-stagger">
              We don&apos;t believe in selling you 5 reels and 5 statics just because that&apos;s what everyone else does.
            </p>
            <p className="hero-subheadline hero-subheadline-muted hero-stagger">
              We study your brand, understand your audience, decode your competition and create campaigns that make people stop, connect and remember. Every brand needs a different story. Every campaign needs a reason.
            </p>

            <div className="hero-cta-group hero-stagger">
              <button
                type="button"
                className="hero-cta-primary interactive"
                onClick={() => scrollToSection('enquiry', 'A Brand Campaign')}
                data-cursor="ENQUIRE"
              >
                [ LET&apos;S BUILD YOUR CAMPAIGN ]
              </button>
              <button
                type="button"
                className="hero-cta-secondary interactive"
                onClick={() => scrollToSection('test-campaign', 'Test Campaign Shoot')}
                data-cursor="EXPLORE"
              >
                [ EXPLORE A TEST CAMPAIGN SHOOT ]
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
