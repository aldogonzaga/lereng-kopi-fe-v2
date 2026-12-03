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

## Foto lokal dan deployment

Lereng Kopi menyertakan 16 foto dalam `public/images`. Secara bawaan, semua foto
dimuat dari `/images`, sehingga tampil di localhost, Vercel, dan hosting statis
lain tanpa layanan Lovable atau pengaturan environment tambahan.

Ekstrak seluruh isi ZIP, lalu jalankan `npm install` dan `npm run dev` dari folder
yang berisi `package.json`. Buka alamat yang muncul di terminal, bukan file HTML
secara langsung. Font Google tetap membutuhkan koneksi internet.

Untuk deployment Vercel, pastikan folder `public/images` ikut terunggah atau
tersimpan di repositori, kemudian deploy ulang. Tidak perlu membuat `.env.local`.
Jika ingin memakai direktori foto lain, atur `VITE_COFFEE_IMAGE_BASE` ke path atau
URL dasar tersebut saat build.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
