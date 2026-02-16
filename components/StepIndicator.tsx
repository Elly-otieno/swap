import { StyleSheet, View } from "react-native";
import { colors } from "../theme/colors";

interface Props {
  total: number;
  current: number;
}

export default function StepIndicator({ total, current }: Props) {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index + 1 <= current;

        return (
          <View
            key={index}
            style={[
              styles.dot,
              { backgroundColor: isActive ? colors.primary : "#ddd" },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
