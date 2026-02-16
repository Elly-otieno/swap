import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePathname } from "expo-router"; 
import { colors } from "../theme/colors"; 

const Header: React.FC = () => {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();

  const getTitle = (): string => {
    const routes: Record<string, string> = {
      more: "More",
      services: "Services",
      discover: "Discover",
      account: "Account",
    };

    const match = Object.keys(routes).find((key) => pathname.includes(key));
    
    return match ? routes[match] : "Home";
  };

  return (
    <View 
      style={[
        styles.header, 
        { 
          paddingTop: insets.top + 10, 
        }
      ]}
    >
      

      <Text style={styles.title}>{getTitle()}</Text>

      <Pressable 
        style={[styles.notification, styles.iconButton]}
        onPress={() => {/* Handle notifications */}}
      >
        <MaterialIcons name="notifications" size={24} color="#FFF" />
      </Pressable>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primary, 
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 16, 
  },
  title: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  notification: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
  },
});