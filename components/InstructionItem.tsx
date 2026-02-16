import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

interface InstructionItemProps {
  icon: keyof typeof MaterialIcons.glyphMap;
  text: string;
}

const InstructionItem: React.FC<InstructionItemProps> = ({ icon, text }) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <View style={styles.iconBox}>
          <MaterialIcons name={icon} size={20} color={colors.primary} />
        </View>

        <Text style={styles.text}>{text}</Text>
      </View>

      <MaterialIcons name="check-circle" size={20} color={colors.primary} />
    </View>
  );
};

export default InstructionItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "rgba(0,128,0,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 16,
    fontWeight: "500",
    color: colors.textPrimary,
    flex: 1,
  },
});
