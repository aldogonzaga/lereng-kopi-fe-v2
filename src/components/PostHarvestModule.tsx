import { useState } from "react";
import { Droplets, Sun, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { POST_HARVEST_METHODS, type PostHarvestId } from "@/data/coffee-data";
import { EDITORIAL_PHOTOS, PROCESS_PHOTOS } from "@/data/coffee-media";
import { playBeanRustleSound } from "@/lib/coffee-audio";

const STAGE_COLORS = ["bg-cherry", "bg-honey", "bg-primary", "bg-leaf"] as const;

interface PostHarvestModuleProps {
  selectedProcess: PostHarvestId;
  onSelectProcess: (id: PostHarvestId) => void;
  soundEnabled: boolean;
}

export function PostHarvestModule({
  selectedProcess,
  onSelectProcess,
  soundEnabled,
}: PostHarvestModuleProps) {
  const [activeStage, setActiveStage] = useState(0);

  const method =
    POST_HARVEST_METHODS.find((item) => item.id === selectedProcess) ?? POST_HARVEST_METHODS[0]!;
  const currentStage = method.stages[activeStage] ?? method.stages[0]!;
  const stagePhoto =
    activeStage === 0 ? EDITORIAL_PHOTOS.harvestCherries : PROCESS_PHOTOS[method.id];

  const handleMethodChange = (nextId: PostHarvestId) => {
    onSelectProcess(nextId);
    setActiveStage(0);
    if (soundEnabled) playBeanRustleSound();
  };

  const handleStageSelect = (idx: number) => {
    setActiveStage(idx);
    if (soundEnabled) playBeanRustleSound();
  };

  return (
    <section id="pascapanen" className="scroll-mt-20 bg-surface-warm py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest text-primary uppercase">
              02 · Proses Pascapanen
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Dari Ceri Merah ke Biji Hijau
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Bandingkan bagaimana perlakuan setelah panen mengubah kadar air, durasi penjemuran,
              dan karakter rasa biji kopi sebelum masuk mesin sangrai.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Metode pascapanen">
            {POST_HARVEST_METHODS.map((item) => (
              <Button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === method.id}
                variant={item.id === method.id ? "default" : "outline"}
                onClick={() => handleMethodChange(item.id)}
              >
                {item.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Interactive horizontal flow diagram */}
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {method.stages.map((stage, idx) => {
            const isActive = idx === activeStage;
            const dotColor = STAGE_COLORS[idx] ?? "bg-primary";
            return (
              <button
                key={stage.title}
                type="button"
                onClick={() => handleStageSelect(idx)}
                className={`rounded-xl border p-5 text-left transition-colors ${
                  isActive
                    ? "border-primary bg-card shadow-sm"
                    : "border-border bg-background/70 hover:bg-card"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground">Tahap 0{idx + 1}</span>
                  <span className={`h-3 w-3 rounded-full ${dotColor}`} />
                </div>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{stage.title}</h3>
                <p className="mt-1 font-mono text-xs text-primary">
                  {stage.duration} · Air {stage.moisture}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected stage detail & method comparison summary */}
        <div className="mt-6 grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-espresso lg:col-span-5 lg:aspect-auto">
            <img
              src={stagePhoto.url}
              alt={stagePhoto.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-all duration-500"
            />
            <div className="photo-scrim-bottom absolute inset-0" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-espresso-foreground">
              <p className="font-mono text-[10px] tracking-wider text-honey uppercase">
                {stagePhoto.tag}
              </p>
              <p className="mt-0.5 text-xs text-espresso-foreground/90">{stagePhoto.caption}</p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
            <div>
            <p className="font-mono text-xs text-primary uppercase">
              {method.name} — Tahap 0{activeStage + 1} dari {method.stages.length}
            </p>
            <h3 className="mt-1 text-2xl font-semibold text-foreground">{currentStage.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {currentStage.detail}
            </p>
            <p className="mt-4 text-sm text-foreground">
              <span className="font-semibold">Dampak rasa akhir:</span> {method.flavorProfile}
            </p>
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-border pt-5">
            <div>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <Droplets className="h-3.5 w-3.5 text-primary" /> Air
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-foreground">
                {method.waterUsage}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <Sun className="h-3.5 w-3.5 text-honey" /> Jemur
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-foreground">
                {method.dryingDays}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <Timer className="h-3.5 w-3.5 text-leaf" /> Kadar Air
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-foreground">
                {currentStage.moisture}
              </p>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}