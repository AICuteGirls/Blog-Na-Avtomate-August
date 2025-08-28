import React from 'react';
import { HOW_IT_WORKS } from '../constants';

const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-16">
                <div className="lg:w-1/2">
                    <div className="w-full h-80 rounded-2xl bg-black/20 border border-purple-900/50 flex items-center justify-center overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2070&auto=format&fit=crop" alt="Разработчик работает с кодом на ноутбуке, что иллюстрирует практический процесс обучения." className="w-full h-full object-cover opacity-70"/>
                    </div>
                </div>
                <div className="lg:w-1/2">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Как проходит <span className="gradient-text">обучение</span>
                    </h2>
                    <ul className="space-y-4">
                        {HOW_IT_WORKS.map((item, index) => (
                            <li key={index} className="flex items-start">
                                <span className="text-pink-500 mr-4 mt-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                </span>
                                <p className="text-lg text-gray-300">{item}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    </section>
  );
};

export default HowItWorks;