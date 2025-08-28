
import React from 'react';
import { TARGET_AUDIENCE } from '../constants';

const TargetAudience: React.FC = () => {
  return (
    <section className="py-20 md:py-24 bg-black/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Курс <span className="gradient-text">идеально подходит</span> для вас, если вы...
            </h2>
            <p className="text-lg text-gray-400">
              Хотите превратить свой блог в стабильный источник клиентов и дохода, освободив время для стратегических задач.
            </p>
          </div>
          <div className="lg:w-1/2 w-full">
            <div className="grid grid-cols-2 gap-6">
              {TARGET_AUDIENCE.map((item, index) => (
                <div key={index} className="bg-gray-900/50 border border-purple-800/30 rounded-lg p-6 text-center text-lg font-semibold">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
