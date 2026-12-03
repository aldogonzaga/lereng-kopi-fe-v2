import { describe, expect, it } from "vitest";
import {
  BREW_METHODS,
  calculateRoastProfile,
  calculateWaterMl,
  generateLotCode,
  matchCoffeeFromQuiz,
} from "@/data/coffee-data";
import { getStageFromScroll } from "@/components/SeedToCupTracker";

describe("coffee simulator domain logic", () => {
  it("calculates brewing water from ratio (15g at 1:15 = 225ml)", () => {
    expect(calculateWaterMl(15, 15)).toBe(225);
    expect(calculateWaterMl(20, 14)).toBe(280);
    expect(calculateWaterMl(0, 15)).toBe(0);
    expect(calculateWaterMl(-10, 15)).toBe(0);
  });

  it("shifts acidity down and bitterness up from Light to Dark roast and flags first crack", () => {
    const light = calculateRoastProfile(188, 8);
    const crack = calculateRoastProfile(201, 10);
    const dark = calculateRoastProfile(225, 14);

    expect(light.level).toBe("Light Roast");
    expect(crack.isFirstCrack).toBe(true);
    expect(dark.level).toBe("Dark Roast");
    expect(dark.isSecondCrack).toBe(true);

    const lightAcidity = light.radar.find((r) => r.metric === "Acidity")?.value ?? 0;
    const darkAcidity = dark.radar.find((r) => r.metric === "Acidity")?.value ?? 0;
    const lightBitter = light.radar.find((r) => r.metric === "Bitterness")?.value ?? 0;
    const darkBitter = dark.radar.find((r) => r.metric === "Bitterness")?.value ?? 0;

    expect(lightAcidity).toBeGreaterThan(darkAcidity);
    expect(darkBitter).toBeGreaterThan(lightBitter);
    expect(crack.radar.map((r) => r.metric)).toEqual([
      "Acidity",
      "Sweetness",
      "Body",
      "Bitterness",
      "Aroma",
    ]);
  });

  it("shifts 5-axis flavor profile dynamically by Central Java origin", () => {
    const dieng = calculateRoastProfile(201, 10, "dieng");
    const muria = calculateRoastProfile(201, 10, "muria");

    const diengAcidity = dieng.radar.find((r) => r.metric === "Acidity")?.value ?? 0;
    const muriaAcidity = muria.radar.find((r) => r.metric === "Acidity")?.value ?? 0;
    const diengBody = dieng.radar.find((r) => r.metric === "Body")?.value ?? 0;
    const muriaBody = muria.radar.find((r) => r.metric === "Body")?.value ?? 0;

    expect(diengAcidity).toBeGreaterThan(muriaAcidity);
    expect(muriaBody).toBeGreaterThan(diengBody);
  });

  it("includes Kopi Kothok as a traditional Javanese brew method and generates traceability lot codes", () => {
    const kothok = BREW_METHODS.find((m) => m.id === "kothok");
    expect(kothok?.tradition).toBe("tradisional");
    expect(generateLotCode("dieng", "honey", "Medium Roast")).toBe("JTG-DNG-HN-MD-26");
    expect(getStageFromScroll(0)).toBe("highland");
    expect(getStageFromScroll(30)).toBe("parchment");
    expect(getStageFromScroll(60)).toBe("roast");
    expect(getStageFromScroll(100)).toBe("espresso");
  });
  it("matches high-acidity manual drinkers to Dieng/Lawu V60 and bold milk drinkers to Muria/Temanggung", () => {
    const brightMatch = matchCoffeeFromQuiz([0, 0, 0, 0]);
    expect(["dieng", "lawu"]).toContain(brightMatch.origin.id);
    expect(brightMatch.brewMethod.id).toBe("v60");

    const boldMatch = matchCoffeeFromQuiz([2, 2, 1, 2]);
    expect(["muria", "temanggung"]).toContain(boldMatch.origin.id);
    expect(boldMatch.brewMethod.id).toBe("moka-pot");
  });
});