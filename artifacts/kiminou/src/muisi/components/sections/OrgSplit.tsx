import { siteContent } from "@/muisi/content/siteContent";
import { ArrowUpRight, Instagram, Facebook } from "lucide-react";
import { useRevealOnScroll } from "@/muisi/hooks/useRevealOnScroll";
import { cn } from "@/lib/utils";

export function OrgSplit() {
  const { ref, isVisible } = useRevealOnScroll();

  const orgStyles = [
    { color: "congo-green", icon: Instagram, platform: "Instagram" },
    { color: "congo-red", icon: Facebook, platform: "Facebook" },
  ];

  return (
    <section id="organizations" className="py-32 relative bg-muisi-congo-red" ref={ref}>
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-muisi-congo-yellow/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className={cn(
          "text-center mb-16 transition-all duration-1000",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <span className="text-muisi-gold text-xs tracking-[0.3em] uppercase mb-4 block">Leadership</span>
          <h2 className="font-muisi-serif text-4xl md:text-5xl text-muisi-ivory">Organizations</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-px bg-white/5 rounded-lg overflow-hidden">
          {siteContent.organizations.map((org, index) => {
            const style = orgStyles[index] || orgStyles[0];
            const Icon = style.icon;
            
            return (
              <div 
                key={org.name} 
                className={cn(
                  "bg-black/30 backdrop-blur-md p-10 lg:p-16 hover:bg-black/40 transition-all duration-500 group relative overflow-hidden",
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                )}
                style={{ transitionDelay: `${index * 200}ms` }}
                data-testid={`card-org-${index}`}
              >
                {/* Top Accent Line */}
                <div className={cn(
                  "absolute top-0 left-0 w-full h-1 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700",
                  `bg-muisi-${style.color}`
                )} />
                
                {/* Logo/Name */}
                <div className="mb-8">
                  <h3 className="text-3xl lg:text-4xl font-muisi-serif text-white group-hover:text-muisi-gold transition-colors">
                    {org.name}
                  </h3>
                  <p className={cn(
                    "text-xs tracking-[0.2em] uppercase mt-2 font-bold",
                    `text-muisi-${style.color}`
                  )}>
                    {org.role}
                  </p>
                </div>
                
                {/* Divider */}
                <div className="w-12 h-px bg-white/20 mb-8 group-hover:w-24 transition-all duration-500" />
                
                {/* Mission */}
                <blockquote className="text-lg lg:text-xl font-light italic text-white/90 mb-8 leading-relaxed">
                  "{org.mission}"
                </blockquote>
                
                {/* Highlights */}
                <ul className="space-y-3 mb-10">
                  {org.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/80 text-sm">
                      <span className={cn("w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0", `bg-muisi-${style.color}`)} />
                      {item}
                    </li>
                  ))}
                </ul>
                
                {/* CTA */}
                <a 
                  href={org.learnMoreUrl}
                  target="_blank"
                  rel="noopener noreferrer" 
                  className={cn(
                    "inline-flex items-center gap-3 text-white hover:text-muisi-gold text-sm uppercase tracking-[0.15em] transition-all group-hover:translate-x-2 duration-300",
                    `hover:text-muisi-${style.color}`
                  )}
                  data-testid={`link-org-${index}`}
                >
                  <Icon size={18} />
                  <span>Follow on {style.platform}</span>
                  <ArrowUpRight size={14} className="opacity-50" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
