import { describe, expect, it } from "vitest";
import { coffeePhotoUrl } from "@/lib/coffee-photo-url";

const asset = {
  url: "/__l5e/assets-v1/example/origin-dieng.jpg",
  original_filename: "origin-dieng.jpg",
};

describe("portable coffee photos", () => {
  it("serves bundled photos by default so Vercel and local hosting need no configuration", () => {
    expect(coffeePhotoUrl(asset)).toBe("/images/origin-dieng.jpg");
  });

  it("normalizes a configured images directory", () => {
    expect(coffeePhotoUrl(asset, "/images")).toBe("/images/origin-dieng.jpg");
    expect(coffeePhotoUrl(asset, "/images/")).toBe("/images/origin-dieng.jpg");
  });

  it("preserves Lovable asset URLs when local photos are explicitly disabled", () => {
    expect(coffeePhotoUrl(asset, "")).toBe(asset.url);
  });
});