import { motion } from "motion/react";
import { Linkedin, Mail } from "lucide-react";

export function Team() {
  const trainers = [
    {
      name: "Sundramoorthy Manoj Kumar",
      role: "Director & Lead Mentor",
      image: "/api/attachments/1d509f58-5221-496e-8919-497741369527",
      linkedin: "https://in.linkedin.com/in/manoj-kumar005"
    },
    {
      name: "Suresh Udaya",
      role: "Director & Technical Expert",
      image: "/api/attachments/1d509f58-5221-496e-8919-497741369527",
      linkedin: "#"
    },
    {
      name: "Industry Expert",
      role: "Guest Lecturer",
      image: "/api/attachments/1d509f58-5221-496e-8919-497741369527",
      linkedin: "#"
    },
    {
      name: "Real Developer",
      role: "Project Mentor",
      image: "/api/attachments/1d509f58-5221-496e-8919-497741369527",
      linkedin: "#"
    }
  ];

  return (
    <section className="py-24 px-6 bg-white" id="team">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="px-4 py-1.5 rounded-full bg-primary/10 text-slate-800 text-sm font-bold mb-4 inline-block border border-primary/20 uppercase tracking-wider">
            Our Team
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-900">
            Learn from the <span className="text-primary">Best in Class</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Our mentors are industry veterans and active developers who bring real-world experience to the classroom.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-6 border border-slate-100 shadow-sm">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-6">
                  <div className="flex gap-4">
                    <a href={trainer.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary hover:text-slate-900 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary hover:text-slate-900 transition-colors">
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">{trainer.name}</h3>
              <p className="text-sm text-slate-500 font-medium">{trainer.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
