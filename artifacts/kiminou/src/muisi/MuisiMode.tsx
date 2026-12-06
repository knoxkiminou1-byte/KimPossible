import { Link } from "wouter";
import { useEffect, useRef } from "react";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { IdentityPillars } from "./components/sections/IdentityPillars";
import { WorksGrid } from "./components/sections/WorksGrid";
import { OrgSplit } from "./components/sections/OrgSplit";
import { EducationPrograms } from "./components/sections/EducationPrograms";
import { CommunityImpact } from "./components/sections/CommunityImpact";
import { EPKBlock } from "./components/sections/EPKBlock";
import { BookingBlock } from "./components/sections/BookingBlock";
export default function MuisiMode({ onExit }: { onExit: () => void }) {
  const main = useRef<HTMLElement>(null);
  useEffect(() => { main.current?.focus({ preventScroll: true }); }, []);
  return (
    <div className="muisi-mode" data-testid="muisi-mode">
      <Navbar />
      <main ref={main} tabIndex={-1} id="main-content" className="relative z-10 focus:outline-none">
        <Hero />
        <IdentityPillars />
        <WorksGrid />
        <OrgSplit />
        <EducationPrograms />
        <CommunityImpact />
        <EPKBlock />
        <BookingBlock />
      </main>
      <Footer />
      <nav aria-label="Kiminou Knox" className="flex justify-center gap-6 pb-4 text-sm text-muisi-ivory">
        <Link href="/books" onClick={onExit}>Books</Link>
        <Link href="/contact" onClick={onExit}>Contact</Link>
      </nav>
    </div>
  );
}
