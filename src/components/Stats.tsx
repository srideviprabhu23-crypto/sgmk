import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function Stats() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/api/attachments/9891f76d-159e-47f2-9856-070868848d7d" 
          className="w-full h-full object-contain p-40 opacity-20"
          alt="C++ Programming"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <span className="px-4 py-1.5 rounded-full bg-white/5 text-primary text-sm font-medium mb-8 inline-block border border-primary/20">
          Reliability
        </span>
        <h2 className="text-4xl md:text-6xl font-display font-semibold text-white mb-20 tracking-tight">
          Reliable, Safe, and Validated
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { label: "Placement Rate", value: "95%", sub: "Career Success" },
            { label: "Students Trained", value: "2000+", sub: "Industry Ready" },
            { label: "Hiring Partners", value: "500+", sub: "Top IT Companies" }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                "glass p-8 rounded-3xl border-white/5 bg-white/5 hover:bg-white/10 transition-all hover:shadow-[0_0_30px_rgba(255,215,0,0.1)]",
                i === 2 && "sm:col-span-2 lg:col-span-1"
              )}
            >
              <div className="text-5xl md:text-6xl font-display font-bold text-primary mb-2 drop-shadow-[0_0_10px_rgba(217,70,239,0.3)]">
                {stat.value}
              </div>
              <div className="text-lg font-medium text-white mb-1">{stat.label}</div>
              <div className="text-sm text-slate-500">{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
