import React from 'react';

const GetOffer: React.FC = () => {
  return (
    <section id="offer" className="py-20 bg-blue-800 text-white text-center">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold mb-6">Xüsusi Təklif Alın</h2>
        <p className="text-xl mb-8">
          Biznesiniz üçün fərdi həllər əldə etmək üçün bizimlə əlaqə saxlayın.
        </p>
        <button className="bg-white text-blue-800 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-200 transition duration-300">
          Əlaqəyə Keç
        </button>
      </div>
    </section>
  );
};

export default GetOffer;