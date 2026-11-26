import { motion } from 'framer-motion';
import './Clients.css';

const clientLogos = [
  'FLOLAPO',
  'THE RUSH REPUBLIC',
  'DESERT HAWK',
  'WONDR',
  'ANANDHAAS',
  'MICROSKIN',
  'GUSTOVITA',
];

const industries = [
  'Fashion Clothing + Jewellery',
  'Skin Care',
  'FMCG',
  'Real Estates',
];

const Clients = () => {
  return (
    <section className="clients-section section" id="brands">
      <div className="container">
        <motion.div
          className="clients-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="clients-eyebrow">06 // BRANDS WE&apos;VE WORKED WITH</p>
          <h2 className="section-title">
            Your product is good. Let&apos;s make the world notice.
          </h2>
          <p className="clients-subtitle">
            From emerging D2C challengers to established category leaders across{' '}
            {industries.join(', ')}.
          </p>
        </motion.div>

        {/* Ticker marquee for clients */}
        <div className="clients-ticker-wrapper">
          <div className="clients-ticker">
            {[...clientLogos, ...clientLogos].map((logo, index) => (
              <div className="client-logo-item" key={index}>
                <span className="client-logo-text">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
