export interface CoffeeOrigin {
  id: "temanggung" | "dieng" | "muria" | "kelir" | "lawu";
  name: string;
  region: string;
  altitude: string;
  varieties: string;
  farmerGroup: string;
  harvestSeason: string;
  notes: string[];
  summary: string;
  recommendedProcess: PostHarvestId;
  recommendedBrew: BrewMethodId;
  mapX: number;
  mapY: number;
  flavorOffsets: {
    acidity: number;
    sweetness: number;
    body: number;
    bitterness: number;
    aroma: number;
  };
}

export type PostHarvestId = "full-wash" | "honey" | "natural";
export type BrewMethodId = "v60" | "french-press" | "moka-pot" | "tubruk" | "kothok";

export interface PostHarvestStage {
  title: string;
  detail: string;
  duration: string;
  moisture: string;
}

export interface PostHarvestMethod {
  id: PostHarvestId;
  name: string;
  tagline: string;
  waterUsage: string;
  dryingDays: string;
  flavorProfile: string;
  stages: PostHarvestStage[];
}

export interface BrewStep {
  label: string;
  durationSec: number;
  waterRatio: number;
  tip: string;
}

export interface BrewMethod {
  id: BrewMethodId;
  name: string;
  tradition: "modern" | "tradisional";
  defaultRatio: number;
  minRatio: number;
  maxRatio: number;
  waterTempC: string;
  grindSize: string;
  character: string;
  steps: BrewStep[];
}

export interface QuizOption {
  label: string;
  detail: string;
  scores: Record<CoffeeOrigin["id"], number>;
  brewHint?: BrewMethodId;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

export const COFFEE_ORIGINS: CoffeeOrigin[] = [
  {
    id: "temanggung",
    name: "Temanggung",
    region: "Lereng Sindoro–Sumbing",
    altitude: "900–1.500 mdpl",
    varieties: "Robusta & Arabika Sigarar Utang",
    farmerGroup: "Kelompok Tani Tumpang Sari, Kledung",
    harvestSeason: "Juli 2026",
    notes: ["Aroma Tembakau", "Rempah Cengkeh", "Gula Aren"],
    summary:
      "Ikon kopi Jawa Tengah yang terkenal dengan jejak aroma tembakau halus dan rempah hangat hasil tanah vulkanik Sindoro–Sumbing.",
    recommendedProcess: "natural",
    recommendedBrew: "tubruk",
    mapX: 430,
    mapY: 225,
    flavorOffsets: { acidity: -8, sweetness: 6, body: 14, bitterness: 8, aroma: 16 },
  },
  {
    id: "dieng",
    name: "Dataran Tinggi Dieng",
    region: "Banjarnegara & Wonosobo",
    altitude: "1.500–1.900 mdpl",
    varieties: "Arabika Kartika & Lini S-795",
    farmerGroup: "Koperasi Petani Kopi Batur, Dieng",
    harvestSeason: "Juni 2026",
    notes: ["Jeruk Segar", "Bunga Melati", "Madu Hutan"],
    summary:
      "Tumbuh di kabut dingin di atas 1.500 mdpl, menghasilkan Arabika berkarakter buah cerah dan aroma floral yang bersih.",
    recommendedProcess: "full-wash",
    recommendedBrew: "v60",
    mapX: 350,
    mapY: 205,
    flavorOffsets: { acidity: 16, sweetness: 10, body: -10, bitterness: -12, aroma: 14 },
  },
  {
    id: "muria",
    name: "Gunung Muria",
    region: "Jepara & Kudus",
    altitude: "600–1.100 mdpl",
    varieties: "Robusta Lokal Muria",
    farmerGroup: "Paguyuban Petani Colo, Gunung Muria",
    harvestSeason: "Agustus 2026",
    notes: ["Cokelat Hitam", "Kacang Panggang", "Body Tebal"],
    summary:
      "Robusta pesisir utara dengan body penuh, rasa cokelat-kacang yang mantap, dan keasaman rendah yang cocok untuk susu maupun tubruk.",
    recommendedProcess: "natural",
    recommendedBrew: "moka-pot",
    mapX: 595,
    mapY: 112,
    flavorOffsets: { acidity: -16, sweetness: -2, body: 18, bitterness: 16, aroma: 4 },
  },
  {
    id: "kelir",
    name: "Pegunungan Kelir",
    region: "Ambarawa & Ungaran",
    altitude: "950–1.350 mdpl",
    varieties: "Arabika & Robusta Perkebunan Historis",
    farmerGroup: "Tani Lestari Lereng Kelir, Jambu",
    harvestSeason: "Juli 2026",
    notes: ["Karamel Lembut", "Teh Hitam", "Seimbang"],
    summary:
      "Kawasan bersejarah perkebunan kopi Jawa Tengah dengan profil rasa seimbang antara manis karamel, keasaman halus, dan aftertaste bersih.",
    recommendedProcess: "honey",
    recommendedBrew: "french-press",
    mapX: 515,
    mapY: 198,
    flavorOffsets: { acidity: 4, sweetness: 14, body: 4, bitterness: -4, aroma: 8 },
  },
  {
    id: "lawu",
    name: "Gunung Lawu",
    region: "Karanganyar",
    altitude: "1.300–1.750 mdpl",
    varieties: "Arabika Andungsari & Typica",
    farmerGroup: "Koperasi Kopi Tawangmangu, Lawu",
    harvestSeason: "Juni 2026",
    notes: ["Apel Hijau", "Keasaman Cerah", "Cokelat Susu"],
    summary:
      "Arabika lereng timur Jawa Tengah dengan bright acidity menyegarkan serta sentuhan manis buah yang elegan saat diseduh manual.",
    recommendedProcess: "full-wash",
    recommendedBrew: "v60",
    mapX: 675,
    mapY: 265,
    flavorOffsets: { acidity: 14, sweetness: 8, body: -4, bitterness: -8, aroma: 10 },
  },
];

export const POST_HARVEST_METHODS: PostHarvestMethod[] = [
  {
    id: "full-wash",
    name: "Full Wash",
    tagline: "Bersih, segar, dan menonjolkan keasaman cerah",
    waterUsage: "Tinggi",
    dryingDays: "10–14 hari",
    flavorProfile: "Clean cup, acidity cerah (jeruk, apel), aroma floral jelas.",
    stages: [
      { title: "Panen Ceri Merah", detail: "Petik selektif buah kopi matang sempurna.", duration: "Hari 1", moisture: "65%" },
      { title: "Pulping & Fermentasi Air", detail: "Kulit dikupas lalu direndam 18–36 jam untuk meluruhkan lendir.", duration: "Hari 2–3", moisture: "55%" },
      { title: "Pencucian & Penjemuran", detail: "Biji gabah dicuci bersih dan dijemur di para-para hingga kadar air 12%.", duration: "Hari 4–14", moisture: "12%" },
      { title: "Hulling ke Biji Hijau", detail: "Kulit tanduk dikupas menghasilkan green bean seragam dan bersih.", duration: "Hari 15", moisture: "11.5%" },
    ],
  },
  {
    id: "honey",
    name: "Honey Process",
    tagline: "Manis madu dengan keseimbangan body dan keasaman",
    waterUsage: "Rendah",
    dryingDays: "14–18 hari",
    flavorProfile: "Manis karamel dan madu, body medium-creamy, keasaman lembut.",
    stages: [
      { title: "Panen Ceri Merah", detail: "Memilih ceri ber-brix gula tinggi untuk lendir manis.", duration: "Hari 1", moisture: "65%" },
      { title: "Pulping Tanpa Cuci", detail: "Kulit luar dikupas tetapi lapisan lendir (mucilage) dibiarkan menempel.", duration: "Hari 2", moisture: "58%" },
      { title: "Penjemuran & Pembalikan", detail: "Dijemur perlahan sambil dibalik rutin agar lendir meresap rata.", duration: "Hari 3–18", moisture: "12%" },
      { title: "Hulling ke Biji Hijau", detail: "Menghasilkan green bean kekuningan dengan karakter manis kuat.", duration: "Hari 19", moisture: "11.5%" },
    ],
  },
  {
    id: "natural",
    name: "Natural Process",
    tagline: "Aroma buah fermentasi yang kompleks dan body tebal",
    waterUsage: "Minimal",
    dryingDays: "21–28 hari",
    flavorProfile: "Fruity intens (beri, nangka, rempah), manis dalam, body penuh.",
    stages: [
      { title: "Panen Ceri Merah", detail: "Sortasi ketat hanya ceri matang utuh tanpa cacat.", duration: "Hari 1", moisture: "65%" },
      { title: "Penjemuran Buah Utuh", detail: "Buah kopi dijemur utuh di bawah matahari bersama kulit & daging buah.", duration: "Hari 2–24", moisture: "18%" },
      { title: "Pengeringan Akhir", detail: "Ceri berubah gelap seperti kismis hingga kadar air inti stabil.", duration: "Hari 25–28", moisture: "12%" },
      { title: "Dry Hulling ke Biji Hijau", detail: "Kulit kering dikupas sekaligus menghasilkan green bean beraroma kompleks.", duration: "Hari 29", moisture: "11.5%" },
    ],
  },
];

export const BREW_METHODS: BrewMethod[] = [
  {
    id: "v60",
    name: "V60 Pour Over",
    tradition: "modern",
    defaultRatio: 15,
    minRatio: 12,
    maxRatio: 18,
    waterTempC: "90–93°C",
    grindSize: "Medium-Fine (seperti garam meja)",
    character: "Jernih, aromatik, menonjolkan keasaman buah & floral.",
    steps: [
      { label: "Blooming", durationSec: 35, waterRatio: 0.2, tip: "Tuang melingkar perlahan untuk melepas gas CO₂." },
      { label: "Tuangan Pertama", durationSec: 45, waterRatio: 0.6, tip: "Jaga aliran stabil di tengah lalu melebar." },
      { label: "Tuangan Akhir & Drawdown", durationSec: 60, waterRatio: 1, tip: "Tuang sisa air dan tunggu tetesan selesai." },
    ],
  },
  {
    id: "french-press",
    name: "French Press",
    tradition: "modern",
    defaultRatio: 14,
    minRatio: 11,
    maxRatio: 17,
    waterTempC: "92–94°C",
    grindSize: "Coarse (kasar seperti gula kristal)",
    character: "Body tebal, tekstur creamy, minyak kopi terjaga.",
    steps: [
      { label: "Blooming & Aduk Ringan", durationSec: 30, waterRatio: 0.25, tip: "Basahi seluruh bubuk kopi agar ekstraksi merata." },
      { label: "Seduhan Penuh (Steeping)", durationSec: 180, waterRatio: 1, tip: "Tuang sisa air, pasang tutup tanpa ditekan." },
      { label: "Tekan Plunger Perlahan", durationSec: 30, waterRatio: 1, tip: "Tekan perlahan lalu segera tuang ke cangkir." },
    ],
  },
  {
    id: "moka-pot",
    name: "Moka Pot",
    tradition: "modern",
    defaultRatio: 9,
    minRatio: 7,
    maxRatio: 12,
    waterTempC: "95°C (air hangat di boiler)",
    grindSize: "Fine-Medium (lebih kasar dari espresso)",
    character: "Pekat, intens, cocok diminum langsung atau ditambah susu.",
    steps: [
      { label: "Pemanasan Api Kecil", durationSec: 90, waterRatio: 0.3, tip: "Gunakan api kecil agar kopi tidak gosong." },
      { label: "Ekstraksi Aliran Emas", durationSec: 60, waterRatio: 0.85, tip: "Biarkan kopi mengalir stabil dari corong." },
      { label: "Angkat Sebelum Menyembur", durationSec: 20, waterRatio: 1, tip: "Matikan api saat busa pucat mulai muncul." },
    ],
  },
  {
    id: "tubruk",
    name: "Kopi Tubruk",
    tradition: "tradisional",
    defaultRatio: 13,
    minRatio: 10,
    maxRatio: 16,
    waterTempC: "93–96°C",
    grindSize: "Fine (halus khas tubruk Nusantara)",
    character: "Otentik Jawa, aroma rempah dan cokelat langsung terasa.",
    steps: [
      { label: "Tuang Air Panas", durationSec: 20, waterRatio: 1, tip: "Tuang langsung ke bubuk kopi hingga penuh." },
      { label: "Diamkan & Bentuk Krusta", durationSec: 150, waterRatio: 1, tip: "Biarkan bubuk mengendap alami di dasar gelas." },
      { label: "Aduk Permukaan & Nikmati", durationSec: 30, waterRatio: 1, tip: "Pecahkan krusta tipis di atas lalu tunggu hangat." },
    ],
  },
  {
    id: "kothok",
    name: "Kopi Kothok",
    tradition: "tradisional",
    defaultRatio: 11,
    minRatio: 8,
    maxRatio: 14,
    waterTempC: "100°C (direbus langsung di panci)",
    grindSize: "Extra Fine (bubuk sangat halus)",
    character: "Khas Jawa Tengah (Cepu & Blora): kental, manis karamel, dan beraroma asap tungku.",
    steps: [
      { label: "Campur Kopi, Gula & Air", durationSec: 25, waterRatio: 1, tip: "Masukkan bubuk kopi, gula pasir/aren, dan air dingin ke dalam panci kecil." },
      { label: "Rebus Hingga Mendidih (Kothok)", durationSec: 140, waterRatio: 1, tip: "Didihkan di atas api kecil sambil sesekali diaduk hingga aroma keluar." },
      { label: "Tuang & Endapkan", durationSec: 35, waterRatio: 1, tip: "Tuang perlahan ke gelas dan biarkan ampas halus turun ke dasar." },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "bitterness",
    prompt: "Seberapa nyaman kamu dengan rasa pahit pada kopi?",
    options: [
      {
        label: "Rendah — suka ringan & segar",
        detail: "Lebih menyukai rasa buah atau bunga daripada pahit.",
        scores: { dieng: 3, lawu: 3, kelir: 1, temanggung: 0, muria: 0 },
      },
      {
        label: "Sedang — seimbang manis & pahit",
        detail: "Nyaman dengan rasa karamel dan aftertaste halus.",
        scores: { kelir: 3, lawu: 2, temanggung: 2, dieng: 1, muria: 1 },
      },
      {
        label: "Tinggi — suka mantap & nendang",
        detail: "Menikmati cokelat pekat, rempah, atau sensasi bold.",
        scores: { muria: 3, temanggung: 3, kelir: 1, lawu: 0, dieng: 0 },
      },
    ],
  },
  {
    id: "flavor",
    prompt: "Aroma dan rasa mana yang paling menggoda selera?",
    options: [
      {
        label: "Asam segar buah & bunga",
        detail: "Seperti jeruk, apel hijau, dan wangi melati.",
        scores: { dieng: 3, lawu: 3, kelir: 1, temanggung: 0, muria: 0 },
      },
      {
        label: "Manis karamel & teh hangat",
        detail: "Lembut, manis, dan mudah dinikmati kapan saja.",
        scores: { kelir: 3, lawu: 1, dieng: 1, temanggung: 1, muria: 1 },
      },
      {
        label: "Rempah, tembakau & cokelat",
        detail: "Karakter klasik lereng gunung yang hangat dan tebal.",
        scores: { temanggung: 3, muria: 3, kelir: 1, lawu: 0, dieng: 0 },
      },
    ],
  },
  {
    id: "drinking-style",
    prompt: "Bagaimana kebiasaanmu menikmati secangkir kopi?",
    options: [
      {
        label: "Kopi hitam seduh manual",
        detail: "Tanpa gula atau susu agar karakter origin terasa jelas.",
        scores: { dieng: 2, lawu: 3, kelir: 2, temanggung: 1, muria: 0 },
        brewHint: "v60",
      },
      {
        label: "Dicampur susu atau gula aren",
        detail: "Butuh kopi yang cukup kuat agar tetap terasa bersama susu.",
        scores: { muria: 3, temanggung: 2, kelir: 1, lawu: 0, dieng: 0 },
        brewHint: "moka-pot",
      },
      {
        label: "Kopi tubruk klasik atau tekan santai",
        detail: "Praktis, hangat, dan aromanya langsung keluar.",
        scores: { temanggung: 3, kelir: 2, muria: 2, lawu: 1, dieng: 0 },
        brewHint: "tubruk",
      },
    ],
  },
  {
    id: "body",
    prompt: "Tekstur kopi seperti apa yang kamu cari di mulut?",
    options: [
      {
        label: "Ringan & bersih seperti teh",
        detail: "Segar dan tidak meninggalkan rasa berat.",
        scores: { dieng: 3, lawu: 2, kelir: 1, temanggung: 0, muria: 0 },
        brewHint: "v60",
      },
      {
        label: "Medium & halus seimbang",
        detail: "Lembut, pas untuk pagi maupun sore.",
        scores: { kelir: 3, lawu: 2, temanggung: 1, dieng: 1, muria: 1 },
        brewHint: "french-press",
      },
      {
        label: "Tebal, kental & penuh",
        detail: "Terasa kaya dan bertahan lama di lidah.",
        scores: { muria: 3, temanggung: 3, kelir: 1, lawu: 0, dieng: 0 },
        brewHint: "moka-pot",
      },
    ],
  },
];

export interface RoastProfile {
  level: "Light Roast" | "Medium Roast" | "Dark Roast";
  stageNote: string;
  isFirstCrack: boolean;
  isSecondCrack: boolean;
  beanColor: string;
  seamColor: string;
  oilSheen: number;
  radar: { metric: string; value: number }[];
}

function clampMetric(value: number): number {
  return Math.min(98, Math.max(10, Math.round(value)));
}

export function calculateRoastProfile(
  tempC: number,
  minutes: number,
  originId?: CoffeeOrigin["id"],
): RoastProfile {
  const clampedTemp = Math.min(230, Math.max(175, tempC));
  const clampedMin = Math.min(15, Math.max(6, minutes));
  const tempNorm = (clampedTemp - 175) / (230 - 175);
  const timeNorm = (clampedMin - 6) / (15 - 6);
  const roastIndex = Math.min(1, Math.max(0, tempNorm * 0.72 + timeNorm * 0.28));

  const level: RoastProfile["level"] =
    roastIndex < 0.36 ? "Light Roast" : roastIndex < 0.72 ? "Medium Roast" : "Dark Roast";
  const isFirstCrack = clampedTemp >= 196 && clampedTemp <= 207;
  const isSecondCrack = clampedTemp >= 220;

  const stageNote = isSecondCrack
    ? "Second Crack! Minyak mulai keluar ke permukaan biji, rasa pahit-smoky dominan."
    : isFirstCrack
      ? "First Crack terjadi! Biji mengembang dengan suara letupan renyah khas."
      : level === "Light Roast"
        ? "Tahap pengeringan & Maillard awal — keasaman buah dan floral masih dominan."
        : level === "Medium Roast"
          ? "Karamelisasi gula optimal — manis, body, dan keasaman berada di titik seimbang."
          : "Sangrai gelap intens — body berat, cokelat hitam, dan pahit mantap.";

  const lightness = (0.58 - roastIndex * 0.36).toFixed(3);
  const chroma = (0.095 - roastIndex * 0.055).toFixed(3);
  const hue = (72 - roastIndex * 26).toFixed(1);
  const seamLightness = (0.72 - roastIndex * 0.42).toFixed(3);

  const origin = originId ? COFFEE_ORIGINS.find((o) => o.id === originId) : undefined;
  const offsets = origin?.flavorOffsets ?? {
    acidity: 0,
    sweetness: 0,
    body: 0,
    bitterness: 0,
    aroma: 0,
  };

  const acidity = clampMetric(86 - roastIndex * 60 + offsets.acidity);
  const sweetness = clampMetric(52 + Math.sin(roastIndex * Math.PI) * 34 + offsets.sweetness);
  const body = clampMetric(38 + roastIndex * 46 + offsets.body);
  const bitterness = clampMetric(18 + roastIndex * 68 + offsets.bitterness);
  const aroma = clampMetric(64 + Math.sin(roastIndex * Math.PI * 0.9) * 20 + offsets.aroma);

  return {
    level,
    stageNote,
    isFirstCrack,
    isSecondCrack,
    beanColor: `oklch(${lightness} ${chroma} ${hue})`,
    seamColor: `oklch(${seamLightness} 0.04 60)`,
    oilSheen: roastIndex > 0.65 ? Number(((roastIndex - 0.65) * 1.4).toFixed(2)) : 0,
    radar: [
      { metric: "Acidity", value: acidity },
      { metric: "Sweetness", value: sweetness },
      { metric: "Body", value: body },
      { metric: "Bitterness", value: bitterness },
      { metric: "Aroma", value: aroma },
    ],
  };
}

export function generateLotCode(
  originId: CoffeeOrigin["id"],
  processId: PostHarvestId,
  roastLevel: RoastProfile["level"],
): string {
  const originCode: Record<CoffeeOrigin["id"], string> = {
    temanggung: "TMG",
    dieng: "DNG",
    muria: "MRA",
    kelir: "KLR",
    lawu: "LWU",
  };
  const procCode: Record<PostHarvestId, string> = {
    "full-wash": "FW",
    honey: "HN",
    natural: "NT",
  };
  const roastCode = roastLevel === "Light Roast" ? "LT" : roastLevel === "Medium Roast" ? "MD" : "DK";
  return `JTG-${originCode[originId]}-${procCode[processId]}-${roastCode}-26`;
}

export function calculateWaterMl(coffeeGrams: number, ratio: number): number {
  if (!Number.isFinite(coffeeGrams) || !Number.isFinite(ratio) || coffeeGrams <= 0 || ratio <= 0) {
    return 0;
  }
  return Math.round(coffeeGrams * ratio);
}

export function matchCoffeeFromQuiz(selectedOptionIndices: number[]): {
  origin: CoffeeOrigin;
  brewMethod: BrewMethod;
} {
  const totals: Record<CoffeeOrigin["id"], number> = {
    temanggung: 0,
    dieng: 0,
    muria: 0,
    kelir: 0,
    lawu: 0,
  };
  let brewHint: BrewMethodId | undefined;

  QUIZ_QUESTIONS.forEach((question, qIndex) => {
    const chosenIdx = selectedOptionIndices[qIndex];
    if (chosenIdx === undefined) return;
    const option = question.options[chosenIdx];
    if (!option) return;
    (Object.keys(totals) as CoffeeOrigin["id"][]).forEach((originId) => {
      totals[originId] += option.scores[originId];
    });
    if (option.brewHint) brewHint = option.brewHint;
  });

  let bestOrigin = COFFEE_ORIGINS[0]!;
  let bestScore = -1;
  for (const origin of COFFEE_ORIGINS) {
    if (totals[origin.id] > bestScore) {
      bestScore = totals[origin.id];
      bestOrigin = origin;
    }
  }

  const targetBrewId = brewHint ?? bestOrigin.recommendedBrew;
  const brewMethod = BREW_METHODS.find((m) => m.id === targetBrewId) ?? BREW_METHODS[0]!;
  return { origin: bestOrigin, brewMethod };
}