import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import SwapHeader from "@/components/SwapHeader";
import StepIndicator from "@/components/StepIndicator";
import Button from "@/components/Button";
import { colors } from "@/theme/colors";

const VerificationFailPage: React.FC = () => {
  const router = useRouter();

  return (
    <View style={styles.mainWrapper}>
      <SwapHeader title="Verification Failed" showBack />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <StepIndicator total={6} current={4} />

        <View style={styles.content}>
          <View style={styles.errorCircle}>
            <MaterialIcons name="error" size={50} color="#d32f2f" />
          </View>

          <Text style={styles.title}>Face Verification Failed</Text>

          <Text style={styles.subtitle}>
            We couldn’t clearly verify your identity. This usually happens due
            to poor lighting or face obstruction.
          </Text>

          <View style={styles.guidanceBox}>
            <Text style={styles.guidanceTitle}>Tips for success:</Text>
            <Text style={styles.guidanceText}>
              • Find a brighter environment
            </Text>
            <Text style={styles.guidanceText}>
              • Ensure your face is fully visible
            </Text>
            <Text style={styles.guidanceText}>
              • Hold your phone at eye level
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {/* <Button onPress={() => router.push("/swap/verification")}>
          Try Again
        </Button> */}
        <Button variant="outline" onPress={() => router.push("/")}>
          Exit
        </Button>
      </View>
    </View>
  );
};

export default VerificationFailPage;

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
  content: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  errorCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#fdecea",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    color: colors.textPrimary,
  },
  subtitle: {
    textAlign: "center",
    color: colors.textSecondary,
    marginBottom: 30,
    lineHeight: 20,
  },
  guidanceBox: {
    width: "100%",
    backgroundColor: "#FFF9F9",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FEE2E2",
  },
  guidanceTitle: {
    fontWeight: "700",
    color: "#B91C1C",
    marginBottom: 8,
  },
  guidanceText: {
    color: "#7F1D1D",
    fontSize: 14,
    marginBottom: 4,
  },
  footer: {
    padding: 20,
    paddingBottom: 34,
    backgroundColor: colors.backgroundLight,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
  },
});
