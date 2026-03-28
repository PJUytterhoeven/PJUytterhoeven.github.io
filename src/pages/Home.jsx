const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center min-h-[60vh]">
      <section id="Hero" className="mb-8">
        <h1 className="text-5xl font-extrabold text-brand-blue-dark mb-4 drop-shadow-sm">
          Welcome to my portfolio!
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          I'm a developer passionate about building clean and functional web applications.
        </p>
      </section>

      <div className="flex gap-4">
        <div className="p-6 bg-brand-blue-light/20 rounded-xl border border-brand-blue/30">AAAAH</div>
        <div className="p-6 bg-brand-orange/10 rounded-xl border border-brand-orange/30">AAAH</div>
        <div className="p-6 bg-brand-blue-light/20 rounded-xl border border-brand-blue/30">AAAH</div>
      </div>
    </div>
  );
};

export default Home;
