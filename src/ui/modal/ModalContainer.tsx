import React from "react"
import {
  Modal,
  View,
  TouchableWithoutFeedback,
  StyleSheet,
  ViewStyle,
  ModalProps,
} from "react-native"
import {
  Colors,
  Spacing,
  BorderRadius,
  Shadows,
  ZIndex,
  Layout,
} from "../../design/design-tokens"

interface ModalContainerProps {
  visible: boolean
  onClose: () => void
  children: React.ReactNode
  closeOnBackdropPress?: boolean
  overlayStyle?: ViewStyle
  containerStyle?: ViewStyle
  modalProps?: Partial<ModalProps>
}

/**
 * Modal container with backdrop overlay and centered card layout.
 * Wraps React Native Modal with consistent styling and behavior.
 */
export const ModalContainer: React.FC<ModalContainerProps> = ({
  visible,
  onClose,
  children,
  closeOnBackdropPress = true,
  overlayStyle,
  containerStyle,
  modalProps,
}) => {
  const handleBackdropPress = () => {
    if (closeOnBackdropPress) {
      onClose()
    }
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      {...modalProps}
    >
      <TouchableWithoutFeedback onPress={handleBackdropPress}>
        <View style={[styles.overlay, overlayStyle]}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View
              style={[styles.container, containerStyle]}
              accessibilityViewIsModal
            >
              {children}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Colors.overlay.medium,
    justifyContent: "center",
    alignItems: "center",
    zIndex: ZIndex.modalBackdrop,
  },
  container: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius["3xl"],
    padding: Spacing.xl,
    minWidth: Layout.modal.minWidth,
    maxWidth: "90%",
    ...Shadows.lg,
    zIndex: ZIndex.modal,
  },
})
