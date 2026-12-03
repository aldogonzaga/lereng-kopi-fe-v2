# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Foto pada ZIP lokal

ZIP lokal Lereng Kopi menyertakan 16 foto dalam `public/images` dan pengaturan
`.env.local` berisi `VITE_COFFEE_IMAGE_BASE=/images`. Ekstrak seluruh isi ZIP,
termasuk file tersembunyi, lalu jalankan `npm install` dan `npm run dev` dari
folder yang berisi `package.json`. Buka alamat yang muncul di terminal, bukan
file HTML secara langsung. Foto tidak membutuhkan layanan Lovable atau koneksi
internet setelah proyek terpasang; font Google tetap membutuhkan internet.

Jika `.env.local` tidak ikut diekstrak, buat file tersebut dengan isi:

```dotenv
VITE_COFFEE_IMAGE_BASE=/images
```

Di pratinjau Lovable, biarkan pengaturan tersebut tidak terisi agar foto tetap
diambil dari Lovable Assets. Salinan source dari repositori saja tidak memuat
foto lokal; gunakan ZIP lokal yang sudah menyertakan `public/images`.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
