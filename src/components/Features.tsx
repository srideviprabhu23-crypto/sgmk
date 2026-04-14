import { motion } from "motion/react";
import { CheckCircle2, MessageSquare, Zap, Shield, Briefcase, GraduationCap, Users, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

export function Features() {
  const trainingFeatures = [
    {
      title: "Hands-on Projects",
      desc: "Work on real-world projects to build a strong portfolio.",
      icon: Zap,
      active: true
    },
    {
      title: "Real-time Industry Training",
      desc: "Learn from current industry trends and technologies.",
      icon: MessageSquare,
      active: false
    },
    {
      title: "Internship Opportunities",
      desc: "Gain practical experience with our partner companies.",
      icon: Briefcase,
      active: false
    },
    {
      title: "Resume Building",
      desc: "Professional guidance to make your resume stand out.",
      icon: FileText,
      active: false
    },
    {
      title: "Mock Interviews",
      desc: "Practice with experts to ace your real job interviews.",
      icon: Users,
      active: false
    },
    {
      title: "Placement Assistance",
      desc: "Dedicated support to help you land your dream job.",
      icon: GraduationCap,
      active: false
    }
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto" id="features">
      <div className="text-center mb-20">
        <span className="px-4 py-1.5 rounded-full bg-primary/10 text-slate-800 text-sm font-bold mb-4 inline-block border border-primary/20 uppercase tracking-wider">
          Training Features
        </span>
        <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-slate-900 leading-tight">
          Why Choose SGMK Tech?
        </h2>
        <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
          We go beyond just teaching. We prepare you for the real world with a comprehensive support system.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trainingFeatures.map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                "flex flex-col gap-4 p-6 rounded-2xl border transition-all",
                feature.active 
                  ? "bg-primary/5 border-primary/20 shadow-sm" 
                  : "bg-white border-slate-100 hover:border-primary/20 hover:bg-slate-50"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                feature.active ? "bg-primary text-slate-900" : "bg-slate-100 text-slate-600"
              )}>
                <feature.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2 text-slate-900">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-square bg-slate-50 rounded-[3rem] p-8 flex items-center justify-center relative overflow-hidden border border-slate-100"
          >
            {/* Mockup UI */}
            <div className="w-full max-w-md glass rounded-3xl p-6 shadow-xl border-slate-200">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200" />
                  <div>
                    <div className="h-3 w-24 bg-slate-200 rounded mb-1" />
                    <div className="h-2 w-16 bg-slate-100 rounded" />
                  </div>
                </div>
                <div className="text-xs text-slate-400">10:30 AM</div>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 bg-slate-50 rounded-2xl rounded-tl-none p-4 text-sm text-slate-600 border border-slate-100">
                    Your mock interview is scheduled for tomorrow!
                  </div>
                </div>
                <div className="flex gap-3 justify-end">
                  <div className="bg-primary text-slate-900 font-bold rounded-2xl rounded-tr-none p-4 text-sm shadow-sm">
                    Great! I'm ready.
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-200" />
                </div>
              </div>

              <div className="mt-12 flex justify-center">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                  <Briefcase className="w-8 h-8 text-slate-900" />
                </div>
              </div>
            </div>

            {/* Floating Badges */}
            <div className="absolute top-10 right-10 w-20 h-20 bg-white rounded-2xl flex items-center justify-center rotate-12 shadow-xl border border-slate-100">
               <Shield className="w-10 h-10 text-emerald-500" />
            </div>
            <div className="absolute bottom-10 left-10 w-16 h-16 bg-white rounded-2xl flex items-center justify-center -rotate-12 shadow-xl border border-slate-100">
               <CheckCircle2 className="w-8 h-8 text-blue-500" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
