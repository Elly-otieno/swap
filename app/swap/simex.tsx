import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import SwapHeader from "@/components/SwapHeader";
import StepIndicator from "@/components/StepIndicator";
import Button from "@/components/Button";
import BiometricFrame from "@/components/BiometricFrame";
import { colors } from "@/theme/colors";
import formatSimNumber from "@/utils/formatPhone";

const EnterSimDetailsPage: React.FC = () => {
  const router = useRouter();
  const [simNumber, setSimNumber] = useState("");

  return (
    <View style={styles.mainWrapper}>
      <SwapHeader title="SIM Swap" showBack={false} showHelp={false} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <StepIndicator total={6} current={5} />

        <BiometricFrame item="sim-card" />

        <Text style={styles.title}>Enter New SIM Details</Text>
        <Text style={styles.subtitle}>
          Find the 20-digit number on your new SIM card
        </Text>

        <View style={styles.inputSection}>
          <TextInput
            value={simNumber}
            onChangeText={(text) => setSimNumber(formatSimNumber(text))}
            placeholder="89254 XXXXX XXXXX XXXXX"
            style={styles.input}
            keyboardType="numeric"
            maxLength={24} // 20 digits + 4 spaces
          />

          <View style={styles.warningRow}>
            <MaterialIcons name="warning" size={18} color="#f57c00" />
            <Text style={styles.warningText}>
              Double-check this number — incorrect entry may activate the wrong
              SIM.
            </Text>
          </View>

          <Pressable
            style={styles.helpButton}
            onPress={() => console.log('Help pressed')
            }
          >
            <MaterialIcons
              name="help-outline"
              size={20}
              color={colors.primary}
            />
            <Text style={styles.helpText}>Where do I find this?</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Fixed Footer */}
      <View style={styles.footer}>
        <View style={styles.dangerRow}>
          <MaterialIcons name="info-outline" size={16} color="#d32f2f" />
          <Text style={styles.dangerText}>
            This will deactivate your old SIM immediately
          </Text>
        </View>

        <Button
          disabled={simNumber.replace(/\s/g, "").length < 19}
          onPress={() => router.push("/swap/confirmation")}
        >
          Activate New SIM
        </Button>
      </View>
    </View>
  );
};

export default EnterSimDetailsPage;

const styles = StyleSheet.create({
  mainWrapper: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
    color: colors.textPrimary,
  },
  subtitle: {
    textAlign: "center",
    color: colors.textSecondary,
    marginBottom: 20,
    paddingHorizontal: 30,
  },
  inputSection: {
    paddingHorizontal: 20,
  },
  input: {
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 12,
    fontSize: 18,
    letterSpacing: 1,
    textAlign: "center",
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
    color: colors.textPrimary,
  },
  warningRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 16,
    backgroundColor: "#FFF3E0",
    padding: 12,
    borderRadius: 8,
  },
  warningText: {
    fontSize: 13,
    color: "#E65100",
    flex: 1,
    lineHeight: 18,
  },
  helpButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 20,
  },
  helpText: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 14,
  },
  footer: {
    padding: 20,
    paddingBottom: Platform.OS === "ios" ? 34 : 20,
    backgroundColor: colors.backgroundLight,
    // borderTopWidth: 1,
    // borderTopColor: "rgba(0,0,0,0.05)",
    gap: 12,
  },
  dangerRow: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  dangerText: {
    fontSize: 12,
    color: "#d32f2f",
    fontWeight: "600",
  },
});
