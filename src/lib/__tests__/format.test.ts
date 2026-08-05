import { formatPrice, formatNumber, formatCompact } from "../format";

describe("formatPrice", () => {
  it("formats rupiah with no decimals", () => {
    expect(formatPrice(4800)).toBe("Rp 4.800");
    expect(formatPrice(21500000)).toBe("Rp 21.500.000");
  });
});

describe("formatNumber", () => {
  it("formats thousand separators", () => {
    expect(formatNumber(2400)).toBe("2.400");
  });
});

describe("formatCompact", () => {
  it("formats thousands compactly", () => {
    expect(formatCompact(2400)).toBe("2.4k");
    expect(formatCompact(890)).toBe("890");
  });
});
