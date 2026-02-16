import Button from "@/components/Button";
import StepIndicator from "@/components/StepIndicator";
import SwapHeader from "@/components/SwapHeader";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { colors } from "../../../theme/colors";

export default function Fail() {
  const router = useRouter();

  return (
    <View style={styles.mainWrapper}>
      <SwapHeader title="SIM Swap Failed" showBack={false} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <StepIndicator total={6} current={6} />

        <View style={styles.content}>
          <View style={styles.errorCircle}>
            <MaterialIcons name="close" size={60} color="#fff" />
          </View>

          <Text style={styles.title}>SIM Swap Unsuccessful</Text>
          <Text style={styles.subtitle}>
            We were unable to complete your SIM swap request at this time.
          </Text>

          <View style={styles.errorCard}>
            <View style={styles.errorRow}>
              <MaterialIcons name="error-outline" size={20} color="#b71c1c" />
              <Text style={styles.errorText}>Identity verification failed</Text>
            </View>
            <Text style={styles.errorDescription}>
              The details provided do not match our records. Please ensure you
              are using the ID registered to this line.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button onPress={() => router.push("/swap")}>Retry SIM Swap</Button>

        <Pressable
          style={styles.outlineButton}
          onPress={() => {
            /* Add Phone Dialer Logic */
          }}
        >
          <Text style={styles.outlineButtonText}>Contact Support (100)</Text>
        </Pressable>

        <Pressable
          style={styles.homeLink}
          onPress={() => router.replace("/(tabs)")}
        >
          <Text style={styles.linkText}>Return to Home</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainWrapper: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  content: {
    alignItems: "center",
    marginTop: 20,
  },
  errorCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#e53935",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    shadowColor: "#e53935",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.textPrimary,
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    color: colors.textSecondary,
    marginTop: 8,
    marginBottom: 24,
    lineHeight: 22,
  },
  errorCard: {
    width: "100%",
    padding: 16,
    backgroundColor: "#fdecea",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#f5c6cb",
  },
  errorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  errorText: {
    color: "#b71c1c",
    fontWeight: "700",
    fontSize: 15,
  },
  errorDescription: {
    color: "#721c24",
    fontSize: 13,
    lineHeight: 18,
    paddingLeft: 28,
  },
  footer: {
    padding: 20,
    paddingBottom: 34,
    backgroundColor: colors.backgroundLight,
    gap: 12,
  },
  outlineButton: {
    height: 50,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  outlineButtonText: {
    color: colors.primary,
    fontWeight: "600",
    fontSize: 16,
  },
  homeLink: {
    alignItems: "center",
    marginTop: 8,
  },
  linkText: {
    color: colors.textSecondary,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
