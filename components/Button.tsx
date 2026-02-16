import { useRouter } from "expo-router";
import React, { ReactNode, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { colors } from "../theme/colors";

interface ButtonProps {
  children: ReactNode;
  onPress?: () => Promise<void> | void;
  href?: any;
  variant?: "primary" | "outline";
  loading?: boolean;
  disabled?: boolean;
}

export default function Button({
  children,
  onPress,
  href,
  variant = "primary",
  loading = false,
  disabled = false,
}: ButtonProps) {
  const router = useRouter();
  const [internalLoading, setInternalLoading] = useState(false);

  const isDisabled = disabled || loading || internalLoading;

  async function handlePress() {
    if (isDisabled) return;

    if (onPress) {
      try {
        setInternalLoading(true);
        await onPress();
      } finally {
        setInternalLoading(false);
      }
    }

    if (href) {
      if (
        href.startsWith("tel:") ||
        href.startsWith("mailto:") ||
        href.startsWith("http")
      ) {
        Linking.openURL(href);
      } else {
        router.push(href);
      }
    }
  }

  return (
    <Pressable
      onPress={handlePress}
      disabled={isDisabled}
      style={[
        styles.base,
        variant === "primary" ? styles.primary : styles.outline,
        isDisabled && styles.disabled,
      ]}
    >
      {loading || internalLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color="#fff" size="small" />
          <Text style={styles.loadingText}>Processing...</Text>
        </View>
      ) : (
        <Text
          style={[
            styles.text,
            variant === "outline" && { color: colors.primary },
          ]}
        >
          {children}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: {
    backgroundColor: colors.primary,
  },
  outline: {
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: "transparent",
  },
  disabled: {
    opacity: 0.6,
  },
  text: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  loadingText: {
    color: "#fff",
    marginLeft: 8,
    fontWeight: "600",
  },
});
