import { useCallback, useEffect, useRef, useState } from "react"

/**
 * Prevents rapid double-taps by disabling a button for a short delay after press.
 */
export const useSinglePress = (delay = 800) => {
  const [disabled, setDisabled] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    // Cleanup on unmount. Guarantees we never leave a dangling timeout behind.
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  // Wrap the provided callback with single-press protection.
  const handlePress = useCallback(
    async (callback: (() => void) | (() => Promise<void>)) => {
      if (disabled) return
      // Lock immediately to avoid race conditions with rapid taps.
      setDisabled(true)

      try {
        await callback()
      } finally {
        // Reset the cooldown timer (defensive) and start a fresh lock window.
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }
        timeoutRef.current = setTimeout(() => setDisabled(false), delay)
      }
    },
    [disabled, delay],
  )

  return { disabled, handlePress }
}
