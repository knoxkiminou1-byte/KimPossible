import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence, useSpring } from "framer-motion";
import { Menu, X, Search } from "lucide-react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/books", label: "Books" },
  { href: "/author", label: "Bio" },
  { href: "/sports", label: "Athletics" },
  { href: "/podcast", label: "KimYaps" },
  { href: "/press", label: "Press" },
  { href: "/contact", label: "Contact" },
];

const THEME_KEY = "kiminou-theme";

function useInkPaper() {
  const [isPaper, setIsPaper] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(THEME_KEY) === "paper";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isPaper) {
      root.setAttribute("data-theme", "paper");
      localStorage.setItem(THEME_KEY, "paper");
    } else {
      root.setAttribute("data-theme", "noir");
      localStorage.setItem(THEME_KEY, "noir");
    }
  }, [isPaper]);

  return { isPaper, toggle: () => setIsPaper(p => !p) };
}

function MagneticNavLink({ href, label, active, index }: { href: string; label: string; active: boolean; index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const rawX = useSpring(0, { stiffness: 380, damping: 28 });
  const rawY = useSpring(0, { stiffness: 380, damping: 28 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 7;
    const y = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 4;
    rawX.set(x);
    rawY.set(y);
  };

  const onLeave = () => { rawX.set(0); rawY.set(0); };

  return (
    <Link href={href} data-testid={`nav-${label.toLowerCase()}`}>
      <motion.span
        ref={ref}
        className={`relative text-xs uppercase tracking-[0.18em] font-medium cursor-pointer transition-colors duration-300 inline-block ${
          active ? "text-amber-300" : "text-white/65 hover:text-white"
        }`}
        style={{ x: rawX, y: rawY }}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 + index * 0.07, duration: 0.4 }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {label}
        <motion.span
          className="absolute -bottom-0.5 left-0 h-px bg-amber-300 origin-left"
          initial={{ scaleX: active ? 1 : 0 }}
          animate={{ scaleX: active ? 1 : 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.25 }}
          style={{ width: "100%" }}
        />
      </motion.span>
    </Link>
  );
}

function InkPaperToggle({ isPaper, onToggle }: { isPaper: boolean; onToggle: () => void }) {
  return (
    <motion.button
      onClick={onToggle}
      title={isPaper ? "Switch to Ink (dark)" : "Switch to Paper (light)"}
      className="hidden md:flex items-center gap-2 px-3 py-1.5 border border-white/10 hover:border-amber-400/30 transition-all duration-300 group ml-2"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
    >
      <AnimatePresence mode="wait">
        {isPaper ? (
          <motion.span
            key="ink"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-[8px] uppercase tracking-[0.35em] text-amber-900/70 group-hover:text-amber-800"
          >
            ◼ Ink
          </motion.span>
        ) : (
          <motion.span
            key="paper"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-[8px] uppercase tracking-[0.35em] text-white/55 group-hover:text-amber-400/72"
          >
            ◻ Paper
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();
  const { isPaper, toggle } = useInkPaper();
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  useEffect(() => {
    if (!menuOpen) return;

    const firstLink = menuRef.current?.querySelector<HTMLElement>("a, button");
    firstLink?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !menuRef.current) return;
      const focusable = menuRef.current.querySelectorAll<HTMLElement>("a, button");
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? isPaper
              ? "bg-amber-50/95 backdrop-blur-xl border-b border-amber-900/10"
              : "bg-black/95 backdrop-blur-xl border-b border-amber-500/10"
            : "bg-transparent"
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        data-testid="header-main"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" data-testid="logo-button">
              <motion.span
                className={`font-serif text-base md:text-lg tracking-[0.25em] uppercase font-semibold cursor-pointer ${
                  isPaper
                    ? "text-amber-900"
                    : "bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-300 bg-clip-text text-transparent"
                }`}
                whileHover={{ opacity: 0.8 }}
                transition={{ duration: 0.2 }}
              >
                Kiminou Knox
              </motion.span>
            </Link>

            <nav className="hidden lg:flex items-center gap-4 xl:gap-7" aria-label="Main navigation">
              {navItems.map((item, i) => (
                <MagneticNavLink
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  active={location === item.href}
                  index={i}
                />
              ))}
              <Link href="/search" aria-label="Search website" className="p-2"><Search className="w-5 h-5" /></Link>
              <InkPaperToggle isPaper={isPaper} onToggle={toggle} />
            </nav>

            <button
              ref={menuToggleRef}
              className={`lg:hidden transition-colors p-2 ${isPaper ? "text-amber-900/70 hover:text-amber-900" : "text-white/70 hover:text-white"}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-4 sm:gap-6 overflow-y-auto py-20 ${
              isPaper ? "bg-amber-50" : "bg-black"
            }`}
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <Link href="/" onClick={() => setMenuOpen(false)}>
              <span className={`font-serif text-2xl tracking-[0.25em] uppercase ${isPaper ? "text-amber-900" : "text-amber-300"}`}>
                Kiminou Knox
              </span>
            </Link>
            <div className="w-12 h-px bg-amber-300/40 mx-auto" />
            {navItems.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
              >
                <Link href={item.href}>
                  <span className={`text-xl uppercase tracking-[0.25em] transition-colors cursor-pointer ${
                    isPaper ? "text-amber-800/80 hover:text-amber-900" : "text-white/80 hover:text-amber-300"
                  }`}>
                    {item.label}
                  </span>
                </Link>
              </motion.div>
            ))}
            <Link href="/search" onClick={()=>setMenuOpen(false)} className={`text-xl uppercase tracking-[0.25em] ${isPaper?"text-amber-900":"text-amber-200"}`}>Search website</Link>
            <button
              onClick={toggle}
              className={`text-sm uppercase tracking-[0.3em] mt-4 ${isPaper ? "text-amber-800/50" : "text-white/55"}`}
            >
              {isPaper ? "◼ Switch to Ink" : "◻ Switch to Paper"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
