import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../theme/colors";

const BiometricVisual: React.FC = () => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.outerCircle}>
        <View style={styles.innerCircle}>
          <MaterialIcons name="face" size={100} color={colors.primary} />
        </View>
      </View>
    </View>
  );
};

export default BiometricVisual;

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    marginBottom: 32,
  },
  outerCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  innerCircle: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "rgba(0,128,0,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
});
