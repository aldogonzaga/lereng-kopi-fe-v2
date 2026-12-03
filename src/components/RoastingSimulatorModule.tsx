import { useEffect, useRef, useState } from "react";
import { Flame } from "lucide-react";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  COFFEE_ORIGINS,
  calculateRoastProfile,
  type CoffeeOrigin,
  type RoastProfile,
} from "@/data/coffee-data";
import { EDITORIAL_PHOTOS } from "@/data/coffee-media";
import { playFirstCrackSound } from "@/lib/coffee-audio";

interface RoastingSimulatorModuleProps {
  selectedOrigin: CoffeeOrigin;
  onSelectOrigin: (origin: CoffeeOrigin) => void;
  soundEnabled: boolean;
  onRoastLevelChange?: (level: RoastProfile["level"]) => void;
}

export function RoastingSimulatorModule({
  selectedOrigin,
  onSelectOrigin,
  soundEnabled,
  onRoastLevelChange,
}: RoastingSimulatorModuleProps) {
  const [tempC, setTempC] = useState(201);
  const [minutes, setMinutes] = useState(10);
  const [hydrated, setHydrated] = useState(false);
  const prevCrackRef = useRef(false);

  const profile = calculateRoastProfile(tempC, minutes, selectedOrigin.id);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    onRoastLevelChange?.(profile.level);
  }, [profile.level, onRoastLevelChange]);

  useEffect(() => {
    if (profile.isFirstCrack && !prevCrackRef.current && soundEnabled && hydrated) {
      playFirstCrackSound();
    }
    prevCrackRef.current = profile.isFirstCrack;
  }, [profile.isFirstCrack, soundEnabled, hydrated]);

  const applyPreset = (targetTemp: number, targetMin: number) => {
    setTempC(targetTemp);
    setMinutes(targetMin);
  };

  return (
    <section id="roasting" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest text-primary uppercase">
              03 · Simulator Roasting
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Kendali Suhu &amp; Tingkat Sangrai
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Geser suhu dan durasi sangrai untuk melihat perubahan warna biji, momen{" "}
              <em>first crack</em>, serta pergeseran profil rasa secara langsung.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" aria-label="Pilih origin untuk simulasi radar">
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

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Editorial Roastery Visual Banner */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-12">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-espresso sm:aspect-[21/9]">
              <img
                src={EDITORIAL_PHOTOS.roastingDrum.url}
                alt={EDITORIAL_PHOTOS.roastingDrum.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="photo-scrim-bottom absolute inset-0" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-espresso-foreground">
                <p className="font-mono text-[10px] tracking-wider text-honey uppercase">
                  {EDITORIAL_PHOTOS.roastingDrum.tag}
                </p>
                <p className="mt-0.5 text-xs text-espresso-foreground/90">
                  {EDITORIAL_PHOTOS.roastingDrum.caption}
                </p>
              </div>
            </div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-espresso sm:aspect-[21/9]">
              <img
                src={EDITORIAL_PHOTOS.roastedMacro.url}
                alt={EDITORIAL_PHOTOS.roastedMacro.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="photo-scrim-bottom absolute inset-0" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-espresso-foreground">
                <p className="font-mono text-[10px] tracking-wider text-honey uppercase">
                  Profil Biji · {profile.level}
                </p>
                <p className="mt-0.5 text-xs text-espresso-foreground/90">
                  Pengembangan aroma, manis karamel, dan minyak alami biji {selectedOrigin.name}
                </p>
              </div>
            </div>
          </div>

          {/* Controls & Visual Bean */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-7 lg:col-span-6">
            <div className="flex flex-wrap gap-2">
              <Button type="button" size="sm" variant={profile.level === "Light Roast" ? "default" : "outline"} onClick={() => applyPreset(192, 8)}>
                Light Roast
              </Button>
              <Button type="button" size="sm" variant={profile.level === "Medium Roast" ? "default" : "outline"} onClick={() => applyPreset(204, 11)}>
                Medium Roast
              </Button>
              <Button type="button" size="sm" variant={profile.level === "Dark Roast" ? "default" : "outline"} onClick={() => applyPreset(224, 14)}>
                Dark Roast
              </Button>
            </div>

            {/* Dynamic roasted bean illustration */}
            <div className="mt-6 flex flex-col items-center justify-center rounded-xl bg-surface-warm px-4 py-8">
              <div className="flex items-center gap-5">
                {[0, 1, 2].map((idx) => (
                  <svg
                    key={idx}
                    viewBox="0 0 90 120"
                    aria-hidden="true"
                    className={`h-24 w-20 transition-transform duration-300 ${
                      idx === 1 ? "scale-110" : "scale-95 opacity-90"
                    } ${profile.isFirstCrack ? "animate-crack-pulse" : ""}`}
                  >
                    <ellipse
                      cx="45"
                      cy="60"
                      rx="36"
                      ry="50"
                      fill={profile.beanColor}
                      className="transition-colors duration-300"
                    />
                    <path
                      d="M46,14 C35,38 56,82 44,106"
                      fill="none"
                      stroke={profile.seamColor}
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    {profile.oilSheen > 0 && (
                      <ellipse
                        cx="32"
                        cy="40"
                        rx="9"
                        ry="16"
                        fill="var(--card)"
                        fillOpacity={Math.min(0.32, profile.oilSheen * 0.45)}
                        transform="rotate(-18 32 40)"
                      />
                    )}
                  </svg>
                ))}
              </div>

              <div className="mt-5 text-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-card px-3.5 py-1 text-xs font-semibold text-foreground shadow-xs">
                  <Flame className="h-3.5 w-3.5 text-primary" />
                  <span>{profile.level}</span>
                  {profile.isFirstCrack && (
                    <span className="rounded-full bg-cherry px-2 py-0.5 font-mono text-[11px] text-cherry-foreground">
                      FIRST CRACK!
                    </span>
                  )}
                  {profile.isSecondCrack && (
                    <span className="rounded-full bg-espresso px-2 py-0.5 font-mono text-[11px] text-espresso-foreground">
                      SECOND CRACK
                    </span>
                  )}
                </div>
                <p className="mt-2.5 max-w-md text-xs leading-relaxed text-muted-foreground">
                  {profile.stageNote}
                </p>
              </div>
            </div>

            {/* Sliders */}
            <div className="mt-6 space-y-5">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <label htmlFor="roast-temp" className="font-medium text-foreground">
                    Suhu Drum Sangrai
                  </label>
                  <span className="font-mono font-semibold text-primary">{tempC}°C</span>
                </div>
                <Slider
                  id="roast-temp"
                  min={175}
                  max={230}
                  step={1}
                  value={[tempC]}
                  onValueChange={(val) => {
                    const next = val[0];
                    if (next !== undefined) setTempC(next);
                  }}
                  aria-label="Suhu sangrai dalam Celcius"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-muted-foreground">
                  <span>175°C</span>
                  <span>First Crack ~200°C</span>
                  <span>230°C</span>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <label htmlFor="roast-time" className="font-medium text-foreground">
                    Durasi Sangrai
                  </label>
                  <span className="font-mono font-semibold text-primary">{minutes} menit</span>
                </div>
                <Slider
                  id="roast-time"
                  min={6}
                  max={15}
                  step={1}
                  value={[minutes]}
                  onValueChange={(val) => {
                    const next = val[0];
                    if (next !== undefined) setMinutes(next);
                  }}
                  aria-label="Durasi sangrai dalam menit"
                />
              </div>
            </div>
          </div>

          {/* Live Radar Flavor Chart */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-7 lg:col-span-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground">
                Radar Profil Rasa 5 Sumbu · {selectedOrigin.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Ganti origin atau geser suhu sangrai untuk melihat pergeseran Acidity, Sweetness,
                Body, Bitterness, dan Aroma secara mulus.
              </p>
            </div>

            <div className="my-4 h-72 w-full">
              {hydrated ? (
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={profile.radar} outerRadius="70%">
                    <PolarGrid stroke="var(--border)" />
                    <PolarAngleAxis
                      dataKey="metric"
                      tick={{ fill: "var(--foreground)", fontSize: 13, fontWeight: 500 }}
                    />
                    <Radar
                      name="Profil Rasa"
                      dataKey="value"
                      stroke="var(--cherry)"
                      fill="var(--cherry)"
                      fillOpacity={0.28}
                      strokeWidth={2.5}
                      isAnimationActive={true}
                      animationDuration={450}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                  Memuat grafik radar...
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5 border-t border-border pt-4 sm:grid-cols-5">
              {profile.radar.map((item) => (
                <div key={item.metric} className="rounded-lg bg-surface-warm px-2.5 py-2.5 text-center">
                  <p className="text-xs text-muted-foreground">{item.metric}</p>
                  <p className="mt-0.5 font-mono text-lg font-semibold text-foreground">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}