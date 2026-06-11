import React, { useState } from 'react';

const Header: React.FC = () => {
  const [language, setLanguage] = useState<'az' | 'ru' | 'en'>('az');

  const handleLanguageChange = (lang: 'az' | 'ru' | 'en') => {
    setLanguage(lang);
    // Burada dil dəyişikliyi üçün əlavə məntiq əlavə edilə bilər
    console.log(`Dil dəyişdirildi: ${lang}`);
  };

  return (
    <header className="bg-blue-800 text-white p-4 shadow-md">
      <nav className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold">Texnoland.az</div>
        <ul className="flex space-x-6">
          <li><a href="#main" className="hover:text-blue-200">Əsas səhifə</a></li>
          <li><a href="#services" className="hover:text-blue-200">Xidmətlər</a></li>
          <li><a href="#projects" className="hover:text-blue-200">Layihələr</a></li>
          <li><a href="#about" className="hover:text-blue-200">Şirkətimiz</a></li>
          <li><a href="#info" className="hover:text-blue-200">Məlumatlar</a></li>
          <li><a href="#offer" className="hover:text-blue-200">Təklif Alın</a></li>
          <li><a href="#contact" className="hover:text-blue-200">Əlaqə</a></li>
        </ul>
        <div className="flex space-x-2">
          <button
            className={`px-3 py-1 rounded ${language === 'az' ? 'bg-blue-600' : 'bg-blue-700'} hover:bg-blue-600`}
            onClick={() => handleLanguageChange('az')}
          >
            AZ
          </button>
          <button
            className={`px-3 py-1 rounded ${language === 'ru' ? 'bg-blue-600' : 'bg-blue-700'} hover:bg-blue-600`}
            onClick={() => handleLanguageChange('ru')}
          >
            RU
          </button>
          <button
            className={`px-3 py-1 rounded ${language === 'en' ? 'bg-blue-600' : 'bg-blue-700'} hover:bg-blue-600`}
            onClick={() => handleLanguageChange('en')}
          >
            EN
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;