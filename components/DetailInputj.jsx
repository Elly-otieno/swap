import { View, Text, TextInput, StyleSheet } from "react-native";

export default function DetailInput({
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType = "default",
  error,
}) {
  return (
    <View style={styles.container}>
      <Text style={[styles.label, error && styles.errorLabel]}>
        {label}
      </Text>

      <TextInput
        style={[
          styles.input,
          error && styles.errorInput,
        ]}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
      />

      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 15,
  },
  label: {
    fontSize: 12,
    color: "#666",
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
  },
  errorInput: {
    borderColor: "red",
  },
  errorLabel: {
    color: "red",
  },
  errorText: {
    color: "red",
    fontSize: 11,
    marginTop: 4,
  },
});
