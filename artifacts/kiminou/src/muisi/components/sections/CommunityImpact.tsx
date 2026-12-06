import { siteContent } from "@/muisi/content/siteContent";
import { cn } from "@/lib/utils";
import { useRevealOnScroll } from "@/muisi/hooks/useRevealOnScroll";
import { Users, Sparkles } from "lucide-react";

export function CommunityImpact() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section id="impact" className="py-32 relative bg-muisi-congo-green" ref={ref}>
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-muisi-congo-green/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-muisi-congo-red/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-12 lg:gap-20 relative z-10">
        {/* Sticky Header */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <span className="text-muisi-gold text-xs tracking-[0.3em] uppercase mb-4 block">Making a Difference</span>
            <h2 className={cn(
              "font-muisi-serif text-4xl lg:text-5xl text-muisi-ivory mb-8 transition-opacity duration-1000",
              isVisible ? "opacity-100" : "opacity-0"
            )}>
              Community<br/>Impact
            </h2>
            <div className={cn(
              "h-1 bg-gradient-to-r from-muisi-congo-green via-muisi-congo-yellow to-muisi-congo-red transition-all duration-1000 delay-300",
              isVisible ? "w-24 opacity-100" : "w-0 opacity-0"
            )} />
          </div>
        </div>
        
        {/* Content Column */}
        <div className="lg:col-span-8 space-y-16">
          {/* Makinu */}
          <div className={cn(
            "transition-all duration-1000 delay-200",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
          )}>
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="text-muisi-congo-green" size={18} />
              <span className="text-muisi-congo-green text-xs uppercase tracking-[0.2em] font-medium">Public Arts Series</span>
            </div>
            <h3 className="text-3xl lg:text-4xl font-muisi-serif text-white mb-6">{siteContent.communityImpact.spotlight.title}</h3>
            <p className="text-white/90 font-light leading-relaxed text-lg border-l-2 border-muisi-congo-green pl-6 py-2">
              {siteContent.communityImpact.spotlight.description}
            </p>
          </div>

          {/* Youth */}
          <div className={cn(
            "transition-all duration-1000 delay-400",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
          )}>
            <div className="flex items-center gap-3 mb-4">
              <Users className="text-muisi-congo-yellow" size={18} />
              <span className="text-muisi-congo-yellow text-xs uppercase tracking-[0.2em] font-medium">Youth Development</span>
            </div>
            <h3 className="text-3xl lg:text-4xl font-muisi-serif text-white mb-6">{siteContent.communityImpact.youth.title}</h3>
            <p className="text-white/90 font-light leading-relaxed text-lg border-l-2 border-muisi-congo-yellow pl-6 py-2">
              {siteContent.communityImpact.youth.description}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
