export function Footer() {
  return (
    <footer className="bg-black/20 backdrop-blur-md py-16 text-center relative">
      {/* Top Border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container mx-auto px-6">
        {/* Logo */}
        <div className="mb-8">
          <span className="font-muisi-serif text-2xl text-muisi-ivory tracking-tight">MUISI-KONGO</span>
          <span className="block text-[10px] font-muisi-sans tracking-[0.3em] text-muisi-gold uppercase mt-1">Malonga</span>
        </div>

        {/* Tagline */}
        <p className="text-muisi-ivory/40 text-sm font-light mb-8 max-w-md mx-auto">
          Preserving the sacred traditions of Kongolese dance and culture for future generations.
        </p>

        {/* Congo Flag Divider */}
        <div className="flex justify-center gap-2 mb-8">
          <div className="w-8 h-1 bg-muisi-congo-green rounded-full" />
          <div className="w-8 h-1 bg-muisi-congo-yellow rounded-full" />
          <div className="w-8 h-1 bg-muisi-congo-red rounded-full" />
        </div>

        {/* Copyright */}
        <p className="text-muisi-ivory/30 text-[10px] uppercase tracking-[0.2em] mb-4">
          &copy; {new Date().getFullYear()} Muisi-kongo Malonga. All Rights Reserved.
        </p>
        
        {/* Credit */}
        <div className="opacity-40 hover:opacity-100 transition-opacity duration-300">
          <a 
            href="https://www.aafcbuilders.org/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[10px] uppercase tracking-[0.2em] text-muisi-gold hover:text-muisi-congo-yellow transition-colors"
          >
            Made by AAFC
          </a>
        </div>
      </div>
    </footer>
  );
}
