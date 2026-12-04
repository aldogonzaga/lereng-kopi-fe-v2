import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Coffee, Menu, Moon, Sun, X } from "lucide-react";
import { BrewingAssistantModule } from "@/components/BrewingAssistantModule";
import { ClosingCtaModule } from "@/components/ClosingCtaModule";
import { CoffeeMatcherModule } from "@/components/CoffeeMatcherModule";
import { DefectSorterGame } from "@/components/DefectSorterGame";
import { LocalHeritageModule } from "@/components/LocalHeritageModule";
import { OriginMapModule } from "@/components/OriginMapModule";
import { PostHarvestModule } from "@/components/PostHarvestModule";
import { RoastingSimulatorModule } from "@/components/RoastingSimulatorModule";
import { SeedToCupTracker, type StoryStageId } from "@/components/SeedToCupTracker";
import { Button } from "@/components/ui/button";
import {
  COFFEE_ORIGINS,
  type BrewMethodId,
  type CoffeeOrigin,
  type PostHarvestId,
} from "@/data/coffee-data";
import { HERO_PHOTO, STORY_GALLERY } from "@/data/coffee-media";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lereng Kopi — Platform Edukasi & Simulator Kopi Jawa Tengah" },
      {
        name: "description",
        content:
          "Pelajari kopi Jawa Tengah dari hulu ke hilir lewat peta origin interaktif, simulator pascapanen, sangrai, asisten seduh, kuis rasa, dan sortasi biji.",
      },
      { property: "og:title", content: "Lereng Kopi — Edukasi & Simulator Kopi Jawa Tengah" },
      {
        property: "og:description",
        content:
          "Eksplorasi peta origin, proses pascapanen, simulator roasting real-time, asisten seduh, kuis rasa, dan mini-game sortasi biji kopi Jawa Tengah.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV_ITEMS = [
  { href: "#peta-origin", label: "Peta Origin" },
  { href: "#riset-lokal", label: "Riset Lokal" },
  { href: "#pascapanen", label: "Pascapanen" },
  { href: "#roasting", label: "Roasting" },
  { href: "#asisten-seduh", label: "Seduh" },
  { href: "#kuis-rasa", label: "Kuis" },
  { href: "#sortasi-biji", label: "Sortasi" },
] as const;

const STAGE_BG_CLASS: Record<StoryStageId, string> = {
  highland: "stage-bg-highland",
  parchment: "stage-bg-parchment",
  roast: "stage-bg-roast",
  espresso: "stage-bg-espresso",
};

const THEME_STORAGE_KEY = "lereng-kopi-theme";

function Index() {
  const [selectedOrigin, setSelectedOrigin] = useState<CoffeeOrigin>(COFFEE_ORIGINS[0]!);
  const [selectedProcess, setSelectedProcess] = useState<PostHarvestId>(
    COFFEE_ORIGINS[0]!.recommendedProcess,
  );
  const [selectedBrewId, setSelectedBrewId] = useState<BrewMethodId>(
    COFFEE_ORIGINS[0]!.recommendedBrew,
  );
  const [storyStage, setStoryStage] = useState<StoryStageId>("highland");
  const [isDark, setIsDark] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollY.current;

      if (currentY <= 64) {
        setIsHeaderVisible(true);
        lastScrollY.current = currentY;
      } else if (delta > 8) {
        setIsHeaderVisible(false);
        setMobileMenuOpen(false);
        lastScrollY.current = currentY;
      } else if (delta < -8) {
        setIsHeaderVisible(true);
        lastScrollY.current = currentY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
      } catch {
        // Ignore storage errors in restricted environments.
      }
      return next;
    });
  };

  const handleSelectOrigin = (origin: CoffeeOrigin) => {
    setSelectedOrigin(origin);
    setSelectedProcess(origin.recommendedProcess);
  };

  const scrollToBrew = (origin: CoffeeOrigin, brewId?: BrewMethodId) => {
    setSelectedOrigin(origin);
    setSelectedBrewId(brewId ?? origin.recommendedBrew);
    const target = document.getElementById("asisten-seduh");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={`min-h-screen text-foreground transition-colors duration-700 ${STAGE_BG_CLASS[storyStage]}`}>
      <header
        className={`sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md transition-transform duration-300 ease-out focus-within:translate-y-0 ${
          isHeaderVisible || mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#" className="flex items-center gap-2.5 font-display text-xl font-semibold">
            <Coffee className="h-5 w-5 text-primary" />
            <span>Lereng Kopi</span>
          </a>

          <nav aria-label="Navigasi modul" className="hidden items-center gap-4 md:flex lg:gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={toggleTheme}
              aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              title={isDark ? "Mode Terang" : "Mode Gelap"}
              className="px-2.5"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-honey" />
              ) : (
                <Moon className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <a href="#asisten-seduh">Asisten Seduh</a>
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="px-2.5 md:hidden"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Navigasi modul mobile"
            className="border-t border-border/80 bg-background/95 px-5 py-3 md:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg border border-border/70 bg-card/70 px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#langkah-lanjutan"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border border-border/70 bg-card/70 px-3 py-2 text-sm font-medium text-primary transition-colors hover:border-primary"
              >
                Bagikan &amp; Riset
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section className="relative flex min-h-[78vh] items-end overflow-hidden bg-espresso py-16 md:items-center md:py-24">
          <img
            src={HERO_PHOTO.url}
            alt={HERO_PHOTO.alt}
            width={1920}
            height={1088}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="hero-scrim absolute inset-0" aria-hidden="true" />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl text-espresso-foreground">
              <p className="font-mono text-xs tracking-widest text-honey uppercase">
                Platform Edukasi &amp; Simulator Seed-to-Cup · Jawa Tengah
              </p>
              <h1 className="mt-4 text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                Dari Lereng Jawa ke Cangkirmu
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-espresso-foreground/85 sm:text-lg">
                Jelajahi lima origin kopi vulkanik Jawa Tengah, simulasikan proses pascapanen hingga
                tingkat sangrai, lalu racik seduhan idealmu secara interaktif.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="#peta-origin">
                    Mulai Jelajah Hulu–Hilir
                    <ArrowDown className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <a href="#sortasi-biji">Main Sortasi Biji</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Visual Editorial Strip: Seed to Cup Photography */}
        <section aria-label="Galeri perjalanan kopi Jawa Tengah" className="border-b border-border bg-card/85 py-8">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {STORY_GALLERY.map((item) => (
                <a
                  key={item.step}
                  href={item.href}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-espresso"
                >
                  <img
                    src={item.url}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="photo-scrim-bottom absolute inset-0" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 text-espresso-foreground">
                    <p className="font-mono text-[10px] tracking-wider text-honey uppercase">
                      {item.step}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold leading-snug">{item.tag}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <OriginMapModule
          selectedOrigin={selectedOrigin}
          onSelectOrigin={handleSelectOrigin}
          onSendToBrew={(origin) => scrollToBrew(origin)}
        />

        <LocalHeritageModule />

        <PostHarvestModule
          selectedProcess={selectedProcess}
          onSelectProcess={setSelectedProcess}
        />

        <RoastingSimulatorModule
          selectedOrigin={selectedOrigin}
          onSelectOrigin={handleSelectOrigin}
        />

        <BrewingAssistantModule
          selectedOrigin={selectedOrigin}
          onSelectOrigin={handleSelectOrigin}
          selectedBrewId={selectedBrewId}
          onSelectBrewId={setSelectedBrewId}
        />

        <CoffeeMatcherModule
          onApplyMatch={(origin, brewId) => scrollToBrew(origin, brewId)}
        />

        <DefectSorterGame />

        <ClosingCtaModule
          selectedOrigin={selectedOrigin}
          selectedProcess={selectedProcess}
          selectedBrewId={selectedBrewId}
          onSelectOrigin={handleSelectOrigin}
          onSendToBrew={scrollToBrew}
        />
      </main>

      <SeedToCupTracker onStageChange={setStoryStage} />

      <footer className="border-t border-border bg-background/80 py-10 pb-28 sm:pb-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-8">
          <p className="font-display font-medium text-foreground">
            Lereng Kopi · Edukasi &amp; Simulator Kopi Jawa Tengah
          </p>
          <p className="font-mono text-xs">
            Temanggung · Dieng · Gunung Muria · Pegunungan Kelir · Gunung Lawu
          </p>
        </div>
      </footer>
    </div>
  );
}
