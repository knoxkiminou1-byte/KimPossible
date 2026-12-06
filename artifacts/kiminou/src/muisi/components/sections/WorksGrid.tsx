import { useState, useEffect } from "react";
import { siteContent } from "@/muisi/content/siteContent";
import { X, Play, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRevealOnScroll } from "@/muisi/hooks/useRevealOnScroll";

type Work = typeof siteContent.featuredWorks[0];

export function WorksGrid() {
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);
  const { ref, isVisible } = useRevealOnScroll();

  useEffect(() => {
    const priorOverflow = document.body.style.overflow;
    if (selectedWork) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = priorOverflow;
    }
    return () => { document.body.style.overflow = priorOverflow; };
  }, [selectedWork]);

  const workColors = ["congo-green", "congo-yellow", "congo-red", "gold"];

  return (
    <section id="works" className="py-32 relative bg-muisi-congo-yellow text-muisi-ink" ref={ref}>
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-muisi-congo-red/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-muisi-congo-green/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={cn(
          "text-center mb-16 transition-all duration-1000",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <span className="text-muisi-gold text-xs tracking-[0.3em] uppercase mb-4 block">Portfolio</span>
          <h2 className="font-muisi-serif text-4xl md:text-6xl text-muisi-ink">Selected Works</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {siteContent.featuredWorks.map((work, index) => {
            const color = workColors[index % workColors.length];
            return (
              <div 
                key={work.id}
                onClick={() => setSelectedWork(work)}
                className={cn(
                  "group cursor-pointer relative aspect-[16/10] overflow-hidden bg-white/20 backdrop-blur-sm border border-black/5 transition-all duration-700 hover:border-black/10",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                )}
                style={{ transitionDelay: `${index * 150}ms` }}
                data-testid={`card-work-${work.id}`}
              >
                {/* Image */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={work.images[0] || "/muisi/images/hero-painting.png"} 
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-60 group-hover:opacity-80"
                    onError={(e) => {
                      e.currentTarget.src = "/muisi/images/hero-painting.png";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-muisi-ink via-muisi-ink/50 to-transparent" />
                </div>

                {/* Hover Accent Line */}
                <div className={cn(
                  "absolute top-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500",
                  `bg-muisi-${color}`
                )} />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 p-6 lg:p-8 w-full z-10">
                  <span className={cn(
                    "text-xs tracking-[0.2em] uppercase font-medium mb-3 block opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500",
                    `text-muisi-${color}`
                  )}>
                    {work.type}
                  </span>
                  <h3 className="text-2xl lg:text-3xl font-muisi-serif text-white mb-2 group-hover:translate-x-2 transition-transform duration-500">
                    {work.title}
                  </h3>
                  <p className="text-white/90 text-sm line-clamp-2 group-hover:text-white group-hover:translate-x-2 transition-all duration-500 delay-75">
                    {work.logline}
                  </p>
                </div>

                {/* View Prompt */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="flex items-center gap-2 text-muisi-ivory/60 text-xs uppercase tracking-widest">
                    <span>View</span>
                    <ArrowRight size={12} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      {selectedWork && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 animate-[modalIn_0.4s_cubic-bezier(0.16,1,0.3,1)_forwards]">
          <div 
            className="absolute inset-0 bg-muisi-ink/95 backdrop-blur-md" 
            onClick={() => setSelectedWork(null)}
          />
          
          <div className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-muisi-charcoal border border-white/10 shadow-2xl">
            {/* Close Button */}
            <button 
              onClick={() => setSelectedWork(null)}
              className="absolute top-4 right-4 z-50 p-2 bg-muisi-ink/50 backdrop-blur text-muisi-ivory border border-white/10 hover:border-muisi-gold hover:text-muisi-gold transition-colors rounded-full"
              data-testid="button-close-modal"
            >
              <X size={20} />
            </button>

            {/* Congo Flag Top Bar */}
            <div className="absolute top-0 left-0 w-full h-1 flex">
              <div className="flex-1 bg-muisi-congo-green" />
              <div className="flex-1 bg-muisi-congo-yellow" />
              <div className="flex-1 bg-muisi-congo-red" />
            </div>

            <div className="flex flex-col lg:flex-row">
              {/* Media Side */}
              <div className="w-full lg:w-1/2 bg-muisi-ink relative min-h-[300px] lg:min-h-[500px]">
                {selectedWork.videoEmbedUrl ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-neutral-900">
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mx-auto mb-4">
                        <Play className="text-white/50 ml-1" />
                      </div>
                      <span className="text-white/30 text-xs uppercase tracking-widest">Video Coming Soon</span>
                    </div>
                  </div>
                ) : (
                  <img 
                    src={selectedWork.images[0] || "/muisi/images/hero-painting.png"} 
                    alt={selectedWork.title} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/muisi/images/hero-painting.png";
                    }}
                  />
                )}
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 p-8 lg:p-12">
                <span className="text-muisi-congo-yellow text-xs tracking-[0.2em] uppercase font-medium mb-4 block">
                  {selectedWork.type}
                </span>
                
                <h2 className="font-muisi-serif text-3xl lg:text-4xl text-muisi-ivory mb-6">
                  {selectedWork.title}
                </h2>
                
                <p className="text-lg font-light text-muisi-ivory/80 mb-8 leading-relaxed border-l-2 border-muisi-congo-green pl-6">
                  {selectedWork.shortDescription}
                </p>

                <div className="text-muisi-ivory/60 font-light leading-relaxed mb-10 text-sm">
                  <p>{selectedWork.longDescription}</p>
                </div>

                <div>
                  <span className="text-white/30 text-xs uppercase tracking-widest block mb-4">Themes</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedWork.themes.map((theme, i) => {
                      const colors = ["congo-green", "congo-yellow", "congo-red"];
                      const color = colors[i % colors.length];
                      return (
                        <span 
                          key={theme} 
                          className={cn(
                            "px-3 py-1 border text-xs uppercase tracking-widest cursor-default",
                            `border-muisi-${color}/30 text-muisi-${color}`
                          )}
                        >
                          {theme}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
