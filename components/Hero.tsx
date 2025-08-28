import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative pt-40 pb-20 md:pt-48 md:pb-32 text-center">
        <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight">
                Блог на автомате — твой отдел <br className="hidden md:block"/> продаж и <span className="gradient-text">команда маркетинга</span>
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-8">
                Получай заявки и новых клиентов благодаря системному контенту без найма и рутины — твой блог работает за тебя, даже когда ты занят бизнесом.
            </p>
            <a href="#pricing" className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-4 px-10 rounded-lg shadow-lg shadow-pink-600/40 transition-all duration-300 transform hover:scale-105 text-lg">
                Записаться на курс
            </a>
            <div className="mt-16 md:mt-24 w-full max-w-4xl mx-auto h-64 md:h-96 rounded-2xl bg-black/20 border border-purple-900/50 flex items-center justify-center overflow-hidden">
              <img src="https://images.unsplash.com/photo-1511376777868-611b54f68947?q=80&w=2070&auto=format&fit=crop" alt="Абстрактная визуализация данных, символизирующая работу искусственного интеллекта." className="w-full h-full object-cover opacity-70"/>
            </div>
        </div>
    </section>
  );
};

export default Hero;