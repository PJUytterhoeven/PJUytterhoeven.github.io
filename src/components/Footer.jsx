const Footer = () => {
  return (
    <footer className="bg-brand-blue-dark text-white p-6 text-center mt-auto border-t-4 border-brand-orange">
      <div className="max-w-4xl mx-auto">
        <p className="text-lg font-semibold mb-2">Portfolio</p>
        <p className="text-sm text-white">
          &copy; {new Date().getFullYear()} Pieter Jan Uytterhoeven. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
