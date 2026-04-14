import { motion } from "motion/react";
import { Quote, Star, TrendingUp } from "lucide-react";

export function Placements() {
  const testimonials = [
    {
      name: "Ananya R.",
      role: "Software Engineer at TechCorp",
      text: "The hands-on training at SGMK Tech was exactly what I needed to bridge the gap between my college degree and industry expectations.",
      image: "/api/attachments/1d509f58-5221-496e-8919-497741369527"
    },
    {
      name: "Rahul S.",
      role: "Frontend Developer at WebFlow",
      text: "The mock interviews and resume building sessions were game-changers. I felt so much more confident during my actual placements.",
      image: "/api/attachments/1d509f58-5221-496e-8919-497741369527"
    },
    {
      name: "Priya M.",
      role: "Data Analyst at InsightAI",
      text: "Learning Python and Data Science from real developers made all the difference. The projects we built were highly relevant.",
      image: "/api/attachments/1d509f58-5221-496e-8919-497741369527"
    }
  ];

  const companies = [
    "Google", "Microsoft", "Amazon", "TCS", "Infosys", "Wipro", "Accenture", "Capgemini"
  ];

  return (
    <section className="py-24 px-6 bg-slate-50" id="placements">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="px-4 py-1.5 rounded-full bg-primary/10 text-slate-800 text-sm font-bold mb-4 inline-block border border-primary/20 uppercase tracking-wider">
            Success Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-900">
            From Student to <span className="text-primary">Software Engineer</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Join thousands of students who have successfully launched their careers through our programs.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900">12 LPA</div>
              <div className="text-sm text-slate-500">Highest Package</div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <Star className="w-8 h-8 text-primary" />
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900">95%</div>
              <div className="text-sm text-slate-500">Placement Rate</div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <Quote className="w-8 h-8 text-primary" />
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900">500+</div>
              <div className="text-sm text-slate-500">Hiring Partners</div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-slate-50 opacity-10" />
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
              <p className="text-slate-600 italic leading-relaxed">"{t.text}"</p>
            </motion.div>
          ))}
        </div>

        {/* Companies */}
        <div className="text-center">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Our Students are Placed at</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {companies.map((c, i) => (
              <span key={i} className="text-2xl font-display font-bold text-slate-400 hover:text-slate-900 transition-colors cursor-default">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
