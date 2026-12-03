import { ArrowRight, Mountain, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COFFEE_ORIGINS, type CoffeeOrigin } from "@/data/coffee-data";
import { ORIGIN_PHOTOS } from "@/data/coffee-media";

interface OriginMapModuleProps {
  selectedOrigin: CoffeeOrigin;
  onSelectOrigin: (origin: CoffeeOrigin) => void;
  onSendToBrew: (origin: CoffeeOrigin) => void;
}

export function OriginMapModule({
  selectedOrigin,
  onSelectOrigin,
  onSendToBrew,
}: OriginMapModuleProps) {
  const activePhoto = ORIGIN_PHOTOS[selectedOrigin.id];

  return (
    <section id="peta-origin" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-widest text-primary uppercase">01 · Peta Origin</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Lima Lereng Kopi Jawa Tengah
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Klik titik wilayah di peta untuk membandingkan ketinggian lahan, varietas, dan karakter
            rasa dari barat hingga timur Jawa Tengah.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-border bg-surface-warm p-4 sm:p-6 lg:col-span-7">
            <svg
              viewBox="0 0 840 400"
              role="img"
              aria-label="Peta interaktif wilayah penghasil kopi Jawa Tengah"
              className="h-auto w-full"
            >
              <defs>
                <linearGradient id="jatengLand" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--secondary)" />
                  <stop offset="100%" stopColor="var(--accent)" />
                </linearGradient>
              </defs>

              {/* Stylized Central Java landmass silhouette */}
              <path
                d="M65,170 L145,142 L245,140 L345,134 L455,130 L555,105 L615,72 L658,108 L735,142 L785,172 L772,228 L724,274 L692,312 L615,325 L540,295 L465,305 L380,318 L280,308 L185,300 L115,274 L72,232 Z"
                fill="url(#jatengLand)"
                stroke="var(--border)"
                strokeWidth="2.5"
                className="pointer-events-none"
              />

              {/* Highland topographic contour lines */}
              <path
                d="M285,220 C330,175 415,170 480,192 C540,210 620,225 695,255"
                fill="none"
                stroke="var(--muted-foreground)"
                strokeOpacity="0.28"
                strokeDasharray="6 6"
                strokeWidth="1.5"
              />
              <path
                d="M320,255 C385,235 450,240 530,255"
                fill="none"
                stroke="var(--muted-foreground)"
                strokeOpacity="0.22"
                strokeWidth="1.5"
              />

              <text x="120" y="96" className="fill-muted-foreground font-mono text-[11px] uppercase">
                Laut Jawa
              </text>
              <text x="275" y="365" className="fill-muted-foreground font-mono text-[11px] uppercase">
                Samudra Hindia
              </text>

              {COFFEE_ORIGINS.map((origin) => {
                const isSelected = origin.id === selectedOrigin.id;
                return (
                  <g
                    key={origin.id}
                    transform={`translate(${origin.mapX}, ${origin.mapY})`}
                    className="cursor-pointer"
                    onClick={() => onSelectOrigin(origin)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Pilih wilayah ${origin.name}`}
                    aria-pressed={isSelected}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectOrigin(origin);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle
                        r="16"
                        fill="var(--cherry)"
                        fillOpacity="0.25"
                        className="animate-map-ping"
                      />
                    )}
                    <circle r="26" fill="transparent" />
                    <circle
                      r={isSelected ? 11 : 8}
                      fill={isSelected ? "var(--cherry)" : "var(--espresso)"}
                      stroke="var(--card)"
                      strokeWidth="3"
                    />
                    <text
                      y={origin.id === "muria" ? -18 : 26}
                      textAnchor="middle"
                      className="fill-foreground text-[13px] font-semibold"
                    >
                      {origin.name}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-4 flex flex-wrap gap-2">
              {COFFEE_ORIGINS.map((origin) => (
                <Button
                  key={origin.id}
                  type="button"
                  size="sm"
                  variant={origin.id === selectedOrigin.id ? "default" : "outline"}
                  onClick={() => onSelectOrigin(origin)}
                >
                  {origin.name}
                </Button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-card lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-espresso">
              <img
                src={activePhoto.url}
                alt={activePhoto.alt}
                className="h-full w-full object-cover transition-all duration-500"
              />
              <div className="photo-scrim-bottom absolute inset-0" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-espresso-foreground">
                <p className="font-mono text-[11px] text-honey uppercase">{selectedOrigin.region}</p>
                <h3 className="mt-0.5 text-2xl font-semibold">{selectedOrigin.name}</h3>
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-xs text-muted-foreground">{activePhoto.caption}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {selectedOrigin.summary}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-border py-4">
                <div>
                  <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Mountain className="h-3.5 w-3.5 text-primary" /> Ketinggian
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-medium text-foreground">
                    {selectedOrigin.altitude}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Sprout className="h-3.5 w-3.5 text-leaf" /> Varietas Utama
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">
                    {selectedOrigin.varieties}
                  </dd>
                </div>
              </dl>

              <div className="mt-5">
                <p className="text-xs font-medium text-muted-foreground uppercase">Profil Rasa Dominan</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedOrigin.notes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              <Button
                type="button"
                className="mt-6 w-full"
                onClick={() => onSendToBrew(selectedOrigin)}
              >
                Seduh {selectedOrigin.name} di Asisten Seduh
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Interactive 5-region plantation photo strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {COFFEE_ORIGINS.map((origin) => {
            const photo = ORIGIN_PHOTOS[origin.id];
            const isSelected = origin.id === selectedOrigin.id;
            return (
              <button
                key={origin.id}
                type="button"
                onClick={() => onSelectOrigin(origin)}
                aria-pressed={isSelected}
                className={`group relative aspect-[4/3] overflow-hidden rounded-xl border text-left transition-all ${
                  isSelected
                    ? "border-primary ring-2 ring-primary/35"
                    : "border-border opacity-85 hover:opacity-100"
                }`}
              >
                <img
                  src={photo.url}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="photo-scrim-bottom absolute inset-0" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-2.5 text-espresso-foreground">
                  <p className="font-mono text-[10px] text-honey">{origin.altitude}</p>
                  <p className="text-xs font-semibold leading-tight">{origin.name}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}