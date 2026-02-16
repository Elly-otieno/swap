import Header from "@/components/Header";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { colors } from "../../theme/colors";

interface MenuItem {
  id: string;
  title: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  href?: string;
  color?: string;
}

const MENU_ITEMS :MenuItem[] = [
  { id: "1", title: "My Profile", icon: "person-outline", href: "/profile" },
  {
    id: "2",
    title: "Account Settings",
    icon: "settings-suggest",
    href: "/settings",
  },
  //   { id: "3", title: "Transaction History", icon: "history", href: "/history" },
  {
    id: "4",
    title: "Help & Support",
    icon: "contact-support",
    href: "/support",
  },
  //   { id: "5", title: "Logout", icon: "logout", color: "#DC2626" },
  { id: "6", title: "About App", icon: "info-outline", href: "/about" },
];

export default function MoreScreen() {
  const router = useRouter();

  const handlePress = (item: (typeof MENU_ITEMS)[0]) => {
    if (item.href) {
      // router.push(item.href as any);
      console.log(`Navigating to ${item.title}`);
    }
  };
  return (
    <View style={styles.container}>
      <Header />

      {/* 1. Main Content Area */}
      <View style={styles.content}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollPadding}
        >
          <View style={styles.menuCard}>
            {MENU_ITEMS.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                onPress={() => handlePress(item)}
                style={[
                  styles.menuItem,
                  index === MENU_ITEMS.length - 1 && styles.noBorder,
                ]}
              >
                <View style={styles.leftContent}>
                  <View style={styles.iconCircle}>
                    <MaterialIcons
                      name={item.icon as any}
                      size={22}
                      color={item.color || colors.primary}
                    />
                  </View>
                  <Text
                    style={[
                      styles.menuText,
                      item.color
                        ? { color: item.color }
                        : { color: colors.textPrimary },
                    ]}
                  >
                    {item.title}
                  </Text>
                </View>
                <MaterialIcons
                  name="chevron-right"
                  size={24}
                  color={colors.textSecondary}
                />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      <View style={styles.footer}>
        <Text style={styles.versionText}>Version 1.0.2</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  content: {
    flex: 1,
  },
  scrollPadding: {
    padding: 16,
  },
  menuCard: {
    backgroundColor: colors.cardLight,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.backgroundLight,
  },
  noBorder: {
    borderBottomWidth: 0,
  },
  leftContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.backgroundLight,
    justifyContent: "center",
    alignItems: "center",
  },
  menuText: {
    fontSize: 16,
    fontWeight: "500",
  },
  footer: {
    paddingBottom: 20,
    paddingTop: 10,
    alignItems: "center",
  },
  versionText: {
    color: colors.textSecondary,
    fontSize: 13,
    letterSpacing: 0.5,
  },
});
