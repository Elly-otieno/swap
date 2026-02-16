import BiometricVisual from "@/components/BiometricVisual";
import Button from "@/components/Button";
import InstructionItem from "@/components/InstructionItem";
import StepIndicator from "@/components/StepIndicator";
import SwapHeader from "@/components/SwapHeader";
import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { colors } from "../../../theme/colors";

const VerificationScreen: React.FC = () => {
  return (
    <View style={styles.mainWrapper}>
      <SwapHeader
        title="Identity Verification"
        showBack
        onHelp={() => alert("Proceed to scan your face.")}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <StepIndicator total={6} current={3} />

        <Text style={styles.title}>Verify Your Identity</Text>

        <BiometricVisual />

        <View style={styles.instructionsContainer}>
          <InstructionItem icon="light-mode" text="Find good lighting" />
          <InstructionItem icon="visibility" text="Remove glasses and hats" />
          <InstructionItem
            icon="center-focus-strong"
            text="Keep your face centered"
          />
        </View>

        <View style={styles.infoBox}>
          <MaterialIcons
            name="verified-user"
            size={20}
            color={colors.primary}
            style={{ marginTop: 2 }}
          />
          <Text style={styles.infoText}>
            Your biometric data is never stored — only a secure proof is used
            for identity verification.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button>Start Face Scan</Button>
        <Text style={styles.footerText}>This will take about 10 seconds</Text>
      </View>
    </View>
  );
};

export default VerificationScreen;

const styles = StyleSheet.create({
  mainWrapper: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
    color: colors.textPrimary,
  },
  instructionsContainer: {
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 24,
  },
  infoBox: {
    flexDirection: "row",
    gap: 12,
    marginHorizontal: 16,
    padding: 16,
    backgroundColor: "#E8F5E9",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,128,0,0.15)",
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 18,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 34,
    backgroundColor: colors.backgroundLight,
    alignItems: "center",
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
  },
  footerText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
