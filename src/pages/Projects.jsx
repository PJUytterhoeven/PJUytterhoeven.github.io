import CaptainAlexImg from "../assets/CaptainAlexR.png";
import FlappyBirdImg from "../assets/flappybirdR.png";
import MathEmpireImg from "../assets/Math-EmpireR.png";
import KVVRauwImg from "../assets/KVV_Rauw.png";
import CurrencyImg from "../assets/CurrencyExchange.png";
import FeestOpTafelImg from "../assets/FeestOpTafel.png"

const Projects = () => {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-12">
      <h2 className="text-4xl font-bold text-brand-blue-light mb-6">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Soccer Club Project */}
        <div className="bg-slate-800 rounded-xl p-8 shadow-lg border-t-4 border-brand-blue hover:shadow-2xl transition-all space-y-4 flex flex-col h-full">
          <img src={KVVRauwImg} alt="Math-Empire" className="w-full h-40 object-cover rounded-lg mb-4" />
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-brand-blue-light">Soccer Club Web App</h3>
            <span className="bg-brand-blue/10 text-brand-blue text-xs font-bold px-2 py-1 rounded">Web Development</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed flex-grow">
            Built a comprehensive <strong>Laravel platform</strong> for a soccer club to centralize operations. It features tiered access for players (absences, payments, carpooling), trainers (match/training management, attendance lists), and admins (user & inventory management).
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">PHP</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">Laravel</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">MySQL</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">Role-Based Auth</span>
          </div>
          <a
            href="https://kvvrauwportaal.be/"
            target="_blank"
            className="inline-block text-center bg-brand-blue text-white py-2 rounded-lg font-bold hover:bg-brand-blue-dark transition-colors text-sm"
          >
            View More
          </a>
        </div>

        {/* Feest op tafel */}
        <div className="bg-slate-800 rounded-xl p-8 shadow-lg border-t-4 border-brand-orange hover:shadow-2xl transition-all space-y-4 flex flex-col h-full">
          <img src={FeestOpTafelImg} alt="Math-Empire" className="w-full h-40 object-cover rounded-lg mb-4" />
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-brand-blue-light">Feest Op Tafel</h3>
            <span className="bg-brand-orange/10 text-brand-orange text-xs font-bold px-2 py-1 rounded">Design</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed flex-grow">
            Collaborated on a web application concept, focusing on the bridge between idea and execution. We delivered full modeling and technical documentation, providing a clear roadmap for the development team to build upon.
          </p>
          <div className="flex gap-2 pt-2">
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">Figma</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">Analysis</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">Modeling</span>
          </div>
        </div>

        {/* Project One */}
        <div className="bg-slate-800 rounded-xl p-8 shadow-lg border-t-4 border-brand-blue hover:shadow-2xl transition-all space-y-4 flex flex-col h-full">
          <img src={CaptainAlexImg} alt="Smart Agriculture Concept" className="w-full h-40 object-cover rounded-lg mb-4" />
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-brand-blue-light">Captain Alex</h3>
            <span className="bg-brand-blue/10 text-brand-blue text-xs font-bold px-2 py-1 rounded">IoT</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed flex-grow">
            Developed a smart agriculture Concept using <strong>solar-powered IoT sensors</strong> to track soil health. Data is sent via SMS and analyzed by an AI system to provide advice to farmers in Tanzania without internet access.
          </p>
          <div className="flex gap-2 pt-2">
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">IoT</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">AI</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">Concept</span>
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <a 
              href="https://www.linkedin.com/posts/pieter-jan-uytterhoeven_thomasmore-itfactory-moreprofessionalweek-ugcPost-7440316236531617792-HLCV" 
              target="_blank" 
              className="inline-block text-center bg-brand-blue text-white py-2 rounded-lg font-bold hover:bg-brand-blue-dark transition-colors text-sm"
            >
              View More
            </a>
            <a
              href="https://github.com/PJUytterhoeven/CaptainAlex"
              target="_blank"
              className="inline-block text-center bg-gray-700 text-white py-2 rounded-lg font-bold hover:bg-gray-600 transition-colors text-sm"
            >
              View on GitHub
            </a>
          </div>
        </div>

        {/* Math-Empire Project */}
        <div className="bg-slate-800 rounded-xl p-8 shadow-lg border-t-4 border-brand-orange hover:shadow-2xl transition-all space-y-4 flex flex-col h-full">
          <img src={MathEmpireImg} alt="Math-Empire" className="w-full h-40 object-cover rounded-lg mb-4" />
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-brand-blue-light">Math-Empire</h3>
            <span className="bg-brand-orange/10 text-brand-orange text-xs font-bold px-2 py-1 rounded">Game Dev</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed flex-grow">
            Developed a <strong>conqueror-style strategy game</strong> where players solve math questions to influence their success in battles. Integrated an <strong>SQL database</strong>.
          </p>
          <div className="flex gap-2 pt-2">
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">Python</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">Pygame</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">SQL</span>
          </div>
          <a
            href="https://github.com/PJUytterhoeven/Math-Empire"
            target="_blank"
            className="mt-4 inline-block text-center bg-gray-700 text-white py-2 rounded-lg font-bold hover:bg-gray-600 transition-colors text-sm"
          >
            View on GitHub
          </a>
        </div>

        {/* Project Two */}
        <div className="bg-slate-800 rounded-xl p-8 shadow-lg border-t-4 border-brand-orange hover:shadow-2xl transition-all space-y-4 flex flex-col h-full">
          <div className="w-full flex justify-center items-center bg-slate-700 rounded-lg mb-4" style={{height: '160px'}}>
            <img 
              src={FlappyBirdImg} 
              alt="Ultrasonic Flappy Bird" 
              className="object-contain max-h-36"
              style={{maxWidth: '80%', maxHeight: '140px'}}
            />
          </div>
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-brand-blue-light">Ultrasonic Flappy Bird</h3>
            <span className="bg-brand-orange/10 text-brand-orange text-xs font-bold px-2 py-1 rounded">Hardware</span>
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

        {/* Currency Exchange App */}
        <div className="bg-slate-800 rounded-xl p-8 shadow-lg border-t-4 border-brand-blue hover:shadow-2xl transition-all space-y-4 flex flex-col h-full">
          <img src={CurrencyImg} alt="Math-Empire" className="w-full h-40 object-cover rounded-lg mb-4" />          
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-brand-blue-light">Currency Exchange App</h3>
            <span className="bg-brand-blue/10 text-brand-blue text-xs font-bold px-2 py-1 rounded">Web Development</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed flex-grow">
            Built a simple a simple currency conversion application built with .NET Core. It fetches live exchange rates from an API and allows users to convert between different currencies.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">.NET</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">API</span>
            <span className="bg-slate-700 text-slate-400 px-2 py-1 rounded text-xs font-medium">C#</span>
          </div>
          <a
            href="https://github.com/PJUytterhoeven/CurrencyExchangeApp"
            target="_blank"
            className="mt-4 inline-block text-center bg-gray-700 text-white py-2 rounded-lg font-bold hover:bg-gray-600 transition-colors text-sm"
          >
            View on GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default Projects;
