import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-r from-blue-700 to-blue-900 text-white py-20">
      <div className="container mx-auto text-center">
        <h1 className="text-5xl font-bold mb-4">Texnoland.az - Gələcəyin Texnologiyaları</h1>
        <p className="text-xl mb-8">Biznesinizi rəqəmsal dünyada zirvəyə daşıyın.</p>
        <button className="bg-white text-blue-800 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-200 transition duration-300">
          Təklif Alın
        </button>
      </div>
    </section>
  );
};

export default Hero;