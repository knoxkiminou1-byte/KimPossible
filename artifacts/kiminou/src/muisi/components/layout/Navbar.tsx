import { siteContent } from "@/muisi/content/siteContent";
import { Menu, X, Instagram, Linkedin, Facebook } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const socialIconMap: Record<string, any> = {
    "Instagram": Instagram,
    "LinkedIn": Linkedin,
    "Facebook": Facebook
  };

  return (
    <header className={cn(
      "fixed top-0 w-full z-50 transition-all duration-500",
      scrolled ? "bg-black/95 backdrop-blur-md py-3 shadow-lg border-b border-white/10" : "bg-black/90 backdrop-blur-sm py-4 border-b border-white/5"
    )}>
      {/* Congo Flag Top Bar */}
      <div className="absolute top-0 left-0 w-full h-0.5 flex">
        <div className="flex-1 bg-muisi-congo-green" />
        <div className="flex-1 bg-muisi-congo-yellow" />
        <div className="flex-1 bg-muisi-congo-red" />
      </div>

      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a 
          href="#" 
          className="font-muisi-serif text-2xl md:text-3xl tracking-tight text-muisi-ivory relative group flex-shrink-0"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          data-testid="link-logo"
        >
          <span className="group-hover:text-muisi-gold transition-colors">MUISI-KONGO</span>
          <span className="block text-[10px] md:text-xs font-muisi-sans tracking-[0.25em] text-muisi-gold uppercase mt-1">Malonga</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {siteContent.nav.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="relative text-[11px] xl:text-xs uppercase tracking-widest text-muisi-ivory font-semibold hover:text-muisi-gold transition-colors group py-2 whitespace-nowrap"
              data-testid={`nav-${item.id}`}
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-muisi-congo-green via-muisi-congo-yellow to-muisi-congo-red transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </button>
          ))}
          
          <div className="w-px h-5 bg-white/10 mx-2" />
          
          {/* Socials */}
          <div className="flex items-center gap-4">
            {siteContent.booking.socials.map((social) => {
              const Icon = socialIconMap[social.label];
              return (
                <a 
                  key={social.label} 
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muisi-ivory/50 hover:text-muisi-gold transition-all hover:-translate-y-0.5 duration-300"
                  data-testid={`nav-social-${social.label.toLowerCase()}`}
                >
                  {Icon && <Icon size={16} />}
                </a>
              );
            })}
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-muisi-ivory hover:text-muisi-gold transition-colors p-2"
          onClick={() => setIsOpen(!isOpen)}
          data-testid="button-menu-toggle"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "fixed inset-0 bg-muisi-ink z-40 flex flex-col items-center justify-center gap-6 transition-all duration-500 lg:hidden",
        isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
      )}>
        {/* Congo Colors Background */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-muisi-congo-green/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-muisi-congo-red/10 rounded-full blur-[100px]" />
        </div>

        {siteContent.nav.map((item, i) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="font-muisi-serif text-3xl text-muisi-ivory hover:text-muisi-gold transition-colors"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            {item.label}
          </button>
        ))}
        
        <div className="flex gap-6 mt-8 pt-8 border-t border-white/10">
          {siteContent.booking.socials.map((social) => {
            const Icon = socialIconMap[social.label];
            return (
              <a 
                key={social.label} 
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muisi-ivory/50 hover:text-muisi-gold transition-colors"
              >
                {Icon && <Icon size={22} />}
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
