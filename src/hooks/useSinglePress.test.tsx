import React from "react"
import { Text, Pressable } from "react-native"
import { render, fireEvent, act } from "@testing-library/react-native"
import { useSinglePress } from "./useSinglePress"

const Harness = ({
  delay = 800,
  onCall,
}: {
  delay?: number
  onCall: (() => void) | (() => Promise<void>)
}) => {
  const { disabled, handlePress } = useSinglePress(delay)

  return (
    <>
      <Pressable
        accessibilityRole="button"
        onPress={() => handlePress(onCall)}
      >
        <Text>press</Text>
      </Pressable>
      <Text accessibilityLabel="disabled">{String(disabled)}</Text>
    </>
  )
}

describe("useSinglePress", () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.clearAllTimers()
    jest.useRealTimers()
    jest.resetAllMocks()
  })

  test("first press runs the callback", () => {
    const onCall = jest.fn()
    const screen = render(<Harness onCall={onCall} />)

    fireEvent.press(screen.getByRole("button"))

    expect(onCall).toHaveBeenCalledTimes(1)
  })

  test("second press during delay is ignored", () => {
    const onCall = jest.fn()
    const screen = render(<Harness onCall={onCall} delay={800} />)

    fireEvent.press(screen.getByRole("button"))
    fireEvent.press(screen.getByRole("button"))

    expect(onCall).toHaveBeenCalledTimes(1)
  })

  test("after delay, press works again", () => {
    const onCall = jest.fn()
    const screen = render(<Harness onCall={onCall} delay={800} />)

    fireEvent.press(screen.getByRole("button"))
    fireEvent.press(screen.getByRole("button"))
    expect(onCall).toHaveBeenCalledTimes(1)

    act(() => {
      jest.advanceTimersByTime(800)
    })

    fireEvent.press(screen.getByRole("button"))
    expect(onCall).toHaveBeenCalledTimes(2)
  })

  test("works when callback returns a Promise (still locked during delay)", async () => {
    const onCall = jest.fn(async () => {
      return Promise.resolve()
    })

    const screen = render(<Harness onCall={onCall} delay={800} />)

    fireEvent.press(screen.getByRole("button"))
    fireEvent.press(screen.getByRole("button"))

    expect(onCall).toHaveBeenCalledTimes(1)

    act(() => {
      jest.advanceTimersByTime(800)
    })

    fireEvent.press(screen.getByRole("button"))
    expect(onCall).toHaveBeenCalledTimes(2)
  })
})
