import React from 'react';

const Clients: React.FC = () => {
  return (
    <section id="clients" className="py-20 bg-gray-50 text-center">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">Müştərilərimiz</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-center">
          {/* Müşteri logoları buraya əlavə ediləcək */}
          <img src="https://via.placeholder.com/150x50?text=Client+1" alt="Client 1" className="mx-auto opacity-75 hover:opacity-100 transition duration-300" />
          <img src="https://via.placeholder.com/150x50?text=Client+2" alt="Client 2" className="mx-auto opacity-75 hover:opacity-100 transition duration-300" />
          <img src="https://via.placeholder.com/150x50?text=Client+3" alt="Client 3" className="mx-auto opacity-75 hover:opacity-100 transition duration-300" />
          <img src="https://via.placeholder.com/150x50?text=Client+4" alt="Client 4" className="mx-auto opacity-75 hover:opacity-100 transition duration-300" />
          <img src="https://via.placeholder.com/150x50?text=Client+5" alt="Client 5" className="mx-auto opacity-75 hover:opacity-100 transition duration-300" />
          <img src="https://via.placeholder.com/150x50?text=Client+6" alt="Client 6" className="mx-auto opacity-75 hover:opacity-100 transition duration-300" />
        </div>
      </div>
    </section>
  );
};

export default Clients;