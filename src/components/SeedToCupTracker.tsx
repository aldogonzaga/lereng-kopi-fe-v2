import { useEffect, useState } from "react";

export type StoryStageId = "highland" | "parchment" | "roast" | "espresso";

interface StageMeta {
  id: StoryStageId;
  percentLabel: string;
  title: string;
  subtitle: string;
  targetId: string;
}

const STAGES: StageMeta[] = [
  {
    id: "highland",
    percentLabel: "0%",
    title: "Ceri Merah di Lereng",
    subtitle: "Kabut pegunungan Jateng",
    targetId: "peta-origin",
  },
  {
    id: "parchment",
    percentLabel: "30%",
    title: "Biji Hijau (Green Bean)",
    subtitle: "Para-para penjemuran",
    targetId: "pascapanen",
  },
  {
    id: "roast",
    percentLabel: "60%",
    title: "Sangrai Cokelat Tua",
    subtitle: "Mesin roaster & first crack",
    targetId: "roasting",
  },
  {
    id: "espresso",
    percentLabel: "100%",
    title: "Secangkir Kopi Seduh",
    subtitle: "Siap dinikmati & dilacak",
    targetId: "asisten-seduh",
  },
];

export function getStageFromScroll(progressPct: number): StoryStageId {
  if (progressPct < 28) return "highland";
  if (progressPct < 56) return "parchment";
  if (progressPct < 82) return "roast";
  return "espresso";
}

interface SeedToCupTrackerProps {
  onStageChange: (stage: StoryStageId) => void;
}

export function SeedToCupTracker({ onStageChange }: SeedToCupTrackerProps) {
  const [progress, setProgress] = useState(0);
  const stageId = getStageFromScroll(progress);
  const activeIndex = STAGES.findIndex((s) => s.id === stageId);
  const activeStage = STAGES[activeIndex] ?? STAGES[0]!;

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      setProgress(pct);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  useEffect(() => {
    onStageChange(stageId);
  }, [stageId, onStageChange]);

  const jumpTo = (targetId: string) => {
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside
      aria-label="Progres perjalanan biji kopi"
      className="fixed right-3 bottom-3 z-40 w-[calc(100%-1.5rem)] max-w-xs rounded-2xl border border-border bg-card/95 p-3 shadow-lg backdrop-blur-md sm:right-5 sm:bottom-5"
    >
      <div className="flex items-center gap-3">
        {/* Evolving Coffee Object SVG */}
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-surface-warm">
          <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
            {stageId === "highland" && (
              <g>
                <path d="M10,50 Q24,36 38,44 T58,42" fill="none" stroke="var(--leaf)" strokeWidth="2" opacity="0.45" />
                <path d="M32,12 C34,20 33,24 32,28" fill="none" stroke="var(--leaf)" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M32,16 C40,12 48,14 49,21 C42,22 36,21 32,16 Z" fill="var(--leaf)" />
                <circle cx="27" cy="37" r="11" fill="var(--cherry)" />
                <circle cx="38" cy="40" r="10" fill="var(--cherry)" opacity="0.9" />
                <circle cx="24" cy="33" r="2.5" fill="var(--card)" opacity="0.55" />
              </g>
            )}
            {stageId === "parchment" && (
              <g>
                <line x1="8" y1="49" x2="56" y2="49" stroke="var(--honey)" strokeWidth="3" strokeLinecap="round" />
                <line x1="14" y1="54" x2="50" y2="54" stroke="var(--border)" strokeWidth="2" />
                <ellipse cx="32" cy="31" rx="13" ry="17" fill="var(--leaf)" opacity="0.82" transform="rotate(-14 32 31)" />
                <path d="M31,15 C28,27 36,36 33,47" fill="none" stroke="var(--surface-warm)" strokeWidth="2.5" strokeLinecap="round" transform="rotate(-14 32 31)" />
              </g>
            )}
            {stageId === "roast" && (
              <g>
                <path d="M22,12 Q25,8 22,5 M32,11 Q35,7 32,4 M42,12 Q45,8 42,5" fill="none" stroke="var(--cherry)" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
                <ellipse cx="32" cy="36" rx="15" ry="19" fill="var(--espresso)" />
                <path d="M33,19 C27,31 38,42 31,53" fill="none" stroke="var(--honey)" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
                <ellipse cx="26" cy="29" rx="3" ry="6" fill="var(--card)" opacity="0.22" transform="rotate(-18 26 29)" />
              </g>
            )}
            {stageId === "espresso" && (
              <g>
                <path d="M24,15 Q26,10 24,6 M32,14 Q34,9 32,5 M40,15 Q42,10 40,6" fill="none" stroke="var(--muted-foreground)" strokeWidth="2" strokeLinecap="round" />
                <path d="M16,22 H46 V38 C46,46 39,51 31,51 C23,51 16,46 16,38 Z" fill="var(--espresso)" />
                <path d="M46,26 H50 C53,26 54,28 54,31 C54,34 52,37 46,37" fill="none" stroke="var(--espresso)" strokeWidth="3" />
                <ellipse cx="31" cy="23" rx="13" ry="3.5" fill="var(--honey)" />
                <line x1="12" y1="54" x2="50" y2="54" stroke="var(--border)" strokeWidth="3" strokeLinecap="round" />
              </g>
            )}
          </svg>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold text-primary uppercase">
              Evolusi Biji
            </span>
            <span className="font-mono text-xs font-semibold text-foreground">{progress}%</span>
          </div>
          <p className="truncate text-sm font-semibold text-foreground">{activeStage.title}</p>
          <p className="truncate text-xs text-muted-foreground">{activeStage.subtitle}</p>
        </div>
      </div>

      {/* Milestone progress bar */}
      <div className="mt-2.5 grid grid-cols-4 gap-1.5">
        {STAGES.map((stage, idx) => {
          const isReached = idx <= activeIndex;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => jumpTo(stage.targetId)}
              className="group text-left"
              title={`Lompat ke ${stage.title}`}
            >
              <span
                className={`block h-1.5 w-full rounded-full transition-colors ${
                  isReached ? "bg-primary" : "bg-muted group-hover:bg-border"
                }`}
              />
              <span className="mt-1 block font-mono text-[10px] text-muted-foreground group-hover:text-foreground">
                {stage.percentLabel}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}