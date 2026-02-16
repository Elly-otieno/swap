import { MaterialIcons } from "@expo/vector-icons";
import { Href, useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import { colors } from "@/theme/colors";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: any;
  href?: Href<any>;
  isNew?: boolean;
}

export default function ServiceCard({
  title,
  description,
  icon,
  href,
  isNew,
}: ServiceCardProps) {
  const router = useRouter();

  const handlePress = () => {
    if (href) {
      router.push(href);
    } else {
      Toast.show({
        type: "info",
        text1: title,
        text2: "Coming soon!",
      });
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
      {isNew && (
        <View style={styles.newBadge}>
          <Text style={styles.newText}>NEW</Text>
        </View>
      )}

      <MaterialIcons
        name={icon}
        size={24}
        color={colors.primary}
        style={styles.icon}
      />

      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    position: "relative",
    flexDirection: "column",
    gap: 8,

    backgroundColor: colors.backgroundLight,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    // marginBottom: 16, 

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  pressed: {
    transform: [{ scale: 0.97 }], 
  },

  newBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: colors.danger, 
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },

  newText: {
    color: colors.backgroundLight, // ✅ CHANGED
    fontSize: 10,
    fontWeight: "bold",
  },

  icon: {
    marginBottom: 4,
  },

  textContainer: {
    gap: 4,
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.textPrimary, // ✅ CHANGED
  },

  description: {
    fontSize: 12,
    color: colors.textSecondary, // ✅ CHANGED
  },
});
