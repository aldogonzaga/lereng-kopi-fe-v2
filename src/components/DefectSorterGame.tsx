import { useEffect, useState } from "react";
import { Play, RotateCcw, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

type BeanKind = "healthy" | "black-bean" | "insect-hole" | "peaberry";

interface TrayBean {
  uid: number;
  kind: BeanKind;
  rotation: number;
}

const GAME_DURATION = 30;
const TRAY_SIZE = 12;

function createRandomBean(uid: number): TrayBean {
  const roll = Math.random();
  const kind: BeanKind =
    roll < 0.42
      ? "healthy"
      : roll < 0.66
        ? "black-bean"
        : roll < 0.86
          ? "insect-hole"
          : "peaberry";
  return {
    uid,
    kind,
    rotation: Math.round((Math.random() - 0.5) * 50),
  };
}

function createInitialTray(seedOffset = 1): TrayBean[] {
  return Array.from({ length: TRAY_SIZE }, (_, idx) => createRandomBean(seedOffset + idx));
}

const PREVIEW_KINDS: BeanKind[] = [
  "healthy",
  "black-bean",
  "healthy",
  "peaberry",
  "insect-hole",
  "healthy",
  "black-bean",
  "healthy",
  "peaberry",
  "healthy",
  "insect-hole",
  "healthy",
];

const INITIAL_PREVIEW_TRAY: TrayBean[] = PREVIEW_KINDS.map((kind, idx) => ({
  uid: idx + 1,
  kind,
  rotation: ((idx * 17) % 40) - 20,
}));

function BeanGlyph({ kind, rotation }: { kind: BeanKind; rotation: number }) {
  if (kind === "peaberry") {
    return (
      <svg
        viewBox="0 0 44 44"
        className="h-10 w-10 transition-transform"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <circle
          cx="22"
          cy="22"
          r="15"
          fill="var(--honey)"
          stroke="var(--honey-foreground)"
          strokeWidth="2"
        />
        <path
          d="M22,9 C19,16 25,28 22,35"
          fill="none"
          stroke="var(--honey-foreground)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  const fill =
    kind === "black-bean"
      ? "var(--espresso)"
      : kind === "insect-hole"
        ? "var(--accent)"
        : "var(--leaf)";

  const outlineStroke = kind === "healthy" ? "var(--espresso)" : "var(--muted-foreground)";

  const seamStroke = kind === "healthy" ? "var(--leaf-foreground)" : "var(--muted-foreground)";

  return (
    <svg
      viewBox="0 0 44 44"
      className="h-10 w-10 transition-transform"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <path
        d="M22,7 C14,7 10,14 10,22 C10,30 14,37 22,37 C30,37 34,30 34,22 C34,14 30,7 22,7 Z"
        fill={fill}
        stroke={outlineStroke}
        strokeWidth="2"
      />
      <path
        d="M22,9 C18,17 26,27 22,35"
        fill="none"
        stroke={seamStroke}
        strokeOpacity={kind === "healthy" ? 0.85 : 1}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {kind === "insect-hole" && <circle cx="26" cy="18" r="3" fill="var(--destructive)" />}
    </svg>
  );
}

export function DefectSorterGame() {
  const [status, setStatus] = useState<"idle" | "playing" | "finished">("idle");
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [score, setScore] = useState(0);
  const [defectsSorted, setDefectsSorted] = useState(0);
  const [peaberriesFound, setPeaberriesFound] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<string>("Klik Mulai untuk menguji ketelitian sortasimu.");
  const [tray, setTray] = useState<TrayBean[]>(INITIAL_PREVIEW_TRAY);
  const [nextUid, setNextUid] = useState(50);

  useEffect(() => {
    if (status !== "playing") return;

    if (timeLeft <= 0) {
      setStatus("finished");
      setFeedback("Waktu habis! Periksa hasil sortasi bijimu.");
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [status, timeLeft]);

  const startGame = () => {
    setStatus("playing");
    setTimeLeft(GAME_DURATION);
    setScore(0);
    setDefectsSorted(0);
    setPeaberriesFound(0);
    setMistakes(0);
    setFeedback("Cari biji hitam, berlubang, dan kumpulkan kopi lanang!");
    setTray(createInitialTray(100));
    setNextUid(150);
  };

  const handleBeanClick = (index: number) => {
    if (status !== "playing") return;

    const clicked = tray[index];
    if (!clicked) return;

    if (clicked.kind === "black-bean" || clicked.kind === "insect-hole") {
      setScore((prev) => prev + 10);
      setDefectsSorted((prev) => prev + 1);
      setFeedback("+10 Biji cacat berhasil disortir!");
    } else if (clicked.kind === "peaberry") {
      setScore((prev) => prev + 20);
      setPeaberriesFound((prev) => prev + 1);
      setFeedback("+20 Kopi lanang (peaberry) terkumpul!");
    } else {
      setScore((prev) => Math.max(0, prev - 5));
      setMistakes((prev) => prev + 1);
      setFeedback("-5 Ups, itu biji sehat yang bagus.");
    }

    const freshId = nextUid + 1;
    setNextUid(freshId);
    setTray((prev) => prev.map((b, i) => (i === index ? createRandomBean(freshId) : b)));
  };

  const grade =
    score >= 160 ? "Grade 1 Specialty" : score >= 90 ? "Grade 2 Fine" : "Grade 3 Komersial";

  return (
    <section id="sortasi-biji" className="scroll-mt-20 bg-surface-warm py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest text-primary uppercase">
              06 · Mini-Game Defect Sorter
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Sortasi Biji 30 Detik Sebelum Sangrai
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Klik <strong>biji cacat</strong> (hitam / berlubang serangga: +10) untuk membuang dan{" "}
              <strong>kopi lanang</strong> bulat keemasan (+20) untuk mengumpulkan. Hindari biji
              hijau sehat (-5).
            </p>
          </div>

          <Button type="button" onClick={startGame}>
            {status === "idle" ? (
              <>
                <Play className="mr-2 h-4 w-4" /> Mulai Tantangan 30 Detik
              </>
            ) : (
              <>
                <RotateCcw className="mr-2 h-4 w-4" /> Main Lagi
              </>
            )}
          </Button>
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-card p-5 sm:p-7">
          {/* Live scoreboard */}
          <div className="grid grid-cols-2 gap-3 border-b border-border pb-5 sm:grid-cols-4">
            <div>
              <p className="text-xs text-muted-foreground">Sisa Waktu</p>
              <p className="font-mono text-2xl font-semibold text-primary">{timeLeft} dtk</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Skor</p>
              <p className="font-mono text-2xl font-semibold text-foreground">{score}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Cacat Dibuang</p>
              <p className="font-mono text-2xl font-semibold text-foreground">{defectsSorted}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Kopi Lanang</p>
              <p className="font-mono text-2xl font-semibold text-honey-foreground">
                {peaberriesFound}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm font-medium text-muted-foreground">{feedback}</p>

          {status === "finished" ? (
            <div className="mt-6 rounded-xl bg-surface-warm p-6 text-center">
              <Trophy className="mx-auto h-9 w-9 text-primary" />
              <h3 className="mt-3 text-2xl font-semibold text-foreground">
                Hasil Sortasi: {grade}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Skor akhir <strong className="text-foreground">{score}</strong> · {defectsSorted}{" "}
                cacat tersortir · {peaberriesFound} kopi lanang · {mistakes} salah klik.
              </p>
              <Button type="button" className="mt-5" onClick={startGame}>
                <RotateCcw className="mr-2 h-4 w-4" /> Coba Tingkatkan Skor
              </Button>
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {tray.map((bean, idx) => {
                const label =
                  bean.kind === "black-bean"
                    ? "Biji Hitam"
                    : bean.kind === "insect-hole"
                      ? "Berlubang"
                      : bean.kind === "peaberry"
                        ? "Kopi Lanang"
                        : "Biji Sehat";
                return (
                  <button
                    key={bean.uid}
                    type="button"
                    disabled={status !== "playing"}
                    onClick={() => handleBeanClick(idx)}
                    aria-label={label}
                    className="flex flex-col items-center justify-center rounded-xl border border-border bg-surface-warm/70 py-4 transition-transform hover:scale-[1.03] hover:border-primary active:scale-95 disabled:cursor-default disabled:opacity-65"
                  >
                    <BeanGlyph kind={bean.kind} rotation={bean.rotation} />
                    <span className="mt-1.5 font-mono text-[11px] text-muted-foreground">
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
