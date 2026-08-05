import React from "react";
import { render } from "@testing-library/react-native";
import MyListingCard from "../MyListingCard";
import { myListings } from "../../data/mock";

describe("MyListingCard", () => {
  it("renders title, price and views", async () => {
    const item = myListings[0];
    const { getByText } = await render(<MyListingCard item={item} />);
    expect(getByText(item.title)).toBeTruthy();
    expect(getByText(item.price)).toBeTruthy();
    expect(getByText(item.views)).toBeTruthy();
  });
});
