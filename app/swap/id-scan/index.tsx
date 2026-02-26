import StepIndicator from "@/components/StepIndicator";
import SwapHeader from "@/components/SwapHeader";
import InstructionItem from "@/components/InstructionItem";
import { colors } from "@/theme/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSession } from "@/context/SessionContext";

export default function IdScanPage() {
  const router = useRouter();
  const { sessionId } = useSession();

  const handleSecurity = () => {
    router.push({
      pathname: "/swap/security-questions",
      // params: { sessionId: JSON.stringify(sessionId) }, 
    });
  };

  return (
    <View style={styles.mainWrapper}>
      <SwapHeader title="Safaricom SwapSecure" showBack />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <StepIndicator total={6} current={5} />

        <Text style={styles.title}>Scan Your National ID</Text>

        <View style={styles.scanBox}>
          <MaterialIcons name="badge" size={48} color={colors.primary} />
          <Text style={styles.scanText}>
            Align your Kenyan ID within the frame
          </Text>
        </View>

        <View style={styles.tipsContainer}>
          <InstructionItem icon="light-mode" text="Good lighting" />
          <InstructionItem icon="crop-square" text="Place ID flat" />
          <InstructionItem icon="brightness-low" text="Avoid glare" />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.cameraButton,
            pressed && { opacity: 0.8, transform: [{ scale: 0.95 }] },
          ]}
          onPress={() => router.push("/swap/id-scan/id-scan")}
        >
          <MaterialIcons name="photo-camera" size={32} color="#fff" />
        </Pressable>
        <Text style={styles.tapText}>Tap to Scan ID</Text>
      </View>

      <View style={styles.privacyFooter}>
        <View style={styles.encryptionRow}>
          <MaterialIcons name="lock" size={14} color={colors.textSecondary} />
          <Text style={styles.encryptionText}>
            Your ID details are encrypted and never shared
          </Text>
        </View>

        <Pressable
          onPress={() => router.push("/")}
          style={({ pressed }) => [
            { opacity: pressed ? 0.7 : 1 },
            styles.linkButton,
          ]}
        >
          <Pressable
            onPress={() => {
              handleSecurity();
            }}
          >
            <Text style={styles.linkText}>I don't have my ID</Text>
          </Pressable>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainWrapper: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 20,
  },
  title: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 20,
    color: colors.textPrimary,
  },
  scanBox: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: colors.primary,
    borderRadius: 16,
    padding: 40,
    alignItems: "center",
    backgroundColor: "rgba(0, 168, 81, 0.05)",
    marginBottom: 24,
  },
  scanText: {
    marginTop: 12,
    textAlign: "center",
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
  },
  tipsContainer: {
    gap: 12,
  },

  footer: {
    // paddingBottom: 40,
    // paddingTop: 20,
    alignItems: "center",
    backgroundColor: colors.backgroundLight,
  },
  cameraButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  tapText: {
    textAlign: "center",
    marginTop: 12,
    fontWeight: "bold",
    color: colors.textPrimary,
    fontSize: 14,
  },

  privacyFooter: {
    marginTop: 20,
    alignItems: "center",
    paddingHorizontal: 24,
  },
  encryptionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  encryptionText: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: "center",
  },
  linkButton: {
    marginTop: 16,
    paddingVertical: 8,
  },
  linkText: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.primary,
    textDecorationLine: "underline",
    paddingBottom: 20,
  },
});
