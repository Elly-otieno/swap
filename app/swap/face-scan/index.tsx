import StepIndicator from "@/components/StepIndicator";
import SwapHeader from "@/components/SwapHeader";
import { colors } from "@/theme/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { ComponentProps } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

interface TipProps {
  icon: ComponentProps<typeof MaterialIcons>["name"];
  label: string;
}

export default function FaceScanPage() {
  const router = useRouter();

  return (
    <View style={styles.mainWrapper}>
      <SwapHeader title="Safaricom SwapSecure" showBack />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <StepIndicator total={6} current={3} />

        <Text style={styles.title}>Face Verification</Text>

        <View style={[styles.scanBox, styles.faceCircleFrame]}>
          <MaterialIcons name="face" size={60} color={colors.primary} />
          <Text style={styles.scanText}>
            Position your face within the oval frame for biometric verification
          </Text>
        </View>

        <View style={styles.tipsContainer}>
          <Tip icon="face-retouching-natural" label="Remove glasses or hats" />
          <Tip icon="wb-sunny" label="Ensure your face is well lit" />
          <Tip icon="stay-current-portrait" label="Hold phone at eye level" />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.cameraButton,
            pressed && { opacity: 0.8, transform: [{ scale: 0.95 }] },
          ]}
          onPress={() => router.push("/swap/face-scan/face-scan")}
        >
            <View style={styles.footer}>
                <MaterialIcons name="camera-front" size={32} color="#fff" />
            </View>
          
        </Pressable>
        <Text style={styles.tapText}>Start Face Scan</Text>
      </View>

      <View style={styles.privacyFooter}>
        <View style={styles.encryptionRow}>
          <MaterialIcons
            name="verified-user"
            size={14}
            color={colors.textSecondary}
          />
          <Text style={styles.encryptionText}>
            Biometric data is processed securely to verify ownership
          </Text>
        </View>

        <Pressable
          onPress={() => router.push("/")}
          style={({ pressed }) => [
            { opacity: pressed ? 0.7 : 1 },
            styles.linkButton,
          ]}
        >
          <Text style={styles.linkText}>Can't use my camera?</Text>
        </Pressable>
      </View>
    </View>
  );
}

const Tip: React.FC<TipProps> = ({ icon, label }) => (
  <View style={styles.tipCard}>
    <MaterialIcons name={icon as any} size={22} color={colors.primary} />
    <Text style={styles.tipLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  mainWrapper: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    // paddingBottom: 20,
  },
  title: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 2,
    color: colors.textPrimary,
  },
  scanBox: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: colors.primary,
    borderRadius: 100,
    paddingVertical: 30,
    paddingHorizontal: 30,
    alignItems: "center",
    backgroundColor: "rgba(0, 168, 81, 0.05)",
    marginVertical: 24,
    // aspectRatio: 1,
  },
  faceCircleFrame: {
    marginHorizontal: 65,
  },
  scanText: {
    marginTop: 12,
    textAlign: "center",
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  tipsContainer: {
    gap: 12,
  },
  tipCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.cardLight,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
  },
  tipLabel: {
    fontWeight: "600",
    color: colors.textPrimary,
    fontSize: 15,
  },
  footer: {
    paddingBottom: 40,
    paddingTop: 20,
    alignItems: "center",
  },
  cameraButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
  },
  tapText: {
    textAlign: "center",
    marginTop: 12,
    fontWeight: "bold",
    color: colors.textPrimary,
  },
  privacyFooter: {
    marginTop: 10,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  encryptionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  encryptionText: {
    fontSize: 11,
    color: colors.textSecondary,
    textAlign: "center",
  },
  linkButton: {
    marginTop: 12,
    paddingVertical: 8,
  },
  linkText: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.primary,
    textDecorationLine: "underline",
  },
});
