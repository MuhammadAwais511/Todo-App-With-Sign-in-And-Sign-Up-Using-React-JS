// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 shadow-inner mt-auto py-4 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600 dark:text-gray-400">
        © {new Date().getFullYear()} TodoApp. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;