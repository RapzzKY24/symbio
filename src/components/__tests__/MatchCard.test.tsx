import React from "react";
import { render } from "@testing-library/react-native";
import MatchCard from "../MatchCard";
import { matches } from "../../data/mock";

describe("MatchCard", () => {
  it("renders name, type • city and percent", async () => {
    const match = matches[0];
    const { getByText, getAllByText } = await render(<MatchCard match={match} />);
    expect(getByText(match.name)).toBeTruthy();
    expect(getByText(`${match.type} • ${match.city}`)).toBeTruthy();
    expect(getAllByText(`${match.percent}%`).length).toBe(2);
  });

  it("renders distance and kecocokan metrics", async () => {
    const match = matches[0];
    const { getByText } = await render(<MatchCard match={match} />);
    expect(getByText("Jarak")).toBeTruthy();
    expect(getByText(match.distanceKm)).toBeTruthy();
    expect(getByText("Kecocokan")).toBeTruthy();
    expect(getByText(`Kecocokan ${match.percent}%`)).toBeTruthy();
  });
});
