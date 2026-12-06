import { siteContent } from "@/muisi/content/siteContent";
import { cn } from "@/lib/utils";
import { useRevealOnScroll } from "@/muisi/hooks/useRevealOnScroll";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export function EducationPrograms() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section id="education" className="py-32 relative overflow-hidden bg-muisi-congo-blue" ref={ref}>
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-muisi-congo-green via-muisi-congo-yellow to-muisi-congo-red opacity-30" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-muisi-congo-yellow/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Section Header */}
        <div className={cn(
          "flex flex-col md:flex-row justify-between items-start md:items-end mb-16 transition-all duration-1000",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <div>
            <span className="text-muisi-congo-yellow text-xs tracking-[0.3em] uppercase mb-4 block">The Academy</span>
            <h2 className="font-muisi-serif text-4xl md:text-5xl text-muisi-ivory">Education</h2>
          </div>
          <p className="text-muisi-ivory/50 text-sm max-w-md mt-4 md:mt-0 leading-relaxed">
            Learn the traditions, rhythms, and philosophy of Congolese dance and culture.
          </p>
        </div>

        {/* Featured Class */}
        <div className={cn(
          "bg-black/20 backdrop-blur-sm border border-white/5 p-8 lg:p-12 mb-10 transition-all duration-1000 delay-200 hover:border-muisi-congo-yellow/20",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-8 border-b border-white/5 pb-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-muisi-congo-green/20 rounded-full flex items-center justify-center flex-shrink-0">
                <GraduationCap className="text-muisi-congo-green" size={20} />
              </div>
              <div>
                <h3 className="text-2xl lg:text-3xl font-muisi-serif text-muisi-ivory mb-2">{siteContent.education.classes[0].title}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-muisi-ivory/50">
                  <span className="flex items-center gap-2">
                    <MapPin size={14} className="text-muisi-congo-yellow" />
                    {siteContent.education.classes[0].locationTBD}
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar size={14} className="text-muisi-congo-red" />
                    {siteContent.education.classes[0].scheduleTBD}
                  </span>
                </div>
              </div>
            </div>
            <div className="px-4 py-2 border border-muisi-congo-green/30 text-muisi-congo-green text-xs uppercase tracking-widest">
              Open to All Levels
            </div>
          </div>
          <p className="text-white/80 font-light leading-relaxed lg:text-lg max-w-3xl">
            {siteContent.education.classes[0].description}
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {siteContent.education.programs.map((prog, i) => (
            <div 
              key={i} 
              className={cn(
                "bg-black/20 backdrop-blur-sm p-8 lg:p-10 border border-white/5 hover:border-white/10 transition-all duration-500 group",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
              style={{ transitionDelay: `${400 + (i * 100)}ms` }}
              data-testid={`card-program-${i}`}
            >
              <div className={cn(
                "w-10 h-10 rounded-full border flex items-center justify-center mb-6 text-sm font-medium transition-all text-white",
                i === 0 ? "border-muisi-congo-green/30 group-hover:bg-muisi-congo-green group-hover:text-muisi-ink" :
                "border-muisi-congo-red/30 group-hover:bg-muisi-congo-red group-hover:text-muisi-ivory"
              )}>
                {i + 1}
              </div>
              <h4 className="text-xl lg:text-2xl font-muisi-serif text-white mb-4 group-hover:text-muisi-gold transition-colors">
                {prog.title}
              </h4>
              <p className="text-white/80 font-light leading-relaxed text-sm group-hover:text-white transition-colors">
                {prog.description}
              </p>
            </div>
          ))}
        </div>

        {/* Speaking / Teaching Section */}
        {siteContent.education.speaking && (
          <div className="mt-16 pt-16 border-t border-white/10">
            <h3 className="font-muisi-serif text-3xl text-muisi-ivory mb-8 text-center">Speaking, Workshops and Lectures</h3>
            <div className="max-w-4xl mx-auto">
              <p className="text-muisi-ivory/80 font-light leading-relaxed text-base mb-10 text-center">
                {siteContent.education.speaking.intro}
              </p>
              <h4 className="text-muisi-congo-yellow text-xs uppercase tracking-[0.2em] mb-6 text-center">Selected speaking engagements include:</h4>
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-4 mb-10">
                {siteContent.education.speaking.engagements.map((item: string, i: number) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-muisi-congo-yellow mt-2 flex-shrink-0" />
                    <p className="text-muisi-ivory/80 font-light leading-relaxed text-sm">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-muisi-ivory/60 font-light text-sm text-center italic">
                {siteContent.education.speaking.closing}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
