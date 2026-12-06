import { lazy, Suspense, useEffect, useState } from "react";
import { Switch, Route, Redirect, Router as WouterRouter, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useIdleReady } from "@/hooks/useIdleReady";
import { useShouldReduceEffects } from "@/hooks/useReducedMotion";
import RouteErrorBoundary from "@/components/RouteErrorBoundary";
import SecretModeSwitch from "@/muisi/SecretModeSwitch";

const LuxuryCursor = lazy(() => import("@/components/LuxuryFX/Cursor"));
const LiteraryTrail = lazy(() => import("@/components/LuxuryFX/LiteraryTrail"));
const ScrollProgress = lazy(() => import("@/components/ScrollProgress"));
const ScrollProgressArc = lazy(() => import("@/components/ScrollProgressArc"));
const BackToTop = lazy(() => import("@/components/LuxuryFX/BackToTop"));
const PageTransition = lazy(() => import("@/components/LuxuryFX/PageTransition"));
const CursorSpotlight = lazy(() => import("@/components/LuxuryFX/CursorSpotlight"));
const SectionDotNav = lazy(() => import("@/components/SectionDotNav"));
const FirstEditionOverlay = lazy(() => import("@/components/FirstEditionOverlay"));
const GlobalScene3D = lazy(() => import("@/components/LuxuryFX/GlobalScene3D"));
const Scene3DToggle = lazy(() => import("@/components/LuxuryFX/Scene3DToggle"));

const Splash = lazy(() => import("@/pages/Splash"));
const Home = lazy(() => import("@/pages/home"));
const About = lazy(() => import("@/pages/About"));
const Works = lazy(() => import("@/pages/Works"));
const Work = lazy(() => import("@/pages/Work"));
const Contact = lazy(() => import("@/pages/Contact"));
const Now = lazy(() => import("@/pages/Now"));
const Portfolio = lazy(() => import("@/pages/Portfolio"));
const NotFound = lazy(() => import("@/pages/not-found"));
const Speaking = lazy(() => import("@/pages/Speaking"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const Books = lazy(() => import("@/pages/Books"));
const BookUniverse = lazy(() => import("@/pages/BookUniverse"));
const BookDetail = lazy(() => import("@/pages/BookDetail"));
const Press = lazy(() => import("@/pages/Press"));
const MediaGallery = lazy(() => import("@/pages/MediaGallery"));
const Sports = lazy(() => import("@/pages/Sports"));
const Recruiting = lazy(() => import("@/pages/Recruiting"));
const Author = lazy(() => import("@/pages/Author"));
const LegacyTimeline = lazy(() => import("@/pages/LegacyTimeline"));
const ReadingList = lazy(() => import("@/pages/ReadingList"));
const Podcast = lazy(() => import("@/pages/Podcast"));
const StartHere = lazy(() => import("@/pages/StartHere"));
const SeoLibraryPage = lazy(() => import("@/pages/SeoLibraryPage"));

const POEM_FRAGMENTS = [
  "They called me wise before I learned what wisdom cost.",
  "Black boy. Bay Area. Author of ten books.",
  "Faith is the question and the answer in the same breath.",
  "The court and the page demand the same thing — truth.",
  "I write from silence. I play from fire.",
  "What is love to a man made to destroy it?",
  "Every book is a letter I couldn't deliver any other way.",
  "Roots don't grow without pressure and dark.",
];

function PageFallback() {
  const [fragmentIdx, setFragmentIdx] = useState(() => Math.floor(Math.random() * POEM_FRAGMENTS.length));

  useEffect(() => {
    const interval = setInterval(() => {
      setFragmentIdx(i => (i + 1) % POEM_FRAGMENTS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center max-w-md px-8">
        <div className="w-px h-16 bg-amber-400/20 mx-auto mb-8 animate-pulse" />
        <p className="font-serif italic text-white/55 text-sm leading-relaxed">
          "{POEM_FRAGMENTS[fragmentIdx]}"
        </p>
        <p className="text-[9px] uppercase tracking-[0.4em] text-amber-400/60 mt-6 animate-pulse">
          Kiminou Knox
        </p>
      </div>
    </div>
  );
}

function DeferredChrome() {
  const ready = useIdleReady();
  const reduceEffects = useShouldReduceEffects();

  if (!ready) return null;

  return (
    <Suspense fallback={null}>
      <GlobalScene3D />
      <Scene3DToggle />
      <FirstEditionOverlay />
      <LiteraryTrail />
      <ScrollProgress />
      <ScrollProgressArc />
      {!reduceEffects && <LuxuryCursor />}
      <BackToTop />
      <PageTransition />
      {!reduceEffects && <CursorSpotlight />}
      <SectionDotNav />
    </Suspense>
  );
}

function DocumentTitleSync() {
  useEffect(() => {
    const syncTitle = () => {
      const socialTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.content;
      if (socialTitle && document.title !== socialTitle) document.title = socialTitle;
    };

    syncTitle();
    const observer = new MutationObserver(syncTitle);
    observer.observe(document.head, { childList: true, subtree: true, attributes: true });
    return () => observer.disconnect();
  }, []);

  return null;
}

function Router() {
  const [location] = useLocation();

  return (
    // Keyed on location so the boundary resets when the visitor navigates away
    // from a page that failed — one bad route never traps the whole session.
    <RouteErrorBoundary key={location}>
    <Suspense fallback={<PageFallback />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/splash" component={Splash} />
        <Route path="/home">
          <Redirect to="/" />
        </Route>
        <Route path="/about" component={About} />
        <Route path="/works" component={Works} />
        <Route path="/work" component={Work} />
        <Route path="/speaking" component={Speaking} />
        <Route path="/contact" component={Contact} />
        <Route path="/now" component={Now} />
        <Route path="/press-kit">
          <Redirect to="/press" />
        </Route>
        <Route path="/presskit">
          <Redirect to="/press" />
        </Route>
        <Route path="/press" component={Press} />
        <Route path="/media" component={MediaGallery} />
        <Route path="/sports" component={Sports} />
        <Route path="/sports/recruiting" component={Recruiting} />
        <Route path="/basketball">
          <Redirect to="/sports" />
        </Route>
        <Route path="/portfolio" component={Portfolio} />
        <Route path="/books" component={Books} />
        <Route path="/books/universe" component={BookUniverse} />
        <Route path="/books/:id" component={BookDetail} />
        <Route path="/author" component={Author} />
        <Route path="/legacy" component={LegacyTimeline} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={BlogPost} />
        <Route path="/reading-list" component={ReadingList} />
        <Route path="/podcast" component={Podcast} />
        <Route path="/start-here" component={StartHere} />
        <Route path="/poetry" component={SeoLibraryPage} />
        <Route path="/poetry/:topic" component={SeoLibraryPage} />
        <Route path="/quotes" component={SeoLibraryPage} />
        <Route path="/quotes/:topic" component={SeoLibraryPage} />
        <Route path="/kimyaps">
          <Redirect to="/podcast" />
        </Route>
        <Route component={NotFound} />
      </Switch>
    </Suspense>
    </RouteErrorBoundary>
  );
}

const MuisiMode = lazy(() => import("@/muisi/MuisiMode"));

function App() {
  const [muisiActive, setMuisiActive] = useState(false);
  function toggleMuisi() {
    setMuisiActive(value => !value);
    // "instant", not "auto": the host sets html{scroll-behavior:smooth}, and a smooth scroll is cut off by the content swap.
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          {muisiActive ? (
            <Suspense fallback={<PageFallback />}>
              <MuisiMode onExit={() => setMuisiActive(false)} />
            </Suspense>
          ) : (<>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-amber-400 focus:text-black focus:text-sm focus:font-semibold focus:uppercase focus:tracking-widest"
          >
            Skip to content
          </a>
          <DeferredChrome />
          <DocumentTitleSync />
          <div className="grain"></div>
          <Toaster />
          <Router />
          </>)}
          {/* pb-24 lets the switch scroll clear of the fixed bottom-corner controls (Score, 3D, back-to-top) on phones. */}
          <div className={`pb-24 ${muisiActive ? "bg-[#0D0D0D] text-[#FDFBF7]" : "bg-black text-white"}`}>
            <SecretModeSwitch active={muisiActive} onToggle={toggleMuisi} />
          </div>
        </WouterRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
