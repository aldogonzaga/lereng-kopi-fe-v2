import { describe, expect, it } from "vitest";
import { coffeePhotoUrl } from "@/lib/coffee-photo-url";

const asset = {
  url: "/__l5e/assets-v1/example/origin-dieng.jpg",
  original_filename: "origin-dieng.jpg",
};

describe("portable coffee photos", () => {
  it("serves bundled photos from the local export's images directory", () => {
    expect(coffeePhotoUrl(asset, "/images")).toBe("/images/origin-dieng.jpg");
    expect(coffeePhotoUrl(asset, "/images/")).toBe("/images/origin-dieng.jpg");
  });

  it("preserves Lovable asset URLs when no local directory is configured", () => {
    expect(coffeePhotoUrl(asset, "")).toBe(asset.url);
  });
});