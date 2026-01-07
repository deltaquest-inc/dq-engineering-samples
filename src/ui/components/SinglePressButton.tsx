import React from "react"
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
  StyleSheet,
} from "react-native"
import { Colors, Spacing, ItemLayout, Typography, BorderRadius, Opacity } from "../../design/design-tokens"
import { useSinglePress } from "../../hooks/useSinglePress"

interface SinglePressButtonProps {
  label: string
  onPress: (() => void) | (() => Promise<void>)
  delay?: number
  isLoading?: boolean
  disabled?: boolean
  style?: ViewStyle
  textStyle?: TextStyle
  indicatorColor?: string
  loadingLabel?: string
  variant?: "primary" | "secondary"
}

/**
 * Button component that prevents rapid double-presses and provides
 * loading/disabled feedback. Styled with design tokens for consistency.
 */
export const SinglePressButton: React.FC<SinglePressButtonProps> = ({
  label,
  onPress,
  delay = 800,
  isLoading = false,
  disabled: externallyDisabled = false,
  style,
  textStyle,
  indicatorColor = Colors.white,
  loadingLabel = "Loading...",
  variant = "primary",
}) => {
  const { disabled, handlePress } = useSinglePress(delay)
  const isButtonDisabled = disabled || externallyDisabled || isLoading

  const buttonStyle = variant === "primary" ? styles.primaryButton : styles.secondaryButton
  const textStyleBase = variant === "primary" ? styles.primaryButtonText : styles.secondaryButtonText

  return (
    <TouchableOpacity
      onPress={() => handlePress(onPress)}
      disabled={isButtonDisabled}
      style={[
        buttonStyle,
        isButtonDisabled && styles.disabledOpacity,
        style,
      ]}
      activeOpacity={Opacity.active}
      accessibilityRole="button"
      accessibilityLabel={isLoading ? loadingLabel : label}
      accessibilityState={{ disabled: isButtonDisabled, busy: isLoading }}
    >
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color={indicatorColor} size="small" />
          <Text style={[textStyleBase, textStyle]}>{loadingLabel}</Text>
        </View>
      ) : (
        <Text style={[textStyleBase, textStyle]}>{label}</Text>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  primaryButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.base,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    minHeight: ItemLayout.minTap,
  },
  secondaryButton: {
    backgroundColor: Colors.gray[200],
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.base,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.border.secondary,
    minHeight: ItemLayout.minTap,
  },
  primaryButtonText: {
    color: Colors.white,
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.bold,
    textAlign: "center",
  },
  secondaryButtonText: {
    color: Colors.text.primary,
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.bold,
    textAlign: "center",
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
  },
  disabledOpacity: {
    opacity: Opacity.disabled,
  },
})
