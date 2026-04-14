import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";

export function Hero({ onEnroll }: { onEnroll: () => void }) {
  return (
    <section className="relative pt-32 pb-20 px-6 bg-glow min-h-screen flex flex-col items-center overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 shadow-sm mb-8"
      >
        <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">Learn. Build. Get Hired.</span>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold text-center max-w-5xl leading-[1.1] tracking-tight mb-8 text-slate-900"
      >
        Empowering Students with <span className="text-primary drop-shadow-sm">Industry-Ready Skills</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="text-slate-600 text-center max-w-2xl text-base md:text-xl mb-12 leading-relaxed px-4"
      >
        We provide hands-on training, real-world projects, and placement support to help students launch successful careers in IT.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto px-6"
      >
        <a href="#courses" className="w-full sm:w-auto">
          <Button size="lg" className="rounded-full px-10 h-14 text-lg bg-primary hover:bg-primary/90 text-slate-900 font-bold shadow-lg shadow-primary/20 w-full">
            Explore Courses
          </Button>
        </a>
        <Button 
          onClick={onEnroll}
          size="lg" variant="outline" className="rounded-full px-10 h-14 text-lg border-slate-200 text-slate-900 hover:bg-slate-50 font-semibold w-full sm:w-auto"
        >
          Enroll Now
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative w-full max-w-5xl aspect-video sm:aspect-[16/9] glass rounded-[2rem] p-2 sm:p-4 shadow-2xl border-slate-200"
      >
        <div className="w-full h-full bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 relative group">
          <img 
            src="/api/attachments/17f69f88-4c12-421b-8575-341e549e5999" 
            alt="Python Programming" 
            className="w-full h-full object-contain p-8 sm:p-20 opacity-90 group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex flex-col justify-end p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
              <div className="px-3 py-1 sm:px-4 sm:py-2 bg-primary rounded-lg text-slate-900 font-bold text-xs sm:text-sm shadow-lg">
                Live Workshop
              </div>
              <div className="text-white font-medium text-xs sm:text-base">Join 500+ students today</div>
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">Master Full Stack Development</h3>
            <p className="text-white/80 max-w-md text-xs sm:text-base line-clamp-2 sm:line-clamp-none">Get certified and ready for top-tier IT placements with our expert-led programs.</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
