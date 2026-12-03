import { useState } from "react";
import { ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  QUIZ_QUESTIONS,
  matchCoffeeFromQuiz,
  type BrewMethodId,
  type CoffeeOrigin,
} from "@/data/coffee-data";
import { EDITORIAL_PHOTOS, ORIGIN_PHOTOS } from "@/data/coffee-media";

interface CoffeeMatcherModuleProps {
  onApplyMatch: (origin: CoffeeOrigin, brewId: BrewMethodId) => void;
}

export function CoffeeMatcherModule({ onApplyMatch }: CoffeeMatcherModuleProps) {
  const [answers, setAnswers] = useState<number[]>([]);
  const currentStep = answers.length;
  const isComplete = currentStep >= QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentStep];
  const result = isComplete ? matchCoffeeFromQuiz(answers) : null;
  const sidePhoto = result ? ORIGIN_PHOTOS[result.origin.id] : EDITORIAL_PHOTOS.harvestCherries;

  const handleAnswer = (optionIdx: number) => {
    setAnswers((prev) => [...prev, optionIdx]);
  };

  const handleReset = () => {
    setAnswers([]);
  };

  return (
    <section id="kuis-rasa" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-widest text-primary uppercase">
              05 · Coffee Matcher
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Temukan Kopi Jateng yang Cocok Untukmu
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Jawab 4 pertanyaan singkat tentang selera pahit, aroma, cara minum, dan tekstur kopi
              favoritmu untuk mendapat rekomendasi origin dan metode seduh terbaik.
            </p>

            <div className="mt-6 flex items-center gap-2">
              {QUIZ_QUESTIONS.map((q, idx) => (
                <span
                  key={q.id}
                  className={`h-2 flex-1 rounded-full transition-colors ${
                    idx < currentStep
                      ? "bg-primary"
                      : idx === currentStep && !isComplete
                        ? "bg-honey"
                        : "bg-secondary"
                  }`}
                />
              ))}
            </div>
            <p className="mt-2 font-mono text-xs text-muted-foreground">
              {isComplete
                ? "4 dari 4 pertanyaan selesai"
                : `Pertanyaan ${currentStep + 1} dari ${QUIZ_QUESTIONS.length}`}
            </p>

            <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-espresso">
              <img
                src={sidePhoto.url}
                alt={sidePhoto.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-all duration-500"
              />
              <div className="photo-scrim-bottom absolute inset-0" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-espresso-foreground">
                <p className="font-mono text-[10px] tracking-wider text-honey uppercase">
                  {sidePhoto.tag}
                </p>
                <p className="mt-0.5 text-xs text-espresso-foreground/90">{sidePhoto.caption}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-7">
            {!isComplete && currentQuestion ? (
              <div>
                <h3 className="text-xl font-semibold text-foreground">{currentQuestion.prompt}</h3>
                <div className="mt-5 space-y-3">
                  {currentQuestion.options.map((opt, idx) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleAnswer(idx)}
                      className="w-full rounded-xl border border-border bg-background/60 p-4 text-left transition-colors hover:border-primary hover:bg-surface-warm"
                    >
                      <p className="font-medium text-foreground">{opt.label}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{opt.detail}</p>
                    </button>
                  ))}
                </div>
              </div>
            ) : result ? (
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-surface-warm px-3 py-1 font-mono text-xs text-primary">
                  <Sparkles className="h-3.5 w-3.5" /> Rekomendasi Untukmu
                </div>
                <h3 className="mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
                  {result.origin.name}{" "}
                  <span className="text-base font-normal text-muted-foreground">
                    ({result.origin.region})
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {result.origin.summary}
                </p>

                <div className="mt-5 grid gap-3 rounded-xl bg-surface-warm p-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Metode Seduh Ideal</p>
                    <p className="mt-1 font-semibold text-foreground">{result.brewMethod.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Rasio 1:{result.brewMethod.defaultRatio} · {result.brewMethod.waterTempC}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Catatan Rasa</p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {result.origin.notes.join(" · ")}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button
                    type="button"
                    onClick={() => onApplyMatch(result.origin, result.brewMethod.id)}
                  >
                    Gunakan di Asisten Seduh
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button type="button" variant="outline" onClick={handleReset}>
                    <RotateCcw className="mr-2 h-4 w-4" /> Ulangi Kuis
                  </Button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}