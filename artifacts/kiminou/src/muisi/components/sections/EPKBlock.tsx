import { siteContent } from "@/muisi/content/siteContent";
import { Copy, Check, Award, Quote } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useRevealOnScroll } from "@/muisi/hooks/useRevealOnScroll";

export function EPKBlock() {
  const [copied, setCopied] = useState<string | null>(null);
  const { ref, isVisible } = useRevealOnScroll();

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="epk" className="py-32 relative bg-muisi-congo-red" ref={ref}>
      {/* Background */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-muisi-congo-green/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        {/* Header */}
        <div className={cn(
          "text-center mb-16 transition-all duration-1000",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <span className="text-muisi-gold text-xs tracking-[0.3em] uppercase mb-4 block">Press Kit</span>
          <h2 className="font-muisi-serif text-4xl md:text-5xl text-muisi-ivory">Artist Biography</h2>
        </div>

        {/* Bio Section */}
        <div className={cn(
          "transition-all duration-1000 delay-200",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start mb-16">
            {/* Photo */}
            <div className="w-full lg:w-64 flex-shrink-0">
              <div className="aspect-[3/4] relative overflow-hidden border border-white/10 group">
                <img 
                  src="/muisi/images/headshot.jpg" 
                  alt="Muisi-kongo Malonga" 
                  className="w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = "/muisi/images/hero-dancer-gold.png";
                    e.currentTarget.className = "w-full h-full object-contain p-8 bg-muisi-ink";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-muisi-ink/50 to-transparent" />
              </div>
            </div>
            
            {/* Bio Text */}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
                <h3 className="font-muisi-serif text-2xl text-muisi-ivory">Biography</h3>
                <button 
                  onClick={() => copyToClipboard(siteContent.epk.biography, "bio")}
                  className="flex items-center gap-2 text-muisi-ivory/40 text-xs hover:text-muisi-gold transition-colors uppercase tracking-widest"
                  data-testid="button-copy-bio"
                >
                  {copied === "bio" ? <Check size={12} className="text-muisi-congo-green" /> : <Copy size={12} />}
                  {copied === "bio" ? "Copied!" : "Copy"}
                </button>
              </div>
              
              <div className="space-y-5 text-white/90 font-light leading-relaxed">
                {siteContent.epk.biography.split('\n\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Awards */}
          <div className="bg-black/20 backdrop-blur-sm p-8 lg:p-10 border border-white/5 mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Award className="text-muisi-congo-yellow" size={20} />
              <h3 className="font-muisi-serif text-xl text-muisi-ivory">Awards & Recognition</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {siteContent.epk.awards.map((award, i) => (
                <div 
                  key={i} 
                  className="flex items-start gap-3 text-muisi-ivory/60 font-light"
                  data-testid={`text-award-${i}`}
                >
                  <span className={cn(
                    "w-2 h-2 rounded-full mt-1.5 flex-shrink-0",
                    i % 3 === 0 ? "bg-muisi-congo-green" : i % 3 === 1 ? "bg-muisi-congo-yellow" : "bg-muisi-congo-red"
                  )} />
                  {award}
                </div>
              ))}
            </div>
          </div>

          {/* Quotes */}
          {siteContent.epk.quotes && siteContent.epk.quotes.length > 0 && (
            <div className="grid md:grid-cols-2 gap-6">
              {siteContent.epk.quotes.map((quote, i) => (
                <div 
                  key={i} 
                  className="bg-black/20 backdrop-blur-sm p-8 border border-white/5 relative"
                  data-testid={`card-quote-${i}`}
                >
                  <Quote className="text-muisi-gold/30 absolute top-6 right-6" size={24} />
                  <p className="text-white font-light italic leading-relaxed mb-4">
                    "{quote.text}"
                  </p>
                  <span className="text-muisi-congo-yellow text-xs uppercase tracking-widest">
                    — {quote.source}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
