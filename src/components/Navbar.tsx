import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Laptop, Menu, X, ArrowRight } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar({ onEnroll }: { onEnroll: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#courses", label: "Courses" },
    { href: "#colleges", label: "For Colleges" },
    { href: "#about", label: "About Us" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <nav className="flex items-center justify-between w-full max-w-7xl px-6 py-3 glass rounded-full border-slate-200 relative">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-sm overflow-hidden border border-primary/20 p-1.5">
            <Laptop className="w-full h-full text-slate-900" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold font-display tracking-tight text-slate-900 leading-none">SGMK Tech</span>
            <span className="text-[10px] font-medium text-slate-500 uppercase tracking-widest">Skill Academy</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:block">
          <NavigationMenu>
            <NavigationMenuList className="gap-1">
              {navLinks.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <NavigationMenuLink 
                    href={link.href}
                    className={cn(navigationMenuTriggerStyle(), "bg-transparent text-slate-600 hover:text-primary hover:bg-primary/5")}
                  >
                    {link.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" className="hidden sm:inline-flex text-slate-600 hover:text-slate-900 hover:bg-slate-100">Log in</Button>
          <Button 
            onClick={onEnroll}
            className="rounded-full px-4 sm:px-6 bg-primary hover:bg-primary/90 text-slate-900 font-semibold shadow-sm text-sm sm:text-base"
          >
            Enroll Now
          </Button>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-900 hover:text-primary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              {/* Backdrop for mobile menu */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[-1] md:hidden"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                className="absolute top-full left-0 right-0 mt-4 p-8 bg-white rounded-[2rem] border border-slate-100 shadow-2xl md:hidden flex flex-col gap-6"
              >
                {navLinks.map((link) => (
                  <a 
                    key={link.href}
                    href={link.href}
                    className="text-xl font-bold text-slate-900 hover:text-primary px-4 py-2 rounded-2xl hover:bg-primary/5 transition-all flex items-center justify-between group"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                    <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ))}
                <hr className="border-slate-100" />
                <div className="flex flex-col gap-3">
                  <Button variant="outline" className="h-14 rounded-2xl border-slate-200 text-slate-900 font-bold">Log in</Button>
                  <Button 
                    onClick={() => {
                      onEnroll();
                      setIsMenuOpen(false);
                    }}
                    className="h-14 rounded-2xl bg-primary hover:bg-primary/90 text-slate-900 font-bold shadow-lg shadow-primary/10"
                  >
                    Enroll Now
                  </Button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
