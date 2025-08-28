
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import TargetAudience from './components/TargetAudience';
import WhatYouGet from './components/WhatYouGet';
import CourseProgram from './components/CourseProgram';
import HowItWorks from './components/HowItWorks';
import Results from './components/Results';
import Reviews from './components/Reviews';
import Pricing from './components/Pricing';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-grid z-0"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[60vh] bg-purple-900/50 blur-[150px] rounded-full z-0"></div>
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <PainPoints />
          <TargetAudience />
          <WhatYouGet />
          <CourseProgram />
          <HowItWorks />
          <Results />
          <Reviews />
          <Pricing />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
