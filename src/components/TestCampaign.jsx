import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './TestCampaign.css';

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    tag: '01 / MARKET FIT',
    title: 'Built Around Your Season & Category',
    desc: 'We study your product, your audience, and current cultural momentum before pitching a single frame.',
  },
  {
    tag: '02 / ZERO FLUFF',
    title: 'Not a Random Shoot. Not 5 Generic Reels.',
    desc: 'A focused campaign concept designed to show you what your brand looks like with real storytelling.',
  },
  {
    tag: '03 / LOW COMMITMENT',
    title: 'Experience Our Thinking First',
    desc: 'Test the possibilities, feel our creative direction, and see the response before a long-term partnership.',
  },
];

const TestCampaign = ({ onBookTestCampaign }) => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(
        '.tc-reveal',
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleEnquireClick = () => {
    if (onBookTestCampaign) {
      onBookTestCampaign('Test Campaign Shoot');
    }
    const target = document.getElementById('enquiry');
    if (!target) return;
    if (window.lenis) {
      window.lenis.scrollTo(target, { offset: 0, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="tc-section" id="test-campaign" ref={sectionRef}>
      <div className="tc-container">
        <div className="tc-header">
          <p className="tc-eyebrow tc-reveal">02 // TEST CAMPAIGN SHOOT</p>
          <h2 className="tc-headline tc-reveal">
            Don&apos;t Take Our Word for It.{' '}
            <span className="tc-headline-serif">Let&apos;s Make Something.</span>
          </h2>
        </div>

        <div className="tc-grid">
          <div className="tc-narrative tc-reveal">
            <p className="tc-lead">
              Not ready for a long-term collaboration? Start with a{' '}
              <strong>Test Campaign Shoot</strong>.
            </p>
            <p className="tc-body">
              We&apos;ll understand your brand, identify an opportunity in your
              market and create a campaign concept tailored to your product,
              audience and current season.
            </p>
            <p className="tc-body tc-emphasis">
              Not a random shoot. Not another set of social media posts.
            </p>
            <p className="tc-body">
              A creative campaign designed to show you what your brand can look
              like with the right storytelling. Let&apos;s test the possibilities
              before we build the bigger picture.
            </p>

            <div className="tc-cta-row">
              <button
                type="button"
                className="tc-cta-btn interactive"
                onClick={handleEnquireClick}
                data-cursor="BOOK SHOOT"
              >
                [ ENQUIRE ABOUT A TEST CAMPAIGN ]
              </button>
              <span className="tc-microcopy">
                Every frame should have a reason to exist.
              </span>
            </div>
          </div>

          <div className="tc-cards">
            {highlights.map((item) => (
              <article className="tc-card tc-reveal" key={item.tag}>
                <span className="tc-card-tag">{item.tag}</span>
                <h3 className="tc-card-title">{item.title}</h3>
                <p className="tc-card-desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="tc-marquee-banner tc-reveal" aria-hidden="true">
          <span>
            LESS CONTENT FOR THE SAKE OF CONTENT. MORE CAMPAIGNS WITH A PURPOSE.
            &nbsp;&bull;&nbsp; NO FIXED FORMULA. JUST THE RIGHT STRATEGY.
            &nbsp;&bull;&nbsp; DON&apos;T JUST FILL YOUR FEED. GIVE PEOPLE SOMETHING TO REMEMBER.
          </span>
        </div>
      </div>
    </section>
  );
};

export default TestCampaign;
