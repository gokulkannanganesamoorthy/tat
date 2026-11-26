import EnquirySection from '../components/EnquirySection';
import SEO from '../components/SEO';

const Contact = () => {
  return (
    <>
      <SEO
        title="Enquire About a Campaign"
        description="Book a Test Campaign Shoot or enquire about a creative brand campaign with The Ads Tag."
        url="/contact"
      />
      <div style={{ width: '100vw', minHeight: '100vh', backgroundColor: '#060606', paddingTop: '4rem' }}>
        <EnquirySection preselectedOption="Test Campaign Shoot" />
      </div>
    </>
  );
};

export default Contact;
