const Projects = () => {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-brand-blue-dark mb-6">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Project Card Placeholder */}
        <div className="border-2 border-brand-blue rounded-lg p-6 hover:shadow-xl transition-shadow">
          <h3 className="text-xl font-bold text-brand-orange mb-2">Project One</h3>
          <p className="text-gray-600 mb-4">A brief description of my first project using React and Tailwind.</p>
          <div className="flex gap-2">
            <span className="bg-brand-blue-light text-brand-blue-dark px-2 py-1 rounded text-sm">React</span>
            <span className="bg-brand-blue-light text-brand-blue-dark px-2 py-1 rounded text-sm">Tailwind</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
