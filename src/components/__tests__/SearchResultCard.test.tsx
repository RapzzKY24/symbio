import React from "react";
import { render } from "@testing-library/react-native";
import SearchResultCard from "../SearchResultCard";
import { searchResults } from "../../data/mock";

describe("SearchResultCard", () => {
  it("renders image, name, supplier, rating, reviews and distance", async () => {
    const result = searchResults[0];
    const { getByText } = await render(<SearchResultCard result={result} />);
    expect(getByText(result.title)).toBeTruthy();
    expect(getByText(result.company)).toBeTruthy();
    expect(getByText(String(result.rating))).toBeTruthy();
    expect(getByText(`· ${result.reviewCount} penilaian`)).toBeTruthy();
    expect(getByText(`${result.distanceKm} km`)).toBeTruthy();
  });

  it("renders price and CO2 badge", async () => {
    const result = searchResults[0];
    const { getByText } = await render(<SearchResultCard result={result} />);
    expect(getByText(`Rp ${result.pricePerKg}`)).toBeTruthy();
    expect(getByText(result.badge)).toBeTruthy();
  });
});
