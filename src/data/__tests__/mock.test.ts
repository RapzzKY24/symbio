import { listings, categories, chats, matches } from "../mock";

describe("mock data", () => {
  it("categories match the 5 design categories", () => {
    expect(categories.map((c) => c.name)).toEqual([
      "Plastik",
      "Logam",
      "Kertas",
      "B3",
      "Elektronik",
    ]);
  });

  it("listings have required fields and at least 3 items", () => {
    expect(listings.length).toBeGreaterThanOrEqual(3);
    for (const l of listings) {
      expect(l).toHaveProperty("id");
      expect(l).toHaveProperty("title");
      expect(l).toHaveProperty("pricePerKg");
      expect(typeof l.pricePerKg).toBe("number");
    }
  });

  it("chats and matches are non-empty arrays", () => {
    expect(chats.length).toBeGreaterThan(0);
    expect(matches.length).toBeGreaterThan(0);
  });
});
