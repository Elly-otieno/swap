import StepOneForm from "@/components/StepOneForm";
import SwapHeader from "@/components/SwapHeader"; // Import the header
import { StyleSheet, View } from "react-native";
import { colors } from "../../theme/colors";

export default function StepOnePage() {
  return (
    <View style={styles.container}>
      <SwapHeader
        title="Swap Secure"
        showBack={true}
        showHelp={true}
        onHelp={() => alert("Enter your current SIM details to proceed.")}
      />

      <View style={styles.formContainer}>
        <StepOneForm />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  formContainer: {
    flex: 1,
    // padding: 16,
    backgroundColor: colors.cardLight,
  },
});
