import { siteContent } from "@/muisi/content/siteContent";
import { Mail, ArrowUpRight, Instagram, Linkedin, Facebook } from "lucide-react";
import { useRevealOnScroll } from "@/muisi/hooks/useRevealOnScroll";
import { cn } from "@/lib/utils";

export function BookingBlock() {
  const mailtoLink = `mailto:${siteContent.booking.email}?subject=Booking Inquiry: Muisi-kongo Malonga`;
  const { ref, isVisible } = useRevealOnScroll();

  const socialIcons: Record<string, any> = {
    "Instagram": Instagram,
    "LinkedIn": Linkedin,
    "Facebook": Facebook
  };

  return (
    <section id="booking" className="py-32 relative bg-muisi-congo-blue" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-muisi-gold/5 rounded-full blur-[150px]" />
      </div>

      {/* Top Border */}
      <div className="absolute top-0 left-0 w-full h-px bg-white/10" />

      <div className="container mx-auto px-6 text-center max-w-4xl relative z-10">
        {/* Header */}
        <div className={cn(
          "mb-12 transition-all duration-1000",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <span className="text-muisi-gold text-xs tracking-[0.3em] uppercase mb-4 block">Work Together</span>
          <h2 className="font-muisi-serif text-4xl md:text-6xl text-muisi-ivory">
            Booking & Inquiries
          </h2>
        </div>
        
        {/* Service Tags */}
        <div className={cn(
          "flex flex-wrap justify-center gap-3 mb-16 transition-all duration-1000 delay-200",
          isVisible ? "opacity-100" : "opacity-0"
        )}>
          {siteContent.booking.inquiryTypes.map((type, i) => {
            const colors = ["congo-green", "congo-yellow", "congo-red", "gold", "congo-green"];
            const color = colors[i % colors.length];
            return (
              <span 
                key={type} 
                className={cn(
                  "px-5 py-2 bg-black/40 border text-xs uppercase tracking-widest transition-all cursor-default hover:-translate-y-1 font-bold",
                  `border-muisi-${color}/40 text-white hover:border-muisi-${color} hover:text-muisi-${color}`
                )}
                data-testid={`tag-service-${i}`}
              >
                {type}
              </span>
            );
          })}
        </div>

        {/* Email CTA */}
        <a 
          href={mailtoLink}
          className={cn(
            "group inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-20 transition-all duration-1000 delay-400",
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          )}
          data-testid="link-email"
        >
          <span className="text-xl sm:text-2xl md:text-4xl font-muisi-serif text-muisi-gold group-hover:text-muisi-congo-yellow transition-colors">
            {siteContent.booking.email}
          </span>
          <div className="w-12 h-12 rounded-full border border-muisi-gold/30 flex items-center justify-center group-hover:bg-muisi-gold group-hover:text-muisi-ink transition-all group-hover:scale-110">
            <Mail size={18} />
          </div>
        </a>

        {/* Social Links */}
        <div className={cn(
          "flex justify-center gap-8 pt-12 border-t border-white/5 transition-all duration-1000 delay-600",
          isVisible ? "opacity-100" : "opacity-0"
        )}>
          {siteContent.booking.socials.map(soc => {
            const Icon = socialIcons[soc.label];
            return (
              <a 
                key={soc.label} 
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-muisi-ivory/40 hover:text-muisi-gold transition-all hover:-translate-y-1"
                data-testid={`link-social-${soc.label.toLowerCase()}`}
              >
                {Icon && <Icon size={18} />}
                <span className="text-xs uppercase tracking-widest hidden sm:inline">{soc.label}</span>
                <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            );
          })}
        </div>
      </div>

      {/* Bottom Congo Flag Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 flex">
        <div className="flex-1 bg-muisi-congo-green" />
        <div className="flex-1 bg-muisi-congo-yellow" />
        <div className="flex-1 bg-muisi-congo-red" />
      </div>
    </section>
  );
}
