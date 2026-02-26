import Button from "@/components/Button";
import StepIndicator from "@/components/StepIndicator";
import SwapHeader from "@/components/SwapHeader";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter, useLocalSearchParams } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { colors } from "../../../theme/colors";

interface RowProps {
  label: string;
  value: string;
  strike?: boolean;
  highlight?: boolean;
}

export default function SimSwapSuccess() {
  const router = useRouter();
  const { simNumber } = useLocalSearchParams<{ simNumber: string }>();

  const safeSimNumber = typeof simNumber === 'string' ? simNumber : "";

  return (
    <View style={styles.mainWrapper}>
      <SwapHeader title="Sim Swap Complete" showBack={false}  showHelp={false}/>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <StepIndicator total={6} current={6} />

        <View style={styles.iconContainer}>
          <LinearGradient
            colors={[colors.primary, "#0c7c3a"]}
            style={styles.successCircle}
          >
            <MaterialIcons name="check" size={60} color="#fff" />
          </LinearGradient>
        </View>

        <View style={styles.textCenter}>
          <Text style={styles.title}>SIM Swap Complete!</Text>
          <Text style={styles.subtitle}>Your new SIM is now active</Text>
        </View>

        <View style={styles.summaryCard}>
          <Row label="Previous SIM" value="89254 XXXXX XXXXX 12345" strike />
          <Row label="New SIM" value={safeSimNumber} highlight />
          <Text style={styles.completedText}>Completed at 10:45 AM, Today</Text>
        </View>

        <View style={styles.warningBox}>
          <MaterialIcons name="warning" size={20} color="#856404" />
          <Text style={styles.warningText}>
            Your M-PESA will be suspended for 24 hours as a security measure.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button onPress={() => router.push("/")}>Done</Button>
      </View>
    </View>
  );
}

const Row: React.FC<RowProps> = ({ label, value, strike, highlight }) => (
  <View style={styles.row}>
    <Text style={styles.rowLabel}>{label}</Text>
    <Text
      style={[
        styles.value,
        strike && styles.strikeThrough,
        highlight && { color: colors.primary },
      ]}
    >
      {value}
    </Text>
  </View>
);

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
  iconContainer: {
    alignItems: "center",
    marginTop: 20,
  },
  successCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  textCenter: {
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.textPrimary,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 24,
    textAlign: "center",
  },
  summaryCard: {
    width: "100%",
    backgroundColor: "#E8F5E9",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#C8E6C9",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  rowLabel: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  value: {
    fontWeight: "700",
    color: colors.textPrimary,
    fontSize: 14,
  },
  strikeThrough: {
    textDecorationLine: "line-through",
    color: colors.textSecondary,
    opacity: 0.6,
  },
  completedText: {
    fontSize: 12,
    marginTop: 8,
    color: "#4CAF50",
    fontWeight: "600",
  },
  warningBox: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: "#FFF3CD",
    padding: 14,
    borderRadius: 10,
  },
  warningText: {
    flex: 1,
    fontSize: 13,
    fontWeight: "600",
    color: "#856404",
    lineHeight: 18,
  },
  footer: {
    padding: 20,
    paddingBottom: 34,
    backgroundColor: colors.backgroundLight,
  },
});
