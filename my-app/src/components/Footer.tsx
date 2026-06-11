import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} Texnoland.az. Bütün hüquqlar qorunur.</p>
        <div className="flex justify-center space-x-4 mt-4">
          <a href="#" className="hover:text-blue-400">Gizlilik Siyasəti</a>
          <a href="#" className="hover:text-blue-400">Xidmət Şərtləri</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;