import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HowWeWork.css';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: 'STEP 01',
    title: "Let's Get Into Your Brand.",
    kicker: 'A little brand talk before the big ideas.',
    body: [
      "We get on a call, understand your business, your products, your audience, your ambitions and what you're trying to achieve.",
      'No boring questionnaires. Just a genuine conversation to understand what makes your brand tick.',
    ],
  },
  {
    num: 'STEP 02',
    title: 'We Do Our Homework.',
    kicker: 'Before we create, we investigate.',
    body: [
      'We dive into your market and competition — studying content frequency, brand perception, what audiences actually respond to, and where your brand is missing an opportunity.',
      'Based on these insights, we define a tailor-made campaign direction and deliverables. No fixed packages. No unnecessary content.',
    ],
    questions: [
      'Who are your competitors?',
      'What kind of content are they putting out?',
      'How frequently are they communicating?',
      'Which campaigns are getting attention?',
      'What are audiences responding to?',
      'Where is your brand missing an opportunity?',
    ],
  },
  {
    num: 'STEP 03',
    title: 'The Story Comes Together.',
    kicker: 'Ideas on paper. Magic on screen.',
    body: [
      "We build a campaign storyline around your products, current market trends, seasonal opportunities and your brand's potential.",
      "Every concept, script, visual direction and deliverable is presented for your approval. Once we're aligned, we move into production.",
    ],
  },
  {
    num: 'STEP 04',
    title: 'Lights. Camera. Campaign!',
    kicker: 'This is where the ideas become real.',
    body: [
      'Our creative and production team brings the approved concepts to life through cinematic shoots, photography, storytelling and platform-ready content.',
      'Every frame has a purpose. Every asset has a place in the campaign.',
    ],
  },
  {
    num: 'STEP 05',
    title: 'Out Into the World.',
    kicker: 'Good creative deserves the right audience.',
    body: [
      'We prepare the campaign assets for launch, align the content with the marketing plan and, where included, support distribution and performance analysis.',
      "We learn from the response and use those insights to shape what's next.",
    ],
  },
];

const HowWeWork = ({ onStartCampaign }) => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.utils.toArray('.hww-step-card').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToEnquiry = () => {
    if (onStartCampaign) {
      onStartCampaign('Test Campaign Shoot');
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
    <section className="hww-section" id="how-we-work" ref={sectionRef}>
      <div className="hww-container">
        <header className="hww-header">
          <p className="hww-eyebrow">04 // HOW WE MAKE IT HAPPEN</p>
          <h2 className="hww-headline">
            From First Call to{' '}
            <span className="hww-headline-serif">Final Cut.</span>
          </h2>
          <p className="hww-subheadline">
            Your competition is creating content. What&apos;s your brand creating?
            Here is how a campaign comes together with The Ads Tag.
          </p>
        </header>

        <ol className="hww-timeline">
          {steps.map((step) => (
            <li className="hww-step-card" key={step.num}>
              <div className="hww-step-meta">
                <span className="hww-step-num">{step.num}</span>
                <span className="hww-step-kicker">{step.kicker}</span>
              </div>

              <div className="hww-step-content">
                <h3 className="hww-step-title">{step.title}</h3>
                {step.body.map((paragraph, idx) => (
                  <p className="hww-step-body" key={idx}>
                    {paragraph}
                  </p>
                ))}

                {step.questions && (
                  <ul className="hww-questions">
                    {step.questions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="hww-footer-cta">
          <p className="hww-footer-quote">
            &ldquo;No fixed formula. Just the right strategy.&rdquo;
          </p>
          <button
            type="button"
            className="hww-cta-btn interactive"
            onClick={scrollToEnquiry}
            data-cursor="START"
          >
            [ BOOK A TEST CAMPAIGN SHOOT ]
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
