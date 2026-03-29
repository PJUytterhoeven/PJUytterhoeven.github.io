const Projects = () => {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-12">
      <h2 className="text-4xl font-bold text-brand-blue-light mb-6">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Project One */}
        <div className="bg-slate-800 rounded-xl p-8 shadow-lg border-t-4 border-brand-blue hover:shadow-2xl transition-all space-y-4 flex flex-col h-full">
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-brand-blue-light">Smart Agriculture Concept</h3>
            <span className="bg-brand-orange/10 text-brand-orange text-xs font-bold px-2 py-1 rounded">IoT</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed flex-grow">
            Developed a concept using <strong>solar-powered IoT sensors</strong> to track soil health. Data is sent via SMS and analyzed by an AI system to provide advice to farmers in Tanzania without internet access.
          </p>
          <div className="flex gap-2 pt-2">
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">IoT</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">AI</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">Concept</span>
          </div>
          <a 
            href="https://www.linkedin.com/posts/pieter-jan-uytterhoeven_thomasmore-itfactory-moreprofessionalweek-ugcPost-7440316236531617792-HLCV" 
            target="_blank" 
            className="mt-4 inline-block text-center bg-brand-blue text-white py-2 rounded-lg font-bold hover:bg-brand-blue-dark transition-colors text-sm"
          >
            View More
          </a>
        </div>

        {/* Project Two */}
        <div className="bg-slate-800 rounded-xl p-8 shadow-lg border-t-4 border-brand-orange hover:shadow-2xl transition-all space-y-4 flex flex-col h-full">
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-brand-blue-light">Ultrasonic Flappy Bird</h3>
            <span className="bg-brand-blue/10 text-brand-blue text-xs font-bold px-2 py-1 rounded">Hardware</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed flex-grow">
            Created an interactive Flappy Bird game controlled by an <strong>ultrasonic sensor</strong>, bridging the gap between physical hardware and digital gameplay.
          </p>
          <div className="flex gap-2 pt-2">
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">OrangePi</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">Python</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">Sensors</span>
          </div>
          <a 
            href="https://www.linkedin.com/posts/pieter-jan-uytterhoeven_discoveryweek-thomasmore-itfactory-share-7306243234924572673-ZvVl" 
            target="_blank" 
            className="mt-4 inline-block text-center bg-brand-orange text-white py-2 rounded-lg font-bold hover:bg-orange-600 transition-colors text-sm"
          >
            View More
          </a>
        </div>

        {/* Project Three Placeholder */}
        <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-center space-y-2 opacity-60">
          <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-gray-400">
            <i className="fas fa-plus"></i>
          </div>
          <h3 className="text-lg font-bold text-slate-500">Next Project</h3>
          <p className="text-slate-500 text-xs italic">Currently in development...</p>
        </div>
      </div>
    </div>
  );
};

export default Projects;
