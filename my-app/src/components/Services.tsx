import React from 'react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">Xidmətlərimiz</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <h3 className="text-2xl font-semibold text-blue-700 mb-4">Veb Proqramlaşdırma</h3>
            <p className="text-gray-600">Müasir veb texnologiyaları ilə biznesiniz üçün fərdi həllər təklif edirik.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <h3 className="text-2xl font-semibold text-blue-700 mb-4">Mobil Tətbiqlər</h3>
            <p className="text-gray-600">iOS və Android platformaları üçün yüksək performanslı mobil tətbiqlər hazırlayırıq.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <h3 className="text-2xl font-semibold text-blue-700 mb-4">UI/UX Dizayn</h3>
            <p className="text-gray-600">İstifadəçi dostu və cəlbedici interfeyslər ilə rəqəmsal məhsullar yaradırıq.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;