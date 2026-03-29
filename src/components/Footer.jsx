const Footer = () => {
  return (
    <footer className="bg-brand-blue-dark text-white p-8 mt-auto border-t-4 border-brand-orange">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        <div className="space-y-1">
          <p className="text-xl font-bold tracking-tight text-white">
            Pieter Jan <span className="text-brand-orange">Uytterhoeven</span>
          </p>
          <div className="flex items-center gap-2 text-xs opacity-60">
            <span>&copy; {new Date().getFullYear()}</span>
            <span className="w-1 h-1 bg-brand-orange rounded-full"></span>
            <span className="uppercase tracking-widest font-black">Application Developer</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center md:justify-end gap-6 font-bold text-sm uppercase tracking-widest leading-none">
          <a 
            href="https://www.linkedin.com/in/pieter-jan-uytterhoeven/" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-brand-orange transition-colors underline decoration-brand-orange underline-offset-4"
          >
            LinkedIn
          </a>
          <a 
            href="https://github.com/PJUytterhoeven" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-brand-orange transition-colors underline decoration-brand-orange underline-offset-4"
          >
            GitHub
          </a>
          <a 
            href="mailto:Pieter.Uytterhoeven@telenet.be" 
            className="hover:text-brand-orange transition-colors underline decoration-brand-orange underline-offset-4"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
