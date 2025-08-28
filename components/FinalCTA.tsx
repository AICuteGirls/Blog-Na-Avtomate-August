
import React from 'react';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-purple-800/50 to-pink-800/50 rounded-2xl p-8 md:p-12 border border-purple-700">
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Готовы включить блог на автопилот?
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Заполните заявку и получите доступ к курсу, который изменит ваш подход к контенту!
          </p>
          <a href="#pricing" className="bg-white text-black font-bold py-4 px-10 rounded-lg shadow-lg shadow-white/20 transition-all duration-300 transform hover:scale-105 text-lg">
            Записаться на курс
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
