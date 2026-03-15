// import React from 'react';
// import HeroSlider from '../components/HeroSlider';
// import ServicesSection from '../components/ServicesSection';
// import ProjectsSection from '../components/ProjectsSection';
// import ContactSection from '../components/ContactSection';
// import TestimonialsSection from '../components/TestimonialsSection';
// import Footer from '../components/Footer';

// function HomePage() {
//   return (
//     <>
//       <HeroSlider />
//       <ServicesSection />
//       <ProjectsSection />
//       <ContactSection />
//       <TestimonialsSection />
//       <Footer />
//     </>
//   );
// }

// export default HomePage;


import React from 'react';
import HeroSlider from '../components/HeroSlider';
import FloatingActions from '../components/FloatingActions'; // Handles both Chatbot & WhatsApp
import ServicesSection from '../components/ServicesSection';
import PricingSection from '../components/PricingSection';
import BeforeAfterSection from '../components/BeforeAfterSection';
import ProjectsSection from '../components/ProjectsSection';
import ContactSection from '../components/ContactSection';
import TestimonialsSection from '../components/TestimonialsSection';
import Footer from '../components/Footer';

function HomePage() {
  return (
    <>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Main Content Sections */}
      <ServicesSection />
      <PricingSection />
      <BeforeAfterSection />
      <ProjectsSection />
      <ContactSection />
      <TestimonialsSection />
      <Footer />

      {/* Floating Actions (Chatbot + WhatsApp) */}
      <FloatingActions />
    </>
  );
}

export default HomePage;