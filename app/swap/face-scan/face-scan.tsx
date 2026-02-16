import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Pressable, Animated } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/theme/colors";
// 1. Import CameraView and the permission hook
import { CameraView, useCameraPermissions, Camera } from "expo-camera";
import * as FaceDetector from "expo-face-detector";

const SCAN_STEPS = [
  "Center your face",
  "Turn slightly Left",
  "Turn slightly Right",
  "Hold still for capture",
];

const CameraBridge = (CameraView || Camera) as any;

const StatusItem = ({ label, active }: { label: string; active: boolean }) => (
  <View style={styles.statusItem}>
    <MaterialIcons
      name={active ? "check-circle" : "radio-button-unchecked"}
      size={16}
      color={active ? colors.primary : "#aaa"}
    />
    <Text style={[styles.statusLabel, { color: active ? "white" : "#aaa" }]}>
      {label}
    </Text>
  </View>
);

export default function FaceScanScreen() {
  const router = useRouter();

  // 2. Use the modern hook for permissions
  const [permission, requestPermission] = useCameraPermissions();

  const [instructionIndex, setInstructionIndex] = useState(0);
  const [faceDetected, setFaceDetected] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission]);

  const onFacesDetected = (result: any) => {
    const faces = result.faces;
    if (faces && faces.length > 0) {
      const face = faces[0];
      setFaceDetected(true);

      // Face detector yaw logic
      const yaw = face.yawAngle ?? face.yaw;
      if (instructionIndex === 0 && Math.abs(yaw) < 10) advanceStep();
      else if (instructionIndex === 1 && yaw > 18) advanceStep();
      else if (instructionIndex === 2 && yaw < -18) advanceStep();
    } else {
      setFaceDetected(false);
    }
  };

  const advanceStep = () => {
    if (instructionIndex < SCAN_STEPS.length - 1) {
      setInstructionIndex((prev) => prev + 1);
      setProgress((prev) => (instructionIndex + 1) * 33.3);
    } else if (progress < 100) {
      setProgress(100);
      setTimeout(() => router.replace("/swap/confirmation"), 1500);
    }
  };

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  // Handle loading/denied states
  if (!permission) return <View style={styles.container} />;
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Camera access denied</Text>
        <Pressable onPress={requestPermission} style={{ marginTop: 20 }}>
          <Text style={{ color: colors.primary }}>Grant Permission</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <MaterialIcons name="close" size={28} color="white" />
        </Pressable>
        <Text style={styles.headerTitle}>Biometric Scan</Text>
        <View style={{ width: 28 }} />
      </View>

      <Text style={styles.title}>{SCAN_STEPS[instructionIndex]}</Text>

      <View style={styles.cameraContainer}>
        <View style={styles.viewfinder}>
          {/* 3. Use CameraView (as a valid JSX component) */}
          <CameraBridge
            style={StyleSheet.absoluteFill}
            facing="front"
            // We use the prop names the FaceDetector expects
            onFacesDetected={onFacesDetected}
            faceDetectorSettings={{
              mode: FaceDetector.FaceDetectorMode.fast,
              detectLandmarks: FaceDetector.FaceDetectorLandmarks.none,
              runClassifications: FaceDetector.FaceDetectorClassifications.none,
              minDetectionInterval: 150,
              tracking: true,
            }}
          />
          <View style={styles.innerFrame}>
            {!faceDetected && (
              <MaterialIcons
                name="face"
                size={80}
                color="rgba(255,255,255,0.2)"
              />
            )}
          </View>
        </View>

        <View style={styles.floatingCard}>
          <StatusItem label="Face detected" active={faceDetected} />
          <StatusItem
            label="Motion verified"
            active={progress > instructionIndex * 30}
          />
        </View>
      </View>

      <View style={styles.bottomSheet}>
        <View style={styles.verifyingRow}>
          <MaterialIcons
            name="sync"
            size={20}
            color={colors.primary}
            style={{ marginRight: 8 }}
          />
          <Text style={styles.verifyingText}>Verifying Identity...</Text>
        </View>

        <View style={styles.progressBarBackground}>
          <Animated.View
            style={[
              styles.progressBarFill,
              {
                width: progressAnim.interpolate({
                  inputRange: [0, 100],
                  outputRange: ["0%", "100%"],
                }),
              },
            ]}
          />
        </View>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.cancelText}>CANCEL SCAN</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    justifyContent: "space-between",
    zIndex: 10,
  },
  headerTitle: { color: "white", fontSize: 18, fontWeight: "700" },
  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 10,
  },
  cameraContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 40,
  },
  viewfinder: {
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 4,
    borderColor: colors.primary,
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#111",
  },
  innerFrame: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  floatingCard: {
    marginTop: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 12,
    borderRadius: 20,
    flexDirection: "row",
    gap: 16,
  },
  statusItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  statusLabel: { fontSize: 12, fontWeight: "600" },
  bottomSheet: {
    backgroundColor: "white",
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  verifyingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  verifyingText: { fontSize: 18, fontWeight: "700", color: colors.textPrimary },
  progressBarBackground: {
    height: 6,
    backgroundColor: "#eee",
    borderRadius: 3,
    overflow: "hidden",
    marginVertical: 15,
  },
  progressBarFill: { height: "100%", backgroundColor: colors.primary },
  cancelText: {
    textAlign: "center",
    color: "#999",
    fontWeight: "700",
    marginTop: 5,
  },
});
