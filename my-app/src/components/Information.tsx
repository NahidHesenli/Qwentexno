import React from 'react';

const Information: React.FC = () => {
  return (
    <section id="info" className="py-20 bg-white">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">Məlumatlar</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-gray-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <h3 className="text-2xl font-semibold text-blue-700 mb-4">Texnologiyalarımız</h3>
            <p className="text-gray-600">Ən son texnologiyalarla işləyərək müştərilərimizə innovativ həllər təqdim edirik.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <h3 className="text-2xl font-semibold text-blue-700 mb-4">Karyera</h3>
            <p className="text-gray-600">Komandamıza qoşulmaq istəyən istedadlı şəxslər üçün daim açıq qapılarımız var.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Information;