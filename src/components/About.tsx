import { motion } from "motion/react";
import { GraduationCap, Target, MapPin, Calendar } from "lucide-react";

export function About() {
  return (
    <section className="py-24 px-6 bg-slate-50" id="about">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-1.5 rounded-full bg-primary/10 text-slate-800 text-sm font-bold mb-4 inline-block border border-primary/20 uppercase tracking-wider">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-900 mb-6">
              Bridging the Gap Between <span className="text-primary">Learning & Industry</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              SGMK Tech Private Limited is a Bangalore-based training and technology company focused on bridging the gap between academic learning and industry requirements.
            </p>
            <p className="text-slate-500 mb-10 leading-relaxed">
              We specialize in providing practical, job-oriented training programs for college students, helping them build real-world skills and prepare for successful careers in the IT industry. Our mission is to empower the next generation of software engineers with the tools they need to excel.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Founded</h4>
                  <p className="text-sm text-slate-500">2024</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Focus</h4>
                  <p className="text-sm text-slate-500">Student Training</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Location</h4>
                  <p className="text-sm text-slate-500">Bangalore</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Outcome</h4>
                  <p className="text-sm text-slate-500">Career Development</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl relative bg-slate-50 p-12">
              <img 
                src="/api/attachments/40280208-a831-4191-881e-451996d99723" 
                alt="Java Programming" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/5 mix-blend-multiply" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-10 -left-10 glass p-8 rounded-3xl border-slate-200 shadow-2xl max-w-xs hidden md:block">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-slate-900 font-bold text-xl">
                  5+
                </div>
                <div className="font-bold text-slate-900">Years of Expert Mentorship</div>
              </div>
              <p className="text-sm text-slate-500">Our trainers are industry veterans who have worked with top tech giants.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
