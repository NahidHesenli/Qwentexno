import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">Şirkətimiz</h2>
        <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
          Texnoland.az olaraq, müştərilərimizə yüksək keyfiyyətli proqram təminatı həlləri təqdim etməyə sadiqik. 
          Yaradıcı və təcrübəli komandamızla, biznesinizin rəqəmsal transformasiyasını təmin edir və 
          sizi gələcəyə hazırlayırıq.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;