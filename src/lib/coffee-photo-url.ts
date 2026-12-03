interface PhotoAsset {
  url: string;
  original_filename: string;
}

// Source exports can serve bundled photos without Lovable's asset middleware.
export function coffeePhotoUrl(
  asset: PhotoAsset,
  imageBase: string | undefined = import.meta.env['VITE_COFFEE_IMAGE_BASE'],
): string {
  const base = imageBase?.trim().replace(/\/+$/, "");
  return base ? `${base}/${encodeURIComponent(asset.original_filename)}` : asset.url;
}