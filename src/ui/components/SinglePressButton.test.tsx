import React from "react"
import { render, fireEvent, act } from "@testing-library/react-native"
import { SinglePressButton } from "./SinglePressButton"

describe("SinglePressButton", () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.clearAllTimers()
    jest.useRealTimers()
    jest.resetAllMocks()
  })

  test("renders label when not loading", () => {
    const onPress = jest.fn()
    const screen = render(<SinglePressButton label="Save" onPress={onPress} />)

    expect(screen.getByText("Save")).toBeTruthy()
  })

  test("renders loadingLabel when loading and sets accessibilityState.busy", () => {
    const onPress = jest.fn()
    const screen = render(
      <SinglePressButton
        label="Save"
        onPress={onPress}
        isLoading
        loadingLabel="Saving..."
      />,
    )

    expect(screen.getByText("Saving...")).toBeTruthy()

    const btn = screen.getByRole("button")
    expect(btn.props.accessibilityState).toMatchObject({
      busy: true,
      disabled: true,
    })
  })

  test("when disabled=true, pressing does not call onPress", () => {
    const onPress = jest.fn()
    const screen = render(
      <SinglePressButton label="Save" onPress={onPress} disabled />,
    )

    fireEvent.press(screen.getByRole("button"))
    expect(onPress).toHaveBeenCalledTimes(0)
  })

  test("rapid double press calls onPress only once (single-press lock)", () => {
    const onPress = jest.fn()
    const screen = render(<SinglePressButton label="Save" onPress={onPress} />)

    const btn = screen.getByRole("button")

    fireEvent.press(btn)
    fireEvent.press(btn)

    expect(onPress).toHaveBeenCalledTimes(1)

    act(() => {
      jest.advanceTimersByTime(800)
    })

    fireEvent.press(btn)
    expect(onPress).toHaveBeenCalledTimes(2)
  })
})
