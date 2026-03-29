import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    
    const body = `Name: ${name}
Email: ${email}

Message:
${message}`;
    
    const mailtoUrl = `mailto:Pieter.Uytterhoeven@telenet.be?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-12">
      <section className="space-y-4">
        <h2 className="text-4xl font-bold text-brand-blue-light border-b-4 border-brand-orange inline-block pb-2">
          Contact Me
        </h2>
        <p className="text-slate-300 text-lg leading-relaxed pt-4">
          Have a question or want to contact me? Feel free to reach out using the form below or email me directly at <a href="mailto:Pieter.Uytterhoeven@telenet.be" className="text-brand-blue-light hover:underline font-bold">Pieter.Uytterhoeven@telenet.be</a>.
        </p>
      </section>

      <form onSubmit={handleSubmit} className="bg-slate-800 p-8 rounded-2xl shadow-xl space-y-6 border border-slate-700">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-bold text-brand-blue-light uppercase tracking-wider">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-bold text-brand-blue-light uppercase tracking-wider">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="subject" className="text-sm font-bold text-brand-blue-light uppercase tracking-wider">Subject</label>
          <input
            type="text"
            id="subject"
            name="subject"
            required
            value={formData.subject}
            onChange={handleChange}
            placeholder="What's this about?"
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-bold text-brand-blue-light uppercase tracking-wider">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me more..."
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-brand-blue text-white font-bold py-4 rounded-lg hover:bg-brand-blue-dark transition-all shadow-lg transform hover:-translate-y-1"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;