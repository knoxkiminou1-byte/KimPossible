import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function Hero() {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = "/muisi/images/hero-final-sepia.png";
    img.onload = () => setImageLoaded(true);
  }, []);

  return (
    <section
      id="hero"
      className="muisi-hero-fullbleed relative h-[100svh] min-h-[600px] md:min-h-[800px] flex items-center overflow-hidden"
    >
      {/* Background Image - The Composite */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-muisi-ink">
        <div 
          className={cn(
            "absolute inset-0 bg-cover bg-[position:70%_center] sm:bg-[position:center_35px] transition-opacity duration-1000 muisi-hero-image-drift",
            imageLoaded ? "opacity-100" : "opacity-0"
          )}
          style={{ 
            backgroundImage: `url(/muisi/images/hero-final-sepia.png)`,
          }}
        />
        <div className="muisi-hero-aurora-overlay" />
        <div className="muisi-hero-light-sweep" />
        <div className="muisi-hero-vignette" />
        {/* Subtle overlay to ensure nav visibility if needed, but keeping it minimal to show off the art */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/10" />
      </div>

      {/* Congo Flag Accent Line */}
      <div className="absolute top-0 left-0 w-full h-1 muisi-congo-gradient z-20" />

      {/* Content - Empty container for layout structure if needed later */}
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-end pb-16 md:pb-24">
      </div>

      {/* Hero Transition Line */}
      <div className="pointer-events-none absolute left-0 right-0 bottom-0 z-20 h-px muisi-hero-bottom-glow" />

      {/* Side Accent */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3 z-20">
        <div className="w-px h-16 bg-gradient-to-b from-muisi-congo-green via-muisi-congo-yellow to-muisi-congo-red" />
      </div>
    </section>
  );
}
