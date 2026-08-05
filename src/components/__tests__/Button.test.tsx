import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import Button from "../Button";
import { fonts } from "../../theme";

describe("Button", () => {
  it("renders label with primary styling", async () => {
    const { getByText } = await render(<Button label="Masuk" onPress={() => {}} />);
    const label = getByText("Masuk");
    expect(label).toBeTruthy();
    expect(label.props.style[0].fontFamily).toBe(fonts.semibold);
  });

  it("fires onPress", async () => {
    const onPress = jest.fn();
    const { getByText } = await render(<Button label="Masuk" onPress={onPress} />);
    await fireEvent.press(getByText("Masuk"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});