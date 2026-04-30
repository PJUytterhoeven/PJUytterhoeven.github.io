import CV_English from '../assets/CV_English.pdf';
import CV_Nederlands from '../assets/CV_Nederlands.pdf';
import HoofdImg from '../assets/hoofd.jpg';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const AboutMe = () => {
  const [activeLang, setActiveLang] = useState('EN');
  const cvFiles = {
    EN: CV_English,
    NL: CV_Nederlands
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-12">
      {/* Introduction Section */}
      <section className="text-center md:text-left space-y-4">
        <h2 className="text-4xl font-bold text-brand-blue-light border-b-4 border-brand-orange inline-block pb-2">
          About Me
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-10 pt-6">
          <div className="w-56 h-56 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] bg-gradient-to-br from-brand-blue to-brand-blue-dark border-4 border-slate-700 flex items-center justify-center text-white overflow-hidden shrink-0 shadow-xl animate-blob">
             <img src={HoofdImg} alt="Pieter Jan Uytterhoeven" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 space-y-5">
            <p className="text-xl text-brand-blue-light leading-relaxed font-semibold">
              I'm Pieter Jan Uytterhoeven, an Application Development student at Thomas More (2024-2027), focused on building software that solves real-world problems.
            </p>
            <p className="text-slate-300 leading-relaxed font-medium">
              I work with languages like <strong>Java, Python, and C#</strong>. My goal is to apply my technical skills to create impactful IT solutions and contribute meaningfully to the tech industry. I aspire to become a <strong>web developer</strong>, creating responsive and user-friendly web applications.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Matrix */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-800 p-6 rounded-xl shadow-md border-l-4 border-brand-blue space-y-3">
          <h3 className="text-lg font-bold text-brand-blue-light uppercase tracking-wider">Tech Stack</h3>
          <div className="flex flex-wrap gap-2 text-sm">
            {['Java', 'Python', 'C#', 'SQL', 'JavaScript', 'React', 'HTML', 'CSS', 'PHP', 'Docker'].map(skill => (
              <span key={skill} className="px-3 py-1 bg-slate-700 text-slate-300 rounded-md font-medium">{skill}</span>
            ))}
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl shadow-md border-l-4 border-brand-blue space-y-3">
          <h3 className="text-lg font-bold text-brand-blue-light uppercase tracking-wider">Soft Skills</h3>
          <div className="flex flex-wrap gap-2 text-sm">
            {['Customer Relations', 'Communication', 'Problem Solving', 'Teamwork', 'Accuracy', 'Adaptability'].map(skill => (
              <span key={skill} className="px-3 py-1 bg-slate-700 text-slate-300 rounded-md font-medium">{skill}</span>
            ))}
          </div>
        </div>
        
        <div className="bg-slate-800 p-6 rounded-xl shadow-md border-l-4 border-slate-500 md:col-span-2 space-y-3">
          <h3 className="text-lg font-bold text-brand-blue-light uppercase tracking-wider text-center md:text-left">Professional Info</h3>
          <ul className="text-slate-300 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <li className="flex flex-col md:border-r border-slate-700">
               <span className="font-bold text-brand-blue-light uppercase text-[10px] tracking-widest mb-1">Education</span>
               Thomas More, Application Development
            </li>
            <li className="flex flex-col md:border-r border-slate-700">
               <span className="font-bold text-brand-blue-light uppercase text-[10px] tracking-widest mb-1">Languages</span>
               Dutch, English
            </li>
            <li className="flex flex-col">
               <span className="font-bold text-brand-blue-light uppercase text-[10px] tracking-widest mb-1">Status</span>
               Looking for Internships
            </li>
          </ul>
        </div>
      </section>

      {/* Experience Highlights */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold text-brand-blue-light">Experience</h3>
        <div className="space-y-4">
          <div className="border-l-2 border-slate-700 pl-4 py-2">
            <h4 className="font-bold text-lg text-white">Dynamic Software</h4>
            <p className="text-sm text-brand-orange font-medium italic">Student IT Support & Development (2025)</p>
            <p className="text-slate-300 mt-2 text-sm leading-relaxed">
              Performed remote software installations and worked extensively with <strong>SQL databases</strong> (log analysis, data validation, and queries). Implemented updates in <strong>C#</strong> for internal business processes.
            </p>
          </div>
          <div className="border-l-2 border-slate-700 pl-4 py-2">
            <h4 className="font-bold text-lg text-white">GAMMA Belgium</h4>
            <p className="text-sm text-brand-orange font-medium italic">Sales Assistant (2025 - Present)</p>
            <p className="text-slate-300 mt-2 text-sm leading-relaxed">
              Handling cash transactions and helping customers, ensuring high-quality service in a retail environment.
            </p>
          </div>
        </div>
      </section>

      {/* Personal Section */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold text-brand-blue-light">Personal</h3>
        <div className="space-y-4">
          <h4 className="font-bold text-lg text-white">Hobbies & Interests</h4>
          <p className="text-slate-300 leading-relaxed">
            Beyond coding, I'm passionate about <strong>strategic games</strong>, particularly <strong>business simulators</strong> and complex strategy games. These games have taught me valuable lessons about decision-making, resource management, and long-term planning. I enjoy analyzing game mechanics and understanding how intricate systems work together, which has directly influenced my approach to software architecture and problem-solving.
          </p>
          <p className="text-slate-300 leading-relaxed">
            My interest in strategic gaming helps me develop a comprehensive understanding of how complex systems function and makes me a better developer when designing applications that require careful system design and user interaction flows.
          </p>
        </div>
      </section>

      {/* CV Preview Section */}
      <section className="space-y-6 pt-8 border-t border-slate-800">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h3 className="text-2xl font-bold text-brand-blue-light">Curriculum Vitae</h3>
          
          <div className="flex items-center gap-3">
            <a 
              href={cvFiles[activeLang]}
              download={`CV_PieterJan_${activeLang}.pdf`}
              className="px-5 py-2 bg-brand-blue-dark text-white rounded-lg text-sm font-bold hover:bg-brand-blue transition-all shadow-md flex items-center justify-center gap-2 min-w-[140px]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Download {activeLang}</span>
            </a>

            <div className="flex bg-slate-800 p-1 rounded-lg">
              <button 
                onClick={() => setActiveLang('EN')}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${activeLang === 'EN' ? 'bg-slate-700 text-brand-blue-light shadow-sm' : 'text-gray-500 hover:text-brand-blue'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setActiveLang('NL')}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${activeLang === 'NL' ? 'bg-slate-700 text-brand-orange shadow-sm' : 'text-gray-500 hover:text-brand-orange'}`}
              >
                NL
              </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-200 rounded-2xl border-2 border-slate-800 aspect-[1/1.4] relative overflow-hidden group shadow-inner">
          <iframe 
            src={`${cvFiles[activeLang]}#view=FitH&toolbar=0&navpanes=0&scrollbar=0`}
            className="w-full h-full border-none"
            title={`CV Preview ${activeLang}`}
          />
        </div>

        <div className="bg-slate-800 border-l-4 border-brand-blue rounded-lg p-4 text-slate-300 text-sm">
          <p>
            If the preview isn't loading properly, you can view the full CV <Link to="/cv" className="text-brand-orange hover:text-brand-orange-dark font-bold underline">here</Link>.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutMe;