import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

interface Props {
  step: number;
  total: number;
  title: string;
}

export default function StepHeader({ step, total, title }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.stepText}>
        Step {step} of {total}
      </Text>

      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 20,
  },
  stepText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.textPrimary,
    textAlign: "center",
    marginTop: 8,
  },
});
