import { useState } from "react";
import { Wind, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EDITORIAL_PHOTOS, ORIGIN_PHOTOS } from "@/data/coffee-media";

export function LocalHeritageModule() {
  const [intercropMode, setIntercropMode] = useState<"tumpang-sari" | "monokultur">("tumpang-sari");
  const [beanType, setBeanType] = useState<"lanang" | "normal">("lanang");
  const intercropPhoto =
    intercropMode === "tumpang-sari"
      ? ORIGIN_PHOTOS.temanggung
      : EDITORIAL_PHOTOS.temanggungSunrise;
  const beanPhoto =
    beanType === "lanang" ? EDITORIAL_PHOTOS.peaberry : EDITORIAL_PHOTOS.roastedMacro;

  return (
    <section id="riset-lokal" className="scroll-mt-20 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-widest text-primary uppercase">
            Riset Lokal Autentik · Jawa Tengah
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Keunikan Agronomi Lereng Jawa Tengah
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Dua fenomena khas kebun kopi Jawa Tengah yang jarang ditemukan di daerah lain: aroma
            tembakau alami di Temanggung dan kelangkaan biji tunggal Kopi Lanang.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* Card 1: Tumpang Sari Temanggung */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-espresso">
              <img
                src={intercropPhoto.url}
                alt={intercropPhoto.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-all duration-500"
              />
              <div className="photo-scrim-bottom absolute inset-0" aria-hidden="true" />
              <p className="absolute right-4 bottom-3 left-4 text-xs text-espresso-foreground/90">
                {intercropPhoto.caption}
              </p>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 font-mono text-xs text-primary uppercase">
                  <Wind className="h-3.5 w-3.5" /> Tumpang Sari Temanggung
                </p>
                <div className="flex gap-1.5">
                  <Button
                    type="button"
                    size="sm"
                    variant={intercropMode === "tumpang-sari" ? "default" : "outline"}
                    onClick={() => setIntercropMode("tumpang-sari")}
                  >
                    Tumpang Sari
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={intercropMode === "monokultur" ? "default" : "outline"}
                    onClick={() => setIntercropMode("monokultur")}
                  >
                    Monokultur
                  </Button>
                </div>
              </div>

              <h3 className="mt-3 text-2xl font-semibold text-foreground">
                Mengapa Kopi Temanggung Beraroma Tembakau?
              </h3>

              {/* Interactive SVG diagram */}
              <div className="mt-5 rounded-xl bg-surface-warm p-4">
                <svg viewBox="0 0 360 140" className="h-auto w-full" aria-label="Diagram tumpang sari kopi dan tembakau Temanggung">
                  {/* Soil layer */}
                  <rect x="0" y="102" width="360" height="38" rx="6" fill="var(--espresso)" opacity="0.14" />
                  <text x="14" y="126" className="fill-muted-foreground font-mono text-[10px]">
                    TANAH VULKANIK SINDORO–SUMBING
                  </text>

                  {/* Coffee shrub */}
                  <line x1="95" y1="102" x2="95" y2="54" stroke="var(--espresso)" strokeWidth="4" />
                  <circle cx="95" cy="48" r="24" fill="var(--leaf)" opacity="0.88" />
                  <circle cx="86" cy="44" r="4" fill="var(--cherry)" />
                  <circle cx="102" cy="52" r="4" fill="var(--cherry)" />
                  <circle cx="98" cy="36" r="3.5" fill="var(--cherry)" />
                  <text x="95" y="92" textAnchor="middle" className="fill-foreground text-[11px] font-semibold">
                    Pohon Kopi
                  </text>

                  {intercropMode === "tumpang-sari" ? (
                    <g>
                      {/* Tobacco plant beside coffee */}
                      <line x1="265" y1="102" x2="265" y2="48" stroke="var(--leaf)" strokeWidth="4" />
                      <ellipse cx="248" cy="64" rx="18" ry="8" fill="var(--honey)" opacity="0.85" transform="rotate(-24 248 64)" />
                      <ellipse cx="282" cy="64" rx="18" ry="8" fill="var(--honey)" opacity="0.85" transform="rotate(24 282 64)" />
                      <ellipse cx="250" cy="46" rx="15" ry="7" fill="var(--leaf)" opacity="0.8" transform="rotate(-18 250 46)" />
                      <ellipse cx="280" cy="46" rx="15" ry="7" fill="var(--leaf)" opacity="0.8" transform="rotate(18 280 46)" />
                      <text x="265" y="92" textAnchor="middle" className="fill-foreground text-[11px] font-semibold">
                        Tanaman Tembakau
                      </text>

                      {/* Wind aroma transfer arrows */}
                      <path d="M230,44 Q180,26 128,44" fill="none" stroke="var(--cherry)" strokeWidth="2" strokeDasharray="4 4" />
                      <text x="180" y="24" textAnchor="middle" className="fill-primary font-mono text-[10px]">
                        Penyerapan aroma udara
                      </text>
                      <path d="M245,112 Q180,122 115,112" fill="none" stroke="var(--honey)" strokeWidth="2" strokeDasharray="3 3" />
                    </g>
                  ) : (
                    <g>
                      <line x1="265" y1="102" x2="265" y2="54" stroke="var(--espresso)" strokeWidth="4" />
                      <circle cx="265" cy="48" r="24" fill="var(--leaf)" opacity="0.65" />
                      <circle cx="258" cy="46" r="3.5" fill="var(--cherry)" />
                      <text x="265" y="92" textAnchor="middle" className="fill-foreground text-[11px] font-semibold">
                        Pohon Kopi Lain
                      </text>
                      <text x="180" y="34" textAnchor="middle" className="fill-muted-foreground font-mono text-[10px]">
                        Tanpa tanaman sela aromatik
                      </text>
                    </g>
                  )}
                </svg>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {intercropMode === "tumpang-sari"
                  ? "Petani di lereng Sindoro–Sumbing menanam kopi berdampingan dengan tembakau. Senyawa aromatik dari daun tembakau dan mineral tanah terserap alami oleh tanaman kopi selama masa berbuah."
                  : "Pada kebun monokultur tanpa tanaman tembakau di sekitarnya, profil rasa kopi cenderung lebih bersih pada manis gula aren dan cokelat tanpa jejak aroma tembakau yang khas."}
              </p>
            </div>

            <div className="mt-5 rounded-xl bg-surface-warm px-4 py-3 text-xs text-foreground">
              <span className="font-semibold">Hasil di Cangkir:</span>{" "}
              {intercropMode === "tumpang-sari"
                ? "Aroma tembakau manis (sweet tobacco), rempah cengkeh, body tebal, aftertaste panjang."
                : "Cokelat halus, kacang panggang, keasaman lembut tanpa aroma tembakau."}
            </div>
            </div>
          </div>

          {/* Card 2: Kopi Lanang (Peaberry) */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-espresso">
              <img
                src={beanPhoto.url}
                alt={beanPhoto.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-all duration-500"
              />
              <div className="photo-scrim-bottom absolute inset-0" aria-hidden="true" />
              <p className="absolute right-4 bottom-3 left-4 text-xs text-espresso-foreground/90">
                {beanPhoto.caption}
              </p>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 font-mono text-xs text-primary uppercase">
                  <Sparkles className="h-3.5 w-3.5" /> Eksplorasi Kopi Lanang
                </p>
                <div className="flex gap-1.5">
                  <Button
                    type="button"
                    size="sm"
                    variant={beanType === "lanang" ? "default" : "outline"}
                    onClick={() => setBeanType("lanang")}
                  >
                    Kopi Lanang (~5%)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={beanType === "normal" ? "default" : "outline"}
                    onClick={() => setBeanType("normal")}
                  >
                    Biji Normal (~95%)
                  </Button>
                </div>
              </div>

              <h3 className="mt-3 text-2xl font-semibold text-foreground">
                {beanType === "lanang"
                  ? "Kopi Lanang (Peaberry) — Biji Tunggal Bulat"
                  : "Biji Kopi Normal — Belah Dua (Flat Bean)"}
              </h3>

              {/* Interactive Bean Anatomy SVG */}
              <div className="mt-5 flex items-center justify-around rounded-xl bg-surface-warm px-4 py-5">
                {beanType === "lanang" ? (
                  <svg viewBox="0 0 340 118" className="h-28 w-full max-w-sm" aria-label="Bentuk fisik Kopi Lanang biji tunggal bulat">
                    {/* Cherry cross-section */}
                    <circle cx="82" cy="52" r="36" fill="var(--cherry)" opacity="0.22" stroke="var(--cherry)" strokeWidth="2" />
                    <ellipse cx="82" cy="52" rx="17" ry="21" fill="var(--espresso)" />
                    <path d="M82,35 C80,47 84,57 82,69" fill="none" stroke="var(--honey)" strokeWidth="2" />
                    <text x="82" y="106" textAnchor="middle" className="fill-muted-foreground font-mono text-[10px]">
                      1 Biji dalam 1 Ceri
                    </text>

                    {/* Whole round peaberry */}
                    <circle cx="248" cy="52" r="23" fill="var(--espresso)" />
                    <path d="M248,32 C245,45 251,59 248,72" fill="none" stroke="var(--honey)" strokeWidth="2.5" strokeLinecap="round" />
                    <text x="248" y="106" textAnchor="middle" className="fill-foreground font-mono text-[10px] font-semibold">
                      Bulat Padat · Sangrai Rata
                    </text>
                  </svg>
                ) : (
                  <svg viewBox="0 0 340 118" className="h-28 w-full max-w-sm" aria-label="Bentuk fisik biji kopi normal belah dua">
                    {/* Cherry cross-section with 2 flat beans */}
                    <circle cx="82" cy="52" r="36" fill="var(--cherry)" opacity="0.22" stroke="var(--cherry)" strokeWidth="2" />
                    <path d="M79,30 A19,22 0 0,0 79,74 Z" fill="var(--espresso)" />
                    <path d="M85,30 A19,22 0 0,1 85,74 Z" fill="var(--espresso)" />
                    <text x="82" y="106" textAnchor="middle" className="fill-muted-foreground font-mono text-[10px]">
                      2 Keping dalam 1 Ceri
                    </text>

                    {/* Normal flat-sided bean */}
                    <ellipse cx="248" cy="52" rx="19" ry="26" fill="var(--espresso)" />
                    <path d="M249,28 C241,45 256,61 247,76" fill="none" stroke="var(--honey)" strokeWidth="2.5" strokeLinecap="round" />
                    <text x="248" y="106" textAnchor="middle" className="fill-foreground font-mono text-[10px] font-semibold">
                      Sisi Pipih · Standar Panen
                    </text>
                  </svg>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {beanType === "lanang"
                  ? "Terjadi secara alami pada sekitar 5% buah kopi Jawa Tengah saat hanya satu bakal biji yang berkembang. Seluruh nutrisi buah terkonsentrasi pada satu biji bulat padat, sehingga banyak diburu penikmat kopi spesialti."
                  : "Sebagian besar buah kopi menghasilkan dua keping biji yang saling berhadapan sehingga satu sisinya pipih. Karakter rasanya seimbang dan menjadi standar utama produksi kopi nusantara."}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-surface-warm px-4 py-3 text-xs">
              <div>
                <p className="text-muted-foreground">Perilaku Sangrai</p>
                <p className="mt-0.5 font-semibold text-foreground">
                  {beanType === "lanang" ? "Menggelinding rata, panas seragam" : "Sisi pipih butuh kontrol aliran udara"}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Karakter Rasa</p>
                <p className="mt-0.5 font-semibold text-foreground">
                  {beanType === "lanang" ? "Aroma lebih pekat, body padat & manis" : "Seimbang, konsisten antar seduhan"}
                </p>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}