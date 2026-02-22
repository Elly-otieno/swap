import Header from "@/components/Header";
import ServiceCard from "@/components/ServiceCard";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";

const services = [
  {
    title: "My Account",
    description: "Manage profile",
    icon: "account-circle",
  },
  {
    title: "SIM Swap",
    description: "Replace your SIM instantly",
    icon: "sim-card",
    href: "/swap/id-scan",
    isNew: true,
  },
  { title: "Bundles", description: "Buy data & minutes", icon: "inventory-2" },
  {
    title: "M-PESA",
    description: "Send and receive money",
    icon: "account-balance-wallet",
  },
  { title: "Discover", description: "Explore services", icon: "explore" },
  { title: "Support", description: "Get help 24/7", icon: "support-agent" },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Header />

      <FlatList
        data={services}
        keyExtractor={(_, index) => index.toString()}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <ServiceCard {...item} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F9F9",
  },
  grid: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    gap: 16,
  },

  row: {
    justifyContent: "space-between",
    // marginBottom: 16,
  },
  cardWrapper: {
    flex: 1,
    marginHorizontal: 6,
  },
});
