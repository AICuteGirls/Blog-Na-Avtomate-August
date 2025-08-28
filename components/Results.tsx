
import React from 'react';
import { RESULTS } from '../constants';

const Results: React.FC = () => {
  return (
    <section className="py-20 md:py-24 bg-black/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Ваши <span className="gradient-text">конкретные результаты</span> к концу курса
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {RESULTS.map((result, index) => (
            <div key={index} className="bg-gray-900/50 border border-purple-800/30 rounded-lg p-6 text-center">
              <div className="text-4xl font-black gradient-text mb-2">
                {result.split(' ')[0]}
              </div>
              <p className="text-lg text-gray-300">{result.substring(result.indexOf(' ') + 1)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;
