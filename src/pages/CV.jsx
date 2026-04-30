import React from 'react';

const CV = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-12 bg-slate-900 text-slate-300">
      <header className="border-b-4 border-brand-orange pb-6">
        <h1 className="text-5xl font-bold text-brand-blue-light mb-2">Pieter Jan Uytterhoeven</h1>
        <p className="text-xl text-brand-blue font-semibold">Application Development Student</p>
        <div className="mt-4 text-sm flex gap-4 text-slate-400 font-medium">
          <span>Belgium</span>
          <span>•</span>
          <a href="https://pjuytterhoeven.github.io/" className="hover:text-brand-orange transition-colors">pjuytterhoeven.github.io</a>
        </div>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-brand-blue-light uppercase tracking-widest border-b-2 border-slate-700 pb-2">Profile</h2>
        <p className="leading-relaxed">
          I'm an eager Application Development student at Thomas More (2024-2027) focused on building software that solves real-world problems. 
          I have experience with languages like Java, Python, and C#. My goal is to apply my technical skills to create impactful IT solutions 
          and contribute meaningfully to the tech industry. I am currently looking for internship opportunities.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-brand-blue-light uppercase tracking-widest border-b-2 border-slate-700 pb-2">Experience</h2>
        
        <div className="space-y-2">
          <div className="flex justify-between items-baseline">
            <h3 className="text-xl font-bold text-white">Dynamic Software</h3>
            <span className="text-brand-orange font-bold text-sm">2025</span>
          </div>
          <p className="text-sm font-semibold text-brand-blue italic">Student IT Support & Development</p>
          <ul className="list-disc list-inside ml-4 space-y-1 text-sm mt-2 text-slate-300">
            <li>Performed remote software installations.</li>
            <li>Worked extensively with SQL databases, including log analysis, data validation, and queries.</li>
            <li>Implemented updates and fixes in C# for internal business processes.</li>
          </ul>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-baseline">
            <h3 className="text-xl font-bold text-white">GAMMA Belgium</h3>
            <span className="text-brand-orange font-bold text-sm">2025 - Present</span>
          </div>
          <p className="text-sm font-semibold text-brand-blue italic">Sales Assistant</p>
          <ul className="list-disc list-inside ml-4 space-y-1 text-sm mt-2 text-slate-300">
            <li>Handled cash transactions and assisted customers.</li>
            <li>Ensured high-quality service in a fast-paced retail environment.</li>
            <li>Developed strong customer relations and communication skills.</li>
          </ul>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-brand-blue-light uppercase tracking-widest border-b-2 border-slate-700 pb-2">Education</h2>
        
        <div className="space-y-2">
          <div className="flex justify-between items-baseline">
            <h3 className="text-xl font-bold text-white">Thomas More</h3>
            <span className="text-brand-orange font-bold text-sm">2024 - 2027</span>
          </div>
          <p className="text-sm font-semibold text-brand-blue italic">Bachelor in Application Development</p>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-brand-blue-light uppercase tracking-widest border-b-2 border-slate-700 pb-2">Technical Skills</h2>
          <div className="flex flex-wrap gap-2 text-sm">
            {['Java', 'Python', 'C#', 'SQL', 'JavaScript', 'React', 'HTML', 'CSS', 'PHP', 'Docker'].map(skill => (
              <span key={skill} className="px-3 py-1 bg-slate-800 border border-slate-700 text-slate-300 rounded font-medium">{skill}</span>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-brand-blue-light uppercase tracking-widest border-b-2 border-slate-700 pb-2">Soft Skills</h2>
          <div className="flex flex-wrap gap-2 text-sm">
            {['Customer Relations', 'Communication', 'Problem Solving', 'Teamwork', 'Accuracy', 'Adaptability'].map(skill => (
              <span key={skill} className="px-3 py-1 bg-slate-800 border border-slate-700 text-slate-300 rounded font-medium">{skill}</span>
            ))}
          </div>
        </div>
      </section>
      
      <section className="space-y-4">
          <h2 className="text-2xl font-bold text-brand-blue-light uppercase tracking-widest border-b-2 border-slate-700 pb-2">Languages</h2>
          <div className="flex flex-col gap-2 text-sm">
             <div className="flex justify-between max-w-xs">
                <span className="font-bold text-white">Dutch</span>
                <span className="text-brand-orange">Native</span>
             </div>
             <div className="flex justify-between max-w-xs">
                <span className="font-bold text-white">English</span>
                <span className="text-brand-orange">Fluent</span>
             </div>
          </div>
      </section>
    </div>
  );
};

export default CV;