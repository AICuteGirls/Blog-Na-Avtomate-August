
import React, { useState, useCallback, useEffect } from 'react';
import { REVIEWS } from '../constants';

const Reviews: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % REVIEWS.length);
  }, []);

  const prevReview = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + REVIEWS.length) % REVIEWS.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextReview();
    }, 5000);
    return () => clearInterval(timer);
  }, [nextReview]);

  return (
    <section id="reviews" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Что говорят <span className="gradient-text">наши ученики</span>
        </h2>
        <div className="relative max-w-3xl mx-auto">
          <div className="overflow-hidden relative h-64">
            {REVIEWS.map((review, index) => (
              <div
                key={index}
                className="absolute w-full h-full transition-opacity duration-500 ease-in-out"
                style={{ opacity: index === currentIndex ? 1 : 0 }}
              >
                <div className="bg-gray-900/50 border border-purple-800/50 rounded-2xl p-8 h-full flex flex-col justify-center items-center text-center">
                  <p className="text-lg text-gray-300 mb-4 italic">"{review.text}"</p>
                  <div className="flex items-center">
                    <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full mr-4 border-2 border-pink-500" />
                    <span className="font-bold text-lg">{review.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button onClick={prevReview} className="absolute top-1/2 -left-4 md:-left-12 transform -translate-y-1/2 bg-purple-800/50 hover:bg-purple-700/70 p-3 rounded-full transition-colors">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
          <button onClick={nextReview} className="absolute top-1/2 -right-4 md:-right-12 transform -translate-y-1/2 bg-purple-800/50 hover:bg-purple-700/70 p-3 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
