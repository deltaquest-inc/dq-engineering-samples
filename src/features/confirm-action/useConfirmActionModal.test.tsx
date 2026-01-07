import React from "react"
import { Text, Pressable } from "react-native"
import { render, fireEvent, waitFor } from "@testing-library/react-native"
import { useConfirmActionModal } from "./useConfirmActionModal"

const Harness = ({ action }: { action: () => Promise<void> }) => {
  const { isSuccessVisible, isErrorVisible, run, closeSuccess, closeError } =
    useConfirmActionModal()

  return (
    <>
      <Pressable accessibilityRole="button" onPress={() => run(action)}>
        <Text>run</Text>
      </Pressable>

      <Pressable accessibilityRole="button" onPress={closeSuccess}>
        <Text>closeSuccess</Text>
      </Pressable>

      <Pressable accessibilityRole="button" onPress={closeError}>
        <Text>closeError</Text>
      </Pressable>

      <Text accessibilityLabel="success">{String(isSuccessVisible)}</Text>
      <Text accessibilityLabel="error">{String(isErrorVisible)}</Text>
    </>
  )
}

describe("useConfirmActionModal", () => {
  test("resolved action shows success", async () => {
    const action = jest.fn(async () => Promise.resolve())
    const screen = render(<Harness action={action} />)

    fireEvent.press(screen.getByText("run"))

    await waitFor(() => {
      expect(screen.getByLabelText("success").props.children).toBe("true")
    })
    expect(screen.getByLabelText("error").props.children).toBe("false")
  })

  test("rejected action shows error", async () => {
    const action = jest.fn(async () => {
      throw new Error("boom")
    })
    const screen = render(<Harness action={action} />)

    fireEvent.press(screen.getByText("run"))

    await waitFor(() => {
      expect(screen.getByLabelText("error").props.children).toBe("true")
    })
    expect(screen.getByLabelText("success").props.children).toBe("false")
  })

  test("closeSuccess/closeError reset flags", async () => {
    const action = jest.fn(async () => Promise.resolve())
    const screen = render(<Harness action={action} />)

    fireEvent.press(screen.getByText("run"))

    await waitFor(() => {
      expect(screen.getByLabelText("success").props.children).toBe("true")
    })

    fireEvent.press(screen.getByText("closeSuccess"))
    expect(screen.getByLabelText("success").props.children).toBe("false")

    // trigger error
    const errorAction = jest.fn(async () => {
      throw new Error("nope")
    })
    screen.rerender(<Harness action={errorAction} />)

    fireEvent.press(screen.getByText("run"))
    await waitFor(() => {
      expect(screen.getByLabelText("error").props.children).toBe("true")
    })

    fireEvent.press(screen.getByText("closeError"))
    expect(screen.getByLabelText("error").props.children).toBe("false")
  })
})
