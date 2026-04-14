import { motion } from "motion/react";
import { School, BookOpen, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Colleges() {
  const programs = [
    {
      title: "Campus Training Programs",
      desc: "Comprehensive curriculum delivered directly at your college campus.",
      icon: School
    },
    {
      title: "Workshops & Seminars",
      desc: "Short-term intensive sessions on emerging technologies and industry trends.",
      icon: BookOpen
    },
    {
      title: "Internship Programs",
      desc: "Structured internships providing students with real-world work experience.",
      icon: Users
    }
  ];

  return (
    <section className="py-24 px-6" id="colleges">
      <div className="max-w-7xl mx-auto">
        <div className="bg-slate-900 rounded-[3rem] overflow-hidden relative">
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 p-12 md:p-20 items-center">
            <div>
              <span className="px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-bold mb-6 inline-block border border-primary/30 uppercase tracking-wider">
                For Colleges
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white mb-6">
                Partner with Us for <span className="text-primary">Campus Excellence</span>
              </h2>
              <p className="text-lg text-slate-400 mb-10 leading-relaxed">
                We partner with colleges to deliver on-campus training programs, workshops, and placement preparation sessions that bridge the skill gap.
              </p>
              
              <div className="space-y-6 mb-10">
                {programs.map((program, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                      <program.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{program.title}</h4>
                      <p className="text-sm text-slate-500">{program.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-slate-900 font-bold">
                Partner with Us <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="relative aspect-square lg:aspect-auto lg:h-full min-h-[400px]">
              <div className="absolute inset-0 rounded-3xl overflow-hidden border border-white/10 bg-white p-20">
                <img 
                  src="/api/attachments/004383a0-5627-463d-82c8-84227918361b" 
                  alt="Spring Boot Training" 
                  className="w-full h-full object-contain opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
              </div>
              
              {/* Floating Stats */}
              <div className="absolute top-10 right-10 glass p-6 rounded-2xl border-white/10 bg-white/5 backdrop-blur-md shadow-2xl">
                <div className="text-3xl font-bold text-primary mb-1">50+</div>
                <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">College Partners</div>
              </div>
              
              <div className="absolute bottom-10 left-10 glass p-6 rounded-2xl border-white/10 bg-white/5 backdrop-blur-md shadow-2xl">
                <div className="text-3xl font-bold text-primary mb-1">10k+</div>
                <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">Students Trained</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
