import React from 'react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">Layihələrimiz</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div className="bg-gray-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <img src="https://via.placeholder.com/300" alt="Layihə 1" className="rounded-md mb-4" />
            <h3 className="text-2xl font-semibold text-blue-700 mb-2">Layihə Adı 1</h3>
            <p className="text-gray-600">Qısa təsvir 1</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <img src="https://via.placeholder.com/300" alt="Layihə 2" className="rounded-md mb-4" />
            <h3 className="text-2xl font-semibold text-blue-700 mb-2">Layihə Adı 2</h3>
            <p className="text-gray-600">Qısa təsvir 2</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <img src="https://via.placeholder.com/300" alt="Layihə 3" className="rounded-md mb-4" />
            <h3 className="text-2xl font-semibold text-blue-700 mb-2">Layihə Adı 3</h3>
            <p className="text-gray-600">Qısa təsvir 3</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;