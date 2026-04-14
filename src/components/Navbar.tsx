import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Laptop } from "lucide-react";

export function Navbar({ onEnroll }: { onEnroll: () => void }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <nav className="flex items-center justify-between w-full max-w-7xl px-6 py-3 glass rounded-full border-slate-200">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm overflow-hidden border border-slate-100 p-1">
            <img 
              src="https://picsum.photos/seed/sgmk-logo-it/100/100" 
              alt="SGMK Tech Logo" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold font-display tracking-tight text-slate-900 leading-none">SGMK Tech</span>
            <span className="text-[10px] font-medium text-slate-500 uppercase tracking-widest">Skill Academy</span>
          </div>
        </div>

        <div className="hidden md:block">
          <NavigationMenu>
            <NavigationMenuList className="gap-1">
              <NavigationMenuItem>
                <NavigationMenuLink 
                  href="#courses"
                  className={cn(navigationMenuTriggerStyle(), "bg-transparent text-slate-600 hover:text-primary hover:bg-primary/5")}
                >
                  Courses
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink 
                  href="#colleges"
                  className={cn(navigationMenuTriggerStyle(), "bg-transparent text-slate-600 hover:text-primary hover:bg-primary/5")}
                >
                  For Colleges
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink 
                  href="#about"
                  className={cn(navigationMenuTriggerStyle(), "bg-transparent text-slate-600 hover:text-primary hover:bg-primary/5")}
                >
                  About Us
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink 
                  href="#contact"
                  className={cn(navigationMenuTriggerStyle(), "bg-transparent text-slate-600 hover:text-primary hover:bg-primary/5")}
                >
                  Contact
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" className="hidden sm:inline-flex text-slate-600 hover:text-slate-900 hover:bg-slate-100">Log in</Button>
          <Button 
            onClick={onEnroll}
            className="rounded-full px-6 bg-primary hover:bg-primary/90 text-slate-900 font-semibold shadow-sm"
          >
            Enroll Now
          </Button>
        </div>
      </nav>
    </header>
  );
}
