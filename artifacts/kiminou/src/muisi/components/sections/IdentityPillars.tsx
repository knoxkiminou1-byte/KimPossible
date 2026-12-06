import { siteContent } from "@/muisi/content/siteContent";
import { cn } from "@/lib/utils";
import { useRevealOnScroll } from "@/muisi/hooks/useRevealOnScroll";

export function IdentityPillars() {
  const { ref, isVisible } = useRevealOnScroll();

  const pillarColors = [
    { accent: "congo-green", glow: "bg-muisi-congo-green/20" },
    { accent: "congo-yellow", glow: "bg-muisi-congo-yellow/20" },
    { accent: "congo-red", glow: "bg-muisi-congo-red/20" },
  ];

  return (
    <section id="identity" className="relative py-32 overflow-hidden bg-muisi-congo-green" ref={ref}>
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-muisi-congo-green/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-muisi-congo-red/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className={cn(
          "text-center mb-20 transition-all duration-1000",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <span className="text-muisi-gold text-xs tracking-[0.3em] uppercase mb-4 block">The Practice</span>
          <h2 className="font-muisi-serif text-4xl md:text-5xl text-muisi-ivory">Three Pillars</h2>
        </div>

        <div className={cn(
          "grid md:grid-cols-3 gap-6 lg:gap-8 transition-all duration-1000",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          {siteContent.identityPillars.map((pillar, index) => {
            const color = pillarColors[index] || pillarColors[0];
            
            return (
              <div 
                key={index} 
                className="group relative p-8 lg:p-10 bg-black/20 backdrop-blur-sm border border-white/5 hover:border-white/10 transition-all duration-500 hover:-translate-y-2"
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`card-pillar-${index}`}
              >
                {/* Top Accent Bar */}
                <div className={cn(
                  "absolute top-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-700",
                  `bg-muisi-${color.accent}`
                )} />
                
                {/* Number */}
                <span className={cn(
                  "font-muisi-serif italic text-5xl mb-6 block opacity-20 group-hover:opacity-60 transition-opacity text-white"
                )}>
                  0{index + 1}
                </span>
                
                {/* Title */}
                <h3 className="text-2xl lg:text-3xl font-muisi-serif text-white mb-3 group-hover:text-muisi-gold transition-colors">
                  {pillar.title}
                </h3>

                {/* Subtitle */}
                <span className={cn(
                  "text-xs tracking-[0.2em] uppercase mb-6 block font-bold",
                  `text-muisi-${color.accent}`
                )}>
                  {pillar.subtitle}
                </span>
                
                {/* Divider */}
                <div className={cn(
                  "w-8 h-px mb-6 transition-all duration-500 group-hover:w-16",
                  `bg-muisi-${color.accent}`
                )} />
                
                {/* Description */}
                <p className="text-white/90 leading-relaxed font-light text-sm group-hover:text-white transition-colors">
                  {pillar.description}
                </p>

                {/* Hover Glow */}
                <div className={cn(
                  "absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl",
                  color.glow
                )} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
