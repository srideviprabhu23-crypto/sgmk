import { motion } from "motion/react";
import { Layers, Zap, Shield, Globe, Code, Cpu, Laptop } from "lucide-react";
import { cn } from "@/lib/utils";

const courses = [
  {
    title: "Full Stack Development",
    description: "Master both frontend and backend technologies with real-world projects.",
    icon: Code,
    image: "/api/attachments/004383a0-5627-463d-82c8-84227918361b",
    color: "bg-blue-50 text-blue-600",
    size: "col-span-1 md:col-span-2"
  },
  {
    title: "Java Programming",
    description: "Deep dive into Java core and advanced concepts for enterprise apps.",
    icon: Laptop,
    image: "/api/attachments/40280208-a831-4191-881e-451996d99723",
    color: "bg-orange-50 text-orange-600",
    size: "col-span-1"
  },
  {
    title: "Python & Data Science",
    description: "Learn Python and its applications in data analysis and AI.",
    icon: Cpu,
    image: "/api/attachments/17f69f88-4c12-421b-8575-341e549e5999",
    color: "bg-yellow-50 text-yellow-600",
    size: "col-span-1"
  },
  {
    title: "Web Development",
    description: "Build modern, responsive websites using HTML, CSS, and JS.",
    icon: Globe,
    image: "/api/attachments/1d509f58-5221-496e-8919-497741369527",
    color: "bg-emerald-50 text-emerald-600",
    size: "col-span-1 md:col-span-2"
  },
  {
    title: "React / Frontend",
    description: "Master the most popular frontend library for modern web apps.",
    icon: Layers,
    image: "/api/attachments/9891f76d-159e-47f2-9856-070868848d7d",
    color: "bg-cyan-50 text-cyan-600",
    size: "col-span-1"
  },
  {
    title: "SQL & Database",
    description: "Learn to design and manage robust database systems.",
    icon: Shield,
    color: "bg-indigo-50 text-indigo-600",
    size: "col-span-1"
  },
  {
    title: "AI Basics",
    description: "Understand the fundamentals of Artificial Intelligence and ML.",
    icon: Zap,
    color: "bg-purple-50 text-purple-600",
    size: "col-span-1 md:col-span-3"
  }
];

export function Services() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto" id="courses">
      <div className="text-center mb-16">
        <span className="px-4 py-1.5 rounded-full bg-primary/10 text-slate-800 text-sm font-bold mb-4 inline-block border border-primary/20 uppercase tracking-wider">
          Popular Courses
        </span>
        <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-900">
          Industry-Ready Programs
        </h2>
        <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
          Choose from our wide range of job-oriented training programs designed to help you succeed.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={cn(
              "bento-card group cursor-pointer",
              course.size
            )}
          >
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 border border-slate-100", course.color)}>
              <course.icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-slate-900">{course.title}</h3>
            <p className="text-slate-500 leading-relaxed">{course.description}</p>
            
            <div className="mt-6 flex items-center text-primary font-bold text-sm group-hover:translate-x-1 transition-transform">
              Learn more <Zap className="w-4 h-4 ml-1 fill-current" />
            </div>

            <div className="absolute bottom-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              {course.image ? (
                <img src={course.image} alt={course.title} className="w-24 h-24 object-contain" />
              ) : (
                <course.icon className="w-24 h-24 text-slate-900" />
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
