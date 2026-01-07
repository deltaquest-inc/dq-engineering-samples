import React from "react"
import { View, StyleSheet } from "react-native"
import { ModalContainer } from "../../ui/modal/ModalContainer"
import {
  ModalTitle,
  ModalBody,
  CenteredText,
  ModalButton,
} from "../../ui/modal/ModalComponents"
import { Spacing } from "../../design/design-tokens"
import { useConfirmActionModal } from "./useConfirmActionModal"

interface ConfirmActionModalProps {
  visible: boolean
  onRequestClose: () => void
  onConfirmAction: () => Promise<void>
  title?: string
  message?: string
  confirmLabel?: string
  cancelLabel?: string
  successTitle?: string
  successMessage?: string
  errorTitle?: string
  errorMessage?: string
  okLabel?: string
}

/**
 * Complete confirm action modal system that handles confirmation,
 * success, and error states. Uses useConfirmActionModal for state management.
 */
export const ConfirmActionModal: React.FC<ConfirmActionModalProps> = ({
  visible,
  onRequestClose,
  onConfirmAction,
  title = "Confirm Action",
  message = "Are you sure you want to proceed?",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  successTitle = "Success",
  successMessage = "Action completed successfully.",
  errorTitle = "Error",
  errorMessage = "An error occurred. Please try again.",
  okLabel = "OK",
}) => {
  const {
    isSuccessVisible,
    isErrorVisible,
    closeSuccess,
    closeError,
    run,
  } = useConfirmActionModal()

  const handleConfirm = async () => {
    onRequestClose() // Close confirm modal (parent-controlled)
    await run(onConfirmAction) // Execute action and show success/error
  }

  return (
    <>
      {/* Confirm Modal */}
      <ModalContainer visible={visible} onClose={onRequestClose}>
        <ModalTitle title={title} />
        <ModalBody>
          <CenteredText>{message}</CenteredText>
        </ModalBody>
        <View style={styles.buttonRow}>
          <View style={styles.buttonContainer}>
            <ModalButton
              title={cancelLabel}
              onPress={onRequestClose}
              variant="secondary"
            />
          </View>
          <View style={styles.buttonSpacer} />
          <View style={styles.buttonContainer}>
            <ModalButton
              title={confirmLabel}
              onPress={handleConfirm}
              variant="danger"
            />
          </View>
        </View>
      </ModalContainer>

      {/* Success Modal */}
      <ModalContainer visible={isSuccessVisible} onClose={closeSuccess}>
        <ModalTitle title={successTitle} />
        <ModalBody>
          <CenteredText>{successMessage}</CenteredText>
        </ModalBody>
        <View style={styles.singleButtonContainer}>
          <ModalButton
            title={okLabel}
            onPress={closeSuccess}
            variant="primary"
          />
        </View>
      </ModalContainer>

      {/* Error Modal */}
      <ModalContainer visible={isErrorVisible} onClose={closeError}>
        <ModalTitle title={errorTitle} />
        <ModalBody>
          <CenteredText>{errorMessage}</CenteredText>
        </ModalBody>
        <View style={styles.singleButtonContainer}>
          <ModalButton
            title={okLabel}
            onPress={closeError}
            variant="primary"
          />
        </View>
      </ModalContainer>
    </>
  )
}

const styles = StyleSheet.create({
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: Spacing.md,
  },
  buttonContainer: {
    flex: 1,
  },
  buttonSpacer: {
    width: Spacing.md,
  },
  singleButtonContainer: {
    marginTop: Spacing.md,
  },
})
