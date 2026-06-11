import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-gray-100">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">Əlaqə</h2>
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg">
          <p className="text-lg text-gray-600 mb-4">Bizimlə əlaqə saxlamaq üçün aşağıdakı formu doldurun və ya birbaşa bizə yazın.</p>
          <form className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Adınız"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="E-poçtunuz"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <textarea
                placeholder="Mesajınız"
                rows={5}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-blue-700 text-white px-6 py-3 rounded-md text-lg font-semibold hover:bg-blue-800 transition duration-300"
            >
              Göndər
            </button>
          </form>
          <div className="mt-8 text-left">
            <p className="text-gray-700 mb-2"><strong>Ünvan:</strong> Bakı, Azərbaycan</p>
            <p className="text-gray-700 mb-2"><strong>E-poçt:</strong> info@texnoland.az</p>
            <p className="text-gray-700"><strong>Telefon:</strong> +994 50 123 45 67</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;