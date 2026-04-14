import { Laptop, MapPin, FileText, Calendar } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm overflow-hidden border border-white/10 p-1">
              <img 
                src="https://picsum.photos/seed/sgmk-logo-it/100/100" 
                alt="SGMK Tech Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold font-display tracking-tight text-white leading-none">SGMK Tech</span>
              <span className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">Skill Academy</span>
            </div>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-md">
            SGMK Tech Private Limited is a Bangalore-based training and technology company focused on bridging the gap between academic learning and industry requirements.
          </p>
          <div className="space-y-3 text-sm text-slate-500">
            <div className="flex items-center gap-3">
              <FileText className="w-4 h-4 text-primary" />
              <span>CIN: U85499KA2024PTC196081</span>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-primary" />
              <span>Incorporated: 20 December 2024</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Bangalore, Karnataka, India</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-white uppercase tracking-wider text-sm">Popular Courses</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li><a href="#courses" className="hover:text-primary transition-colors">Full Stack Development</a></li>
            <li><a href="#courses" className="hover:text-primary transition-colors">Java Programming</a></li>
            <li><a href="#courses" className="hover:text-primary transition-colors">Python & Data Science</a></li>
            <li><a href="#courses" className="hover:text-primary transition-colors">Web Development</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-white uppercase tracking-wider text-sm">Quick Links</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
            <li><a href="#colleges" className="hover:text-primary transition-colors">For Colleges</a></li>
            <li><a href="#team" className="hover:text-primary transition-colors">Our Team</a></li>
            <li><a href="#contact" className="hover:text-primary transition-colors">Contact Us</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} SGMK Tech Private Limited. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-slate-500 hover:text-primary transition-colors text-sm font-medium">Twitter</a>
          <a href="https://in.linkedin.com/in/manoj-kumar005" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-primary transition-colors text-sm font-medium">LinkedIn</a>
          <a href="#" className="text-slate-500 hover:text-primary transition-colors text-sm font-medium">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
