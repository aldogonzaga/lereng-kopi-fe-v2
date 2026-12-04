import { useState } from "react";
import { ArrowUp, BookOpen, Check, Copy, MapPin, Share2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  BREW_METHODS,
  COFFEE_ORIGINS,
  POST_HARVEST_METHODS,
  type BrewMethodId,
  type CoffeeOrigin,
  type PostHarvestId,
} from "@/data/coffee-data";

interface ClosingCtaModuleProps {
  selectedOrigin: CoffeeOrigin;
  selectedProcess: PostHarvestId;
  selectedBrewId: BrewMethodId;
  onSelectOrigin: (origin: CoffeeOrigin) => void;
  onSendToBrew: (origin: CoffeeOrigin, brewId?: BrewMethodId) => void;
}

const RESEARCH_REFERENCES = [
  {
    title: "SNI 01-2907-2008 · Biji Kopi",
    source: "Badan Standardisasi Nasional (BSN)",
    summary:
      "Acuan klasifikasi mutu fisik biji kopi berdasarkan sistem nilai cacat (biji hitam, berlubang serangga, kadar air maks. 12,5%) yang disimulasikan di modul Sortasi Biji.",
  },
  {
    title: "Panduan Pascapanen & Fermentasi Kopi Indonesia",
    source: "Pusat Penelitian Kopi dan Kakao Indonesia (Puslitkoka)",
    summary:
      "Dasar teknis metode Full Wash, Honey, dan Natural beserta pengendalian kadar air penjemuran dari 65% hingga 11–12%.",
  },
  {
    title: "Coffee Brewing & Sensory Cupping Protocols",
    source: "Specialty Coffee Association (SCA)",
    summary:
      "Rujukan rasio seduh (1:14–1:16), suhu ekstraksi 90–94°C, dan evaluasi 5 atribut rasa (Acidity, Sweetness, Body, Bitterness, Aroma).",
  },
  {
    title: "Kajian Agroforestri Tumpang Sari Kopi–Tembakau & Peaberry",
    source: "Riset Agronomi Lereng Sindoro–Sumbing, Jawa Tengah",
    summary:
      "Menjelaskan transfer senyawa volatil aroma tembakau pada kebun tumpang sari Temanggung serta fenomena biji tunggal kopi lanang (~5–7% panen).",
  },
] as const;

export function ClosingCtaModule({
  selectedOrigin,
  selectedProcess,
  selectedBrewId,
  onSelectOrigin,
  onSendToBrew,
}: ClosingCtaModuleProps) {
  const [activeTab, setActiveTab] = useState<"direktori" | "pustaka">("direktori");
  const [copied, setCopied] = useState(false);

  const brewMethod = BREW_METHODS.find((m) => m.id === selectedBrewId) ?? BREW_METHODS[0]!;
  const processMethod =
    POST_HARVEST_METHODS.find((p) => p.id === selectedProcess) ?? POST_HARVEST_METHODS[0]!;

  const shareSummary = [
    `Racikan Kopi Jateng Pilihanku di Lereng Kopi:`,
    `• Origin: ${selectedOrigin.name} (${selectedOrigin.region}, ${selectedOrigin.altitude})`,
    `• Pascapanen: ${processMethod.name}`,
    `• Metode Seduh: ${brewMethod.name} (rasio 1:${brewMethod.defaultRatio}, ${brewMethod.waterTempC})`,
    `• Karakter Rasa: ${selectedOrigin.notes.join(", ")}`,
  ].join("\n");

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(shareSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard access is unavailable.
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `Racikan ${selectedOrigin.name} — Lereng Kopi`,
          text: shareSummary,
          url: window.location.href,
        });
        return;
      } catch {
        // User cancelled or Web Share unavailable; fall back to clipboard copy.
      }
    }
    await copySummary();
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareSummary)}`;

  return (
    <section id="langkah-lanjutan" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Shareable Brew Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-xs tracking-widest text-primary uppercase">
                Langkah Lanjutan · Bagikan Racikan
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                Simpan &amp; Bagikan Profil Kopimu
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Sudah mencoba simulator dan Coffee Matcher? Bagikan kombinasi origin dan resep seduh
                pilihanmu atau eksplorasi sentra petani lokal Jawa Tengah.
              </p>

              <div className="mt-6 rounded-xl border border-border bg-surface-warm p-4">
                <p className="font-mono text-[11px] tracking-wider text-primary uppercase">
                  Racikan Aktif Saat Ini
                </p>
                <p className="mt-1.5 text-lg font-semibold text-foreground">
                  {selectedOrigin.name} · {brewMethod.name}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {selectedOrigin.region} ({selectedOrigin.altitude}) · Proses {processMethod.name}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {selectedOrigin.notes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full bg-card px-2.5 py-0.5 text-xs font-medium text-foreground"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <Button type="button" onClick={handleShare}>
                <Share2 className="mr-2 h-4 w-4" />
                Bagikan Racikan
              </Button>
              <Button type="button" variant="outline" onClick={copySummary}>
                {copied ? (
                  <>
                    <Check className="mr-2 h-4 w-4 text-leaf" />
                    Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="mr-2 h-4 w-4" />
                    Salin Resep
                  </>
                )}
              </Button>
              <Button asChild variant="outline">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Kirim via WhatsApp
                </a>
              </Button>
              <Button asChild variant="ghost" size="sm">
                <a href="#peta-origin">
                  <ArrowUp className="mr-1.5 h-3.5 w-3.5" />
                  Kembali ke Atas
                </a>
              </Button>
            </div>
          </div>

          {/* Right: Farmer Directory & Research References */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex gap-2" role="tablist" aria-label="Direktori dan daftar pustaka">
                <Button
                  type="button"
                  size="sm"
                  role="tab"
                  aria-selected={activeTab === "direktori"}
                  variant={activeTab === "direktori" ? "default" : "outline"}
                  onClick={() => setActiveTab("direktori")}
                >
                  <Users className="mr-1.5 h-3.5 w-3.5" />
                  Direktori Sentra Petani
                </Button>
                <Button
                  type="button"
                  size="sm"
                  role="tab"
                  aria-selected={activeTab === "pustaka"}
                  variant={activeTab === "pustaka" ? "default" : "outline"}
                  onClick={() => setActiveTab("pustaka")}
                >
                  <BookOpen className="mr-1.5 h-3.5 w-3.5" />
                  Daftar Pustaka Riset
                </Button>
              </div>
            </div>

            {activeTab === "direktori" ? (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {COFFEE_ORIGINS.map((origin) => {
                  const isActive = origin.id === selectedOrigin.id;
                  return (
                    <div
                      key={origin.id}
                      className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                        isActive
                          ? "border-primary bg-surface-warm"
                          : "border-border bg-background/50"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-base font-semibold text-foreground">{origin.name}</h3>
                          <span className="font-mono text-[11px] text-primary">
                            {origin.harvestSeason}
                          </span>
                        </div>
                        <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3 shrink-0 text-primary" />
                          <span>{origin.farmerGroup}</span>
                        </p>
                        <p className="mt-1.5 text-xs text-muted-foreground">
                          {origin.varieties} · {origin.altitude}
                        </p>
                      </div>

                      <div className="mt-3 flex gap-2">
                        <Button
                          type="button"
                          size="sm"
                          variant={isActive ? "default" : "outline"}
                          onClick={() => {
                            onSelectOrigin(origin);
                            onSendToBrew(origin);
                          }}
                        >
                          Seduh Origin Ini
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {RESEARCH_REFERENCES.map((ref) => (
                  <article
                    key={ref.title}
                    className="rounded-xl border border-border bg-background/50 p-4"
                  >
                    <p className="font-mono text-[11px] text-primary uppercase">{ref.source}</p>
                    <h3 className="mt-1 text-base font-semibold text-foreground">{ref.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {ref.summary}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
