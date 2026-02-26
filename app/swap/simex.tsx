import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import SwapHeader from "@/components/SwapHeader";
import StepIndicator from "@/components/StepIndicator";
import Button from "@/components/Button";
import BiometricFrame from "@/components/BiometricFrame";
import { colors } from "@/theme/colors";
import formatSimNumber from "@/utils/formatPhone";
import CustomModal from "@/components/CustomModal";
  import { swapComplete } from "@/api/userService";
import { useSession } from "@/context/SessionContext";


const EnterSimDetailsPage: React.FC = () => {
  const router = useRouter();
  const [simNumber, setSimNumber] = useState("");
  const [helpVisible, setHelpVisible] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const { sessionId } = useSession();

  const handleActivation = async () => {
  if (!sessionId) {
    throw new Error("No sessionId provided");
  }

  setLoading(true);

  try {
    const result = await swapComplete(sessionId);

    if (result?.success) {
      router.push({
        pathname: "/swap/confirmation",
        params: { simNumber: simNumber },
      });
    } else {
      console.error("Swap completion failed:", result);
      router.push({
        pathname: "/swap/confirmation/fail",
      });
    }
  } catch (error) {
    console.error("Error completing swap:", error);
  } finally {
    setLoading(false);
  }
};

  return (
    <KeyboardAvoidingView
      style={styles.mainWrapper}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{ flex: 1 }}>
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
                maxLength={24}
                editable={!loading}
              />

              <View style={styles.warningRow}>
                <MaterialIcons name="warning" size={18} color="#f57c00" />
                <Text style={styles.warningText}>
                  Double-check this number — incorrect entry may activate the
                  wrong SIM.
                </Text>
              </View>

              <Pressable
                style={styles.helpButton}
                onPress={() => setHelpVisible(true)}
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

          <View style={styles.footer}>
            <View style={styles.dangerRow}>
              <MaterialIcons name="info-outline" size={16} color="#d32f2f" />
              <Text style={styles.dangerText}>
                This will deactivate your old SIM immediately
              </Text>
            </View>

            <Button
              loading={loading}
              disabled={simNumber.replace(/\s/g, "").length < 19 || loading}
              onPress={handleActivation}
            >
              Activate New SIM
            </Button>
          </View>

          <CustomModal
            visible={helpVisible}
            onClose={() => setHelpVisible(false)}
            title="Find SIM Number"
            description="The 20-digit number printed on the back of your new SIM card, starting with 89254..."
          />

          <CustomModal
            visible={errorVisible}
            onClose={() => setErrorVisible(false)}
            title="Activation Failed"
            icon="error"
            iconColor={colors.danger}
            description="The SIM number entered is invalid or already in use. Please check and try again."
          />
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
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
