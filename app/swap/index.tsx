import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { colors } from "../../theme/colors";

import BiometricFrame from "@/components/BiometricFrame";
import Button from "@/components/Button";
import FeatureCard from "@/components/FeatureCard";
import SwapHeader from "@/components/SwapHeader";

export default function SimSwap() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <SwapHeader
        title="SIM Swap"
        showBack={true}
        showHelp={true}
        onHelp={() => alert("Support coming soon!")}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <BiometricFrame item="face" />

        <View style={styles.textContainer}>
          <Text style={styles.title}>Swap Your SIM in 4 Minutes</Text>
          <Text style={styles.subtitle}>
            Fast, secure and no retail shop visit required
          </Text>
        </View>

        <View style={styles.features}>
          <FeatureCard
            icon="check-circle"
            title="No care desk? No problem"
            subtitle="Verification happens in-app"
          />
          <FeatureCard
            icon="schedule"
            title="4-minute process"
            subtitle="Quick and automated steps"
          />
          <FeatureCard
            icon="shield"
            title="Blockchain secured"
            subtitle="Highest level of data protection"
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button onPress={() => router.push("/swap/step-1")}>
            Start SIM Swap
          </Button>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  content: {
    padding: 24,
    paddingBottom: 40,
  },
  textContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.textPrimary,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
    textAlign: "center",
  },
  features: {
    marginTop: 10,
    gap: 12,
  },
  buttonContainer: {
    marginTop: 32,
  },
});
