import { useState } from 'react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import TestCampaign from '../components/TestCampaign';
import Services from '../components/Services';
import HowWeWork from '../components/HowWeWork';
import ReelsScatter from '../components/ReelsScatter';
import Clients from '../components/Clients';
import EnquirySection from '../components/EnquirySection';

const Home = () => {
  const [selectedEnquiry, setSelectedEnquiry] = useState('Test Campaign Shoot');

  return (
    <>
      <SEO
        title="Creative Campaign & Brand Growth Studio"
        description="We don't sell content packages. We build campaigns that make brands worth noticing. Start with a Test Campaign Shoot with The Ads Tag."
        url="/"
      />
      {/* 01 // Positioning */}
      <Hero onSelectEnquiry={setSelectedEnquiry} />
      {/* 02 // Test Campaign Enquiry */}
      <TestCampaign onBookTestCampaign={setSelectedEnquiry} />
      {/* 03 // What We Actually Do */}
      <Services />
      {/* 04 // How We Make It Happen */}
      <HowWeWork onStartCampaign={setSelectedEnquiry} />
      {/* 05 // Campaigns We've Brought to Life */}
      <ReelsScatter />
      {/* 06 // Brands We've Worked With */}
      <Clients />
      {/* 07 // Have a Brand? We've Got Ideas. */}
      <EnquirySection
        preselectedOption={selectedEnquiry}
        onOptionChange={setSelectedEnquiry}
      />
    </>
  );
};

export default Home;
