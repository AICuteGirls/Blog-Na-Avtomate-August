
import React from 'react';
import { PRICING_PLANS } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 md:py-32 bg-black/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Выберите свой <span className="gradient-text">тариф</span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {PRICING_PLANS.map((plan, index) => (
            <div key={index} className={`relative bg-gray-900/50 rounded-2xl p-8 border-2 transition-all duration-300 ${plan.popular ? 'border-pink-600 transform lg:scale-105' : 'border-purple-800/50'}`}>
              {plan.badge && (
                <div className={`absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 px-4 py-1 text-sm font-semibold rounded-full ${plan.popular ? 'bg-pink-600' : 'bg-purple-600'}`}>
                  {plan.badge}
                </div>
              )}
              <h3 className="text-2xl font-bold text-center mb-2">{plan.name}</h3>
              <div className="text-center mb-6">
                <span className="text-4xl font-black">{plan.price}</span>
                <span className="text-gray-400 line-through ml-2">{plan.originalPrice}</span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500 mr-3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#" className={`w-full block text-center font-semibold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 ${plan.popular ? 'bg-pink-600 hover:bg-pink-700 shadow-pink-600/30' : 'bg-purple-600 hover:bg-purple-700 shadow-purple-600/30'}`}>
                Выбрать тариф
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
