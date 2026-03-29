const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center min-h-[60vh]">
      <section id="Hero" className="mb-12">
        <h1 className="text-5xl font-extrabold text-brand-blue-light mb-6 drop-shadow-sm">
          Welcome to my Portfolio
        </h1>
        <div className="max-w-3xl space-y-4">
          <p className="text-2xl text-white font-semibold opacity-90">
            Hi, I'm Pieter Jan Uytterhoeven
          </p>
          <p className="text-xl text-slate-300 leading-relaxed font-light">
            An Application Development student at Thomas More with a focus on building powerful software solutions. 
            On this site, you'll find my journey in IT and my work in creating clean, functional code. 
          </p>
        </div>
      </section>

      <div className="flex gap-4">
        <div className="p-6 bg-brand-blue-light/10 rounded-xl border border-brand-blue/30 text-slate-300">Clean Code</div>
        <div className="p-6 bg-brand-orange/10 rounded-xl border border-brand-orange/40 text-slate-300">Fast Performance</div>
        <div className="p-6 bg-brand-blue-light/10 rounded-xl border border-brand-blue/30 text-slate-300">Modern Design</div>
      </div>
      <div className="mt-16 inline-flex items-center gap-2 bg-brand-orange/10 border border-brand-orange/30 px-6 py-3 rounded-full animate-pulse">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-orange"></span>
        </span>
        <span className="text-brand-orange font-bold text-sm tracking-wide uppercase">Available for Internships - 2027</span>
      </div>    </div>
  );
};

export default Home;
