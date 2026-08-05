import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import TabBar from "../TabBar";

describe("TabBar", () => {
  it("renders all 5 tabs", async () => {
    const { getByText } = await render(<TabBar active="home" onPress={() => {}} />);
    for (const label of ["Beranda", "Jelajah", "Terbit", "Pesan", "Profil"]) {
      expect(getByText(label)).toBeTruthy();
    }
  });

  it("fires onPress with tab key", async () => {
    const onPress = jest.fn();
    const { getByText } = await render(<TabBar active="home" onPress={onPress} />);
    await fireEvent.press(getByText("Jelajah"));
    expect(onPress).toHaveBeenCalledWith("discover");
  });
});
