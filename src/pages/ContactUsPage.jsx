import { useState } from 'react';

export default function ContactUsPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center animate-fade-in">
        <span className="text-5xl">&#9989;</span>
        <h1 className="text-2xl font-heading font-bold text-white mt-4">Message sent!</h1>
        <p className="text-[#808080] mt-2">We'll get back to you as soon as possible.</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-16 animate-fade-in-up">
      <h1 className="text-4xl font-heading font-bold text-white mb-8">Contact Us</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-[#b3b3b3] mb-1.5">Name</label>
          <input
            required
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#808080] focus:outline-none focus:border-netflix/50 focus:ring-2 focus:ring-netflix/20 transition-all duration-300"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#b3b3b3] mb-1.5">Email</label>
          <input
            type="email"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#808080] focus:outline-none focus:border-netflix/50 focus:ring-2 focus:ring-netflix/20 transition-all duration-300"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#b3b3b3] mb-1.5">Message</label>
          <textarea
            required
            rows={5}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#808080] focus:outline-none focus:border-netflix/50 focus:ring-2 focus:ring-netflix/20 transition-all duration-300 resize-none"
            placeholder="Your message..."
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3 bg-netflix text-white font-semibold rounded-xl hover:bg-red-700 transition-all duration-300 shadow-lg shadow-netflix/20 cursor-pointer"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
