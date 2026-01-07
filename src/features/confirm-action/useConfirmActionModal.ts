import { useState, useCallback } from "react"

/**
 * Manages success and error modal states for confirm action flows.
 * The confirmation modal visibility is controlled by the parent component.
 */
export const useConfirmActionModal = () => {
  const [isSuccessVisible, setIsSuccessVisible] = useState(false)
  const [isErrorVisible, setIsErrorVisible] = useState(false)

  const closeSuccess = useCallback(() => {
    setIsSuccessVisible(false)
  }, [])

  const closeError = useCallback(() => {
    setIsErrorVisible(false)
  }, [])

  const run = useCallback(
    async (action: () => Promise<void>) => {
      setIsSuccessVisible(false)
      setIsErrorVisible(false)

      try {
        await action()
        setIsSuccessVisible(true)
      } catch {
        setIsErrorVisible(true)
      }
    },
    [],
  )

  return {
    isSuccessVisible,
    isErrorVisible,
    closeSuccess,
    closeError,
    run,
  }
}
