const Contact = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold text-brand-blue-dark mb-6">Contact Me</h2>
      <form className="space-y-4 bg-white p-8 rounded-lg shadow-lg border-t-4 border-brand-orange">
        <div>
          <label className="block text-brand-blue-dark font-semibold mb-1">Name</label>
          <input type="text" className="w-full p-2 border border-gray-300 rounded focus:border-brand-blue outline-none" placeholder="Your Name" />
        </div>
        <div>
          <label className="block text-brand-blue-dark font-semibold mb-1">Email</label>
          <input type="email" className="w-full p-2 border border-gray-300 rounded focus:border-brand-blue outline-none" placeholder="your@email.com" />
        </div>
        <div>
          <label className="block text-brand-blue-dark font-semibold mb-1">Message</label>
          <textarea className="w-full p-2 border border-gray-300 rounded focus:border-brand-blue outline-none h-32" placeholder="Tell me something..."></textarea>
        </div>
        <button type="submit" className="bg-brand-orange hover:bg-brand-orange-dark text-white font-bold py-2 px-6 rounded transition-colors w-full md:w-auto">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
