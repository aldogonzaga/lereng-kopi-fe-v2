interface PhotoAsset {
  url: string;
  original_filename: string;
}

// Bundled photos work on local and third-party hosting without Lovable middleware.
export function coffeePhotoUrl(
  asset: PhotoAsset,
  imageBase: string | undefined = import.meta.env['VITE_COFFEE_IMAGE_BASE'] ?? "/images",
): string {
  const base = imageBase?.trim().replace(/\/+$/, "");
  return base ? `${base}/${encodeURIComponent(asset.original_filename)}` : asset.url;
}