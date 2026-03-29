import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-brand-blue-dark text-white p-4 shadow-md relative">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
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
              <Link to="/about" className="hover:text-brand-orange-light transition-colors duration-200 font-medium">About Me</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-brand-orange-light transition-colors duration-200 font-medium">Contact</Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-full bg-brand-orange"></div>
    </header>
  );
};

export default Header;
