
import React, { useState } from 'react';
import { COURSE_MODULES } from '../constants';
import type { CourseModule } from '../types';

interface AccordionItemProps {
  module: CourseModule;
  isOpen: boolean;
  onClick: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ module, isOpen, onClick }) => {
  return (
    <div className="border-b border-purple-800/30">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-6 px-4"
      >
        <span className="text-xl font-semibold">{module.title}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pink-500"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-40' : 'max-h-0'}`}
      >
        <p className="text-gray-400 pb-6 px-4">{module.description}</p>
      </div>
    </div>
  );
};

const CourseProgram: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleItemClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="program" className="py-20 md:py-32 bg-black/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Программа <span className="gradient-text">курса</span>
            </h2>
            <p className="text-lg text-gray-400 mb-12">
                8 модулей, которые превратят ваш блог в автономную машину для привлечения клиентов.
            </p>
        </div>
        <div className="max-w-3xl mx-auto bg-gray-900/50 border border-purple-800/50 rounded-2xl">
          {COURSE_MODULES.map((module, index) => (
            <AccordionItem
              key={index}
              module={module}
              isOpen={openIndex === index}
              onClick={() => handleItemClick(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseProgram;
