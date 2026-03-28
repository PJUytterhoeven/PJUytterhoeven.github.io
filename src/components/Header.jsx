import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Header = () => {
  return (
    <header className="bg-brand-blue-dark text-white p-4 text-center shadow-md">
      <Link to="/" className="text-3xl font-bold tracking-tight hover:text-brand-orange-light transition-colors">
        Pieter Jan Uytterhoeven
      </Link>
      <nav className="mt-4">
        <ul className="flex justify-center space-x-6">
          <li>
            <Link to="/" className="hover:text-brand-orange-light transition-colors duration-200 font-medium">Home</Link>
          </li>
          <li>
            <Link to="/projects" className="hover:text-brand-orange-light transition-colors duration-200 font-medium">Projects</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-brand-orange-light transition-colors duration-200 font-medium">Contact</Link>
          </li>
        </ul>
      </nav>
      <div className="h-1 w-full bg-brand-orange mt-4"></div>
    </header>
  );
};

export default Header;
