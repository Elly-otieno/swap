import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../theme/colors";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showHelp?: boolean;
  onBack?: () => void;
  onHelp?: () => void;
}

const SwapHeader: React.FC<HeaderProps> = ({
  title = "Header",
  showBack = true,
  showHelp = true,
  onBack,
  onHelp,
}) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 10 }]}>
      <View style={styles.iconContainer}>
        {showBack && (
          <TouchableOpacity onPress={handleBack} accessibilityLabel="Go back">
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.iconContainer}>
        {showHelp && (
          <TouchableOpacity onPress={onHelp} accessibilityLabel="Help">
            <Ionicons name="help-circle-outline" size={24} color="white" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default SwapHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 40,
    alignItems: "center",
  },
  title: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
  },
});
