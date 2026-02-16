import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { colors } from "../theme/colors";

interface Props {
  value: string;
  onChangeText: (text: string) => void;
}

export default function PhoneInput({ value, onChangeText }: Props) {
  return (
    <View style={styles.container}>
      {/* <View style={styles.flagContainer}>
        <View style={styles.flag} />
      </View> */}

      <TextInput
        placeholder="07XX XXX XXX"
        value={value}
        onChangeText={onChangeText}
        keyboardType="phone-pad"
        style={styles.input}
      />

      <Text style={styles.helper}>
        Enter the phone number that needs a new SIM
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  flagContainer: {
    marginRight: 10,
  },
  flag: {
    width: 24,
    height: 16,
    backgroundColor: "#ccc",
    borderRadius: 3,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
  },
  helper: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 8,
  },
});
