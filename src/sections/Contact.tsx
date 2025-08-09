import { useState } from "react";
import { useInView } from "@/hooks/useInView";

const Contact: React.FC = () => {
  const { ref, isInView } = useInView<HTMLDivElement>();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${name || "Someone"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:e35he@uwaterloo.ca?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="w-screen px-6 py-12 md:py-20">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white/90">Contact</h2>
        <div
          ref={ref}
          className={`glass glass-inner rounded-3xl p-6 sm:p-8 transition-all duration-700 ${
            isInView ? "animate-fade-up" : "opacity-0 translate-y-3"
          }`}
        >
          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm text-white/70 mb-2">
                Name
              </label>
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/40 transition"
                placeholder="Your name"
                type="text"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm text-white/70 mb-2">
                Email
              </label>
              <input
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/40 transition"
                placeholder="you@example.com"
                type="email"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm text-white/70 mb-2">
                Message
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full min-h-[140px] rounded-2xl bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/40 transition"
                placeholder="What would you like to build together?"
                required
              />
            </div>
            <div className="pt-2">
              <button type="submit" className="btn-glow">
                Send message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;


