import React from "react"
import { Text, View, StyleSheet, TextStyle, ViewStyle } from "react-native"
import {
  Colors,
  Spacing,
  Typography,
} from "../../design/design-tokens"
import { SinglePressButton } from "../components/SinglePressButton"

interface ModalTitleProps {
  title: string
  style?: TextStyle
}

/**
 * Modal title with consistent typography styling.
 */
export const ModalTitle: React.FC<ModalTitleProps> = ({ title, style }) => {
  return <Text style={[styles.title, style]}>{title}</Text>
}

interface ModalBodyProps {
  children: React.ReactNode
  style?: ViewStyle
}

/**
 * Modal body container with consistent spacing.
 */
export const ModalBody: React.FC<ModalBodyProps> = ({ children, style }) => {
  return <View style={[styles.body, style]}>{children}</View>
}

interface CenteredTextProps {
  children: React.ReactNode
  style?: TextStyle
}

/**
 * Centered text component for modal content.
 */
export const CenteredText: React.FC<CenteredTextProps> = ({
  children,
  style,
}) => {
  return <Text style={[styles.centeredText, style]}>{children}</Text>
}

interface ModalButtonProps {
  title: string
  onPress: (() => void) | (() => Promise<void>)
  variant?: "primary" | "secondary" | "danger"
  disabled?: boolean
  isLoading?: boolean
}

// Stable style objects to avoid re-creation on each render
const variantButtonStyles: Record<"primary" | "danger", ViewStyle> = {
  primary: { backgroundColor: Colors.primary },
  danger: { backgroundColor: Colors.error },
}

const variantTextStyles: Record<"primary" | "danger", TextStyle> = {
  primary: { color: Colors.white },
  danger: { color: Colors.white },
}

/**
 * Modal button that wraps SinglePressButton with variant-based styling.
 */
export const ModalButton: React.FC<ModalButtonProps> = ({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  isLoading = false,
}) => {
  const isSecondary = variant === "secondary"
  const buttonStyle = isSecondary
    ? undefined
    : variantButtonStyles[variant as "primary" | "danger"]
  const textStyle = isSecondary
    ? undefined
    : variantTextStyles[variant as "primary" | "danger"]

  return (
    <SinglePressButton
      label={title}
      onPress={onPress}
      disabled={disabled}
      isLoading={isLoading}
      style={buttonStyle}
      textStyle={textStyle}
      variant={isSecondary ? "secondary" : "primary"}
    />
  )
}

const styles = StyleSheet.create({
  title: {
    fontSize: Typography.fontSize["2xl"],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text.primary,
    marginBottom: Spacing.md,
    textAlign: "center",
  },
  body: {
    marginBottom: Spacing.lg,
  },
  centeredText: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.primary,
    textAlign: "center",
    lineHeight: Typography.lineHeight.relaxed * Typography.fontSize.base,
  },
})
