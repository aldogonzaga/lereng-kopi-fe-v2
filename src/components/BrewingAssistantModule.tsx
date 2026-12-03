import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Thermometer, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import {
  BREW_METHODS,
  COFFEE_ORIGINS,
  calculateWaterMl,
  type BrewMethodId,
  type CoffeeOrigin,
} from "@/data/coffee-data";
import { EDITORIAL_PHOTOS } from "@/data/coffee-media";
import { playWaterPourSound } from "@/lib/coffee-audio";

interface BrewingAssistantModuleProps {
  selectedOrigin: CoffeeOrigin;
  onSelectOrigin: (origin: CoffeeOrigin) => void;
  selectedBrewId: BrewMethodId;
  onSelectBrewId: (id: BrewMethodId) => void;
  soundEnabled: boolean;
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function BrewingAssistantModule({
  selectedOrigin,
  onSelectOrigin,
  selectedBrewId,
  onSelectBrewId,
  soundEnabled,
}: BrewingAssistantModuleProps) {
  const method = BREW_METHODS.find((m) => m.id === selectedBrewId) ?? BREW_METHODS[0]!;
  const modernMethods = BREW_METHODS.filter((m) => m.tradition === "modern");
  const traditionalMethods = BREW_METHODS.filter((m) => m.tradition === "tradisional");
  const [doseInput, setDoseInput] = useState("15");
  const [ratio, setRatio] = useState(method.defaultRatio);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    setRatio(method.defaultRatio);
    setElapsedSec(0);
    setIsRunning(false);
  }, [method.id, method.defaultRatio]);

  const totalDuration = method.steps.reduce((acc, s) => acc + s.durationSec, 0);

  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= totalDuration) {
          setIsRunning(false);
          return totalDuration;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning, totalDuration]);

  const parsedDose = Number(doseInput);
  const doseError =
    doseInput.trim() === "" || !Number.isFinite(parsedDose)
      ? "Masukkan takaran kopi dalam gram."
      : parsedDose < 5 || parsedDose > 100
        ? "Gunakan takaran antara 5 hingga 100 gram."
        : null;

  const validDose = doseError ? 0 : parsedDose;
  const totalWaterMl = calculateWaterMl(validDose, ratio);

  let cumulative = 0;
  let activeStepIndex = method.steps.length - 1;
  for (let i = 0; i < method.steps.length; i += 1) {
    cumulative += method.steps[i]!.durationSec;
    if (elapsedSec < cumulative) {
      activeStepIndex = i;
      break;
    }
  }
  const isFinished = elapsedSec >= totalDuration;
  const progressPct = totalDuration > 0 ? Math.min(100, (elapsedSec / totalDuration) * 100) : 0;
  const brewPhoto =
    method.tradition === "modern"
      ? EDITORIAL_PHOTOS.brewModern
      : EDITORIAL_PHOTOS.brewTraditional;

  return (
    <section id="asisten-seduh" className="scroll-mt-20 bg-surface-warm py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-widest text-primary uppercase">
            04 · Asisten Seduh
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Kalkulator Rasio &amp; Timer Seduh Bertahap
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Pilih origin Jawa Tengah dan alat seduhmu. Takaran air, suhu, gilingan, dan panduan
            tuangan menyesuaikan otomatis.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Configuration & Calculator */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-7 lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase">1. Pilih Biji Origin</p>
              <div className="mt-2 flex flex-wrap gap-2">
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

            <div className="mt-6">
              <p className="text-xs font-medium text-muted-foreground uppercase">
                2. Komparasi Metode: Modern vs. Tradisional Jawa
              </p>
              <div className="mt-2.5 space-y-3">
                <div>
                  <p className="font-mono text-[11px] text-primary uppercase">Seduh Modern</p>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {modernMethods.map((item) => (
                      <Button
                        key={item.id}
                        type="button"
                        size="sm"
                        variant={item.id === method.id ? "default" : "outline"}
                        className="justify-start px-2.5"
                        onClick={() => onSelectBrewId(item.id)}
                      >
                        {item.name}
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-leaf uppercase">Tradisional Jawa</p>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {traditionalMethods.map((item) => (
                      <Button
                        key={item.id}
                        type="button"
                        size="sm"
                        variant={item.id === method.id ? "default" : "outline"}
                        className="justify-start px-3"
                        onClick={() => onSelectBrewId(item.id)}
                      >
                        {item.name}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-3 rounded-lg bg-surface-warm px-3 py-2 text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {method.tradition === "modern" ? "Karakter Modern:" : "Karakter Tradisional:"}
                </span>{" "}
                {method.character}
              </p>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="coffee-dose" className="text-sm font-medium text-foreground">
                  Gram Kopi (g)
                </label>
                <Input
                  id="coffee-dose"
                  type="number"
                  min={5}
                  max={100}
                  step={1}
                  value={doseInput}
                  onChange={(e) => setDoseInput(e.target.value)}
                  className="mt-1.5 font-mono"
                />
                {doseError && <p className="mt-1 text-xs text-destructive">{doseError}</p>}
              </div>

              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">Rasio Seduh</span>
                  <span className="font-mono font-semibold text-primary">1 : {ratio}</span>
                </div>
                <Slider
                  className="mt-4"
                  min={method.minRatio}
                  max={method.maxRatio}
                  step={1}
                  value={[ratio]}
                  onValueChange={(v) => {
                    const next = v[0];
                    if (next !== undefined) setRatio(next);
                  }}
                  aria-label="Rasio kopi banding air"
                />
              </div>
            </div>

            {/* Auto calculated outputs */}
            <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl bg-surface-warm p-4">
              <div>
                <p className="text-xs text-muted-foreground">Total Air</p>
                <p className="mt-1 font-mono text-xl font-semibold text-primary">
                  {totalWaterMl} ml
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Thermometer className="h-3.5 w-3.5 text-primary" /> Suhu Air
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-foreground">
                  {method.waterTempC}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Waves className="h-3.5 w-3.5 text-leaf" /> Gilingan
                </p>
                <p className="mt-1 text-xs font-medium text-foreground">{method.grindSize}</p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Step-by-Step Timer */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card lg:col-span-6">
            <div className="relative aspect-[16/8] w-full overflow-hidden bg-espresso">
              <img
                src={brewPhoto.url}
                alt={brewPhoto.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-all duration-500"
              />
              <div className="photo-scrim-bottom absolute inset-0" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-espresso-foreground">
                <p className="font-mono text-[10px] tracking-wider text-honey uppercase">
                  {brewPhoto.tag} · {method.name}
                </p>
                <p className="mt-0.5 text-xs text-espresso-foreground/90">{brewPhoto.caption}</p>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs text-primary uppercase">
                    {selectedOrigin.name} · {method.name}
                  </p>
                  <p className="mt-1 font-mono text-4xl font-semibold tracking-tight text-foreground">
                    {formatClock(elapsedSec)}
                    <span className="ml-2 text-base font-normal text-muted-foreground">
                      / {formatClock(totalDuration)}
                    </span>
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button
                    type="button"
                    onClick={() => {
                      if (isFinished) setElapsedSec(0);
                      setIsRunning((prev) => {
                        const next = !prev;
                        if (next && soundEnabled) playWaterPourSound();
                        return next;
                      });
                    }}
                    disabled={Boolean(doseError)}
                  >
                    {isRunning ? (
                      <>
                        <Pause className="mr-2 h-4 w-4" /> Jeda
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-4 w-4" /> {isFinished ? "Ulangi" : "Mulai"}
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Reset timer seduh"
                    onClick={() => {
                      setIsRunning(false);
                      setElapsedSec(0);
                    }}
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <Progress value={progressPct} className="mt-4 h-2" />

              <ol className="mt-6 space-y-3">
                {method.steps.map((step, idx) => {
                  const isActive = !isFinished && idx === activeStepIndex;
                  const targetWater = Math.round(totalWaterMl * step.waterRatio);
                  return (
                    <li
                      key={step.label}
                      className={`rounded-xl border p-4 transition-colors ${
                        isActive
                          ? "border-primary bg-surface-warm"
                          : "border-border bg-background/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-foreground">
                          {idx + 1}. {step.label}
                        </span>
                        <span className="font-mono text-xs font-medium text-primary">
                          {step.durationSec} dtk · hingga {targetWater} ml
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{step.tip}</p>
                    </li>
                  );
                })}
              </ol>
            </div>

            {isFinished && (
              <p className="mt-4 rounded-lg bg-leaf/15 px-4 py-2.5 text-sm font-medium text-foreground">
                Seduhan selesai! Nikmati karakter {selectedOrigin.notes.join(", ")} dari{" "}
                {selectedOrigin.name}.
              </p>
            )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}