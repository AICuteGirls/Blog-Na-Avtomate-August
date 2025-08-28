
import React from 'react';
import { PAIN_POINTS } from '../constants';

const icons = [
  (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>
  ),
  (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
  ),
  (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-2.1 2.1-2.1 5.6 0 7.7 2.1 2.1 5.6 2.1 7.7 0l1.4-1.4c.1-.1.2-.3.2-.5 0-.2-.1-.4-.2-.5L12 16l-3.2 3.2c-.2.2-.5.2-.7 0l-1.4-1.4c-.2-.2-.2-.5 0-.7Z"/><path d="m10.5 5.5 7.7 7.7c2.1-2.1 2.1-5.6 0-7.7-2.1-2.1-5.6-2.1-7.7 0Z"/><path d="m14 10-3 3"/><path d="M22 2 12 12"/></svg>
  )
];

const PainPoints: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Знакомые <span className="gradient-text">боли</span>?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PAIN_POINTS.map((point, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div key={index} className="bg-gray-900/50 border border-purple-800/50 rounded-2xl p-6 flex flex-col items-start hover:border-pink-600/70 hover:bg-purple-900/20 transition-all duration-300 transform hover:-translate-y-2">
                <div className="bg-purple-600/20 text-pink-500 p-3 rounded-lg mb-4">
                  <Icon className="w-8 h-8"/>
                </div>
                <p className="text-lg text-gray-300">{point}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PainPoints;
