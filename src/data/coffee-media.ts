import brewModernV60 from "@/assets/brew-modern-v60.jpg.asset.json";
import brewTraditionalTubruk from "@/assets/brew-traditional-tubruk.jpg.asset.json";
import harvestCherries from "@/assets/harvest-cherries.jpg.asset.json";
import heritagePeaberry from "@/assets/heritage-peaberry.jpg.asset.json";
import heroJateng from "@/assets/hero-jateng-coffee.jpg.asset.json";
import originDieng from "@/assets/origin-dieng.jpg.asset.json";
import originKelir from "@/assets/origin-kelir.jpg.asset.json";
import originLawu from "@/assets/origin-lawu.jpg.asset.json";
import originMuria from "@/assets/origin-muria.jpg.asset.json";
import originTemanggung from "@/assets/origin-temanggung.jpg.asset.json";
import processFullwash from "@/assets/process-fullwash.jpg.asset.json";
import processHoney from "@/assets/process-honey.jpg.asset.json";
import processNatural from "@/assets/process-natural.jpg.asset.json";
import roastedBeansMacro from "@/assets/roasted-beans-macro.jpg.asset.json";
import roastingDrum from "@/assets/roasting-drum.jpg.asset.json";
import temanggungSunrise from "@/assets/temanggung-sunrise.jpg.asset.json";
import type { CoffeeOrigin, PostHarvestId } from "@/data/coffee-data";
import { coffeePhotoUrl } from "@/lib/coffee-photo-url";

export interface CoffeePhoto {
  url: string;
  alt: string;
  caption: string;
  tag: string;
}

export const HERO_PHOTO: CoffeePhoto = {
  url: coffeePhotoUrl(heroJateng),
  alt: "Perkebunan kopi lereng gunung Jawa Tengah dengan ceri kopi merah matang di pagi berkabut",
  caption: "Lereng Kopi Vulkanik Jawa Tengah",
  tag: "Jawa Tengah",
};

export const ORIGIN_PHOTOS: Record<CoffeeOrigin["id"], CoffeePhoto> = {
  temanggung: {
    url: coffeePhotoUrl(originTemanggung),
    alt: "Lahan perkebunan lereng Gunung Sindoro di Temanggung dengan hamparan tembakau dan vegetasi kopi",
    caption: "Lahan tumpang sari di lereng Gunung Sindoro, Temanggung",
    tag: "Sindoro–Sumbing",
  },
  dieng: {
    url: coffeePhotoUrl(originDieng),
    alt: "Lahan terasering pegunungan tinggi Dataran Tinggi Dieng di atas 1.500 mdpl",
    caption: "Terasering lahan tinggi berhawa dingin di Dataran Tinggi Dieng",
    tag: "Dataran Tinggi Dieng",
  },
  muria: {
    url: coffeePhotoUrl(originMuria),
    alt: "Bentang alam perbukitan hijau subur di kaki Gunung Muria, Kudus dan Jepara",
    caption: "Lereng hijau subur kawasan Robusta Gunung Muria",
    tag: "Gunung Muria",
  },
  kelir: {
    url: coffeePhotoUrl(originKelir),
    alt: "Panorama fajar dataran tinggi Ambarawa dan Pegunungan Kelir Jawa Tengah",
    caption: "Kawasan dataran tinggi bersejarah Ambarawa & Pegunungan Kelir",
    tag: "Ambarawa & Kelir",
  },
  lawu: {
    url: coffeePhotoUrl(originLawu),
    alt: "Matahari terbit di atas lautan awan dari kontur lereng Gunung Lawu",
    caption: "Cahaya fajar di ketinggian lereng Arabika Gunung Lawu",
    tag: "Gunung Lawu",
  },
};

export const PROCESS_PHOTOS: Record<PostHarvestId, CoffeePhoto> = {
  "full-wash": {
    url: coffeePhotoUrl(processFullwash),
    alt: "Bak fermentasi dan saluran pencucian biji kopi basah pada proses Full Wash",
    caption: "Bak fermentasi dan pencucian air bersih untuk profil rasa jernih",
    tag: "Full Wash",
  },
  honey: {
    url: coffeePhotoUrl(processHoney),
    alt: "Hamparan biji kopi berkulit gabah keemasan dijemur di atas meja para-para kayu",
    caption: "Penjemuran merata di atas para-para mempertahankan manis alami lendir buah",
    tag: "Honey Process",
  },
  natural: {
    url: coffeePhotoUrl(processNatural),
    alt: "Ceri kopi utuh berwarna merah dan gelap dijemur langsung di bawah matahari Nusantara",
    caption: "Penjemuran buah kopi utuh di bawah matahari hingga kering seperti kismis",
    tag: "Natural Process",
  },
};

export const EDITORIAL_PHOTOS = {
  temanggungSunrise: {
    url: coffeePhotoUrl(temanggungSunrise),
    alt: "Matahari terbit keemasan di Bukit Posong, lereng pegunungan Temanggung",
    caption: "Fajar di lereng vulkanik Temanggung",
    tag: "Lahan Vulkanik",
  },
  harvestCherries: {
    url: coffeePhotoUrl(harvestCherries),
    alt: "Buah ceri kopi merah matang bergerombol di dahan pohon kopi siap petik selektif",
    caption: "Ceri kopi merah matang sempurna siap petik selektif",
    tag: "Panen Petik Merah",
  },
  peaberry: {
    url: coffeePhotoUrl(heritagePeaberry),
    alt: "Foto makro biji Kopi Lanang atau peaberry berbentuk bulat utuh hasil sangrai",
    caption: "Bentuk bulat padat Kopi Lanang (peaberry) yang langka",
    tag: "Kopi Lanang",
  },
  roastedMacro: {
    url: coffeePhotoUrl(roastedBeansMacro),
    alt: "Biji kopi spesialti hasil sangrai medium hingga gelap dengan permukaan mengilap alami",
    caption: "Biji kopi normal belah dua hasil sangrai merata",
    tag: "Biji Sangrai",
  },
  roastingDrum: {
    url: coffeePhotoUrl(roastingDrum),
    alt: "Sendok pemeriksa sampel biji kopi pada drum mesin sangrai roastery",
    caption: "Pemantauan warna dan aroma biji langsung dari drum sangrai",
    tag: "Mesin Sangrai",
  },
  brewModern: {
    url: coffeePhotoUrl(brewModernV60),
    alt: "Barista menuangkan air panas dengan teko leher angsa ke alat seduh manual pour-over",
    caption: "Ekstraksi seduh manual presisi untuk karakter rasa bersih",
    tag: "Seduh Modern",
  },
  brewTraditional: {
    url: coffeePhotoUrl(brewTraditionalTubruk),
    alt: "Sajian Kopi Tubruk tradisional Jawa berwarna pekat dalam gelas kaca klasik di meja kayu",
    caption: "Kopi Tubruk khas Jawa dengan aroma pekat dan body tebal",
    tag: "Tradisional Jawa",
  },
} as const satisfies Record<string, CoffeePhoto>;

export const STORY_GALLERY = [
  { ...EDITORIAL_PHOTOS.temanggungSunrise, href: "#peta-origin", step: "01 · Lahan" },
  { ...EDITORIAL_PHOTOS.harvestCherries, href: "#pascapanen", step: "02 · Panen" },
  { ...EDITORIAL_PHOTOS.roastingDrum, href: "#roasting", step: "03 · Sangrai" },
  { ...EDITORIAL_PHOTOS.brewModern, href: "#asisten-seduh", step: "04 · Seduhan" },
] as const;