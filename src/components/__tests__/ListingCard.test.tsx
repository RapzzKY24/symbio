import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import ListingCard from "../ListingCard";
import { listings } from "../../data/mock";
import { formatPrice } from "../../lib/format";

describe("ListingCard", () => {
  it("renders image, category badge, title, company, price and /kg", async () => {
    const listing = listings[0];
    const { getByText } = await render(<ListingCard listing={listing} />);
    expect(getByText(listing.category)).toBeTruthy();
    expect(getByText(listing.title)).toBeTruthy();
    expect(getByText(listing.company)).toBeTruthy();
    expect(getByText(formatPrice(listing.pricePerKg))).toBeTruthy();
    expect(getByText("/ kg")).toBeTruthy();
  });

  it("fires onPress when pressed", async () => {
    const onPress = jest.fn();
    const { getByText } = await render(<ListingCard listing={listings[0]} onPress={onPress} />);
    await fireEvent.press(getByText(listings[0].title));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
