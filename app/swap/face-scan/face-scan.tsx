// import React, { useEffect, useRef, useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   Pressable,
//   ActivityIndicator,
//   Animated,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import CustomModal from "@/components/CustomModal";
// import { useRouter, useLocalSearchParams } from "expo-router";
// import { CameraView, useCameraPermissions } from "expo-camera";
// import { MaterialIcons } from "@expo/vector-icons";
// import { colors } from "@/theme/colors";
// import * as ImageManipulator from "expo-image-manipulator";
// import { sendFaceScan } from "@/api/userService";
// import { useSession } from "@/context/SessionContext";

// export default function FaceScanScreen() {
//   const router = useRouter();
//   const cameraRef = useRef<any>(null);
//   const [permission, requestPermission] = useCameraPermissions();

//   const [loading, setLoading] = useState(false);
//   const [isRecording, setIsRecording] = useState(false);
//   const [instruction, setInstruction] = useState(
//     "Center your face in the oval",
//   );

//   const blinkAnim = useRef(new Animated.Value(0)).current;
//   const progressAnim = useRef(new Animated.Value(0)).current;

//   const [modalVisible, setModalVisible] = useState(false);
//   const [erroModalVisible, setErrorModalVisible] = useState(false);

//   const { sessionId } = useSession();
//   console.log('SESSION ID',sessionId);

//   if (!permission) return <View style={styles.container} />;
//   if (!permission.granted) {
//     return (
//       <View style={styles.center}>
//         <View style={styles.permissionIconCircle}>
//           <MaterialIcons name="videocam" size={40} color={colors.primary} />
//         </View>
//         <Text style={styles.permissionTitle}>Security Scan Required</Text>
//         <Text style={styles.permissionText}>
//           To complete your SIM swap, we need to record a short 10-second video
//           to verify your identity.
//         </Text>
//         <Pressable onPress={requestPermission} style={styles.grantButton}>
//           <Text style={styles.grantButtonText}>Grant Permission</Text>
//         </Pressable>
//       </View>
//     );
//   }

//   const startLivenessScan = async () => {
//     if (!cameraRef.current || isRecording) return;

//     try {
//       setIsRecording(true);

//       Animated.loop(
//         Animated.sequence([
//           Animated.timing(blinkAnim, {
//             toValue: 1,
//             duration: 500,
//             useNativeDriver: true,
//           }),
//           Animated.timing(blinkAnim, {
//             toValue: 0,
//             duration: 500,
//             useNativeDriver: true,
//           }),
//         ]),
//       ).start();

//       Animated.timing(progressAnim, {
//         toValue: 1,
//         duration: 3000,
//         useNativeDriver: false,
//       }).start();

//       setTimeout(async () => {
//         if (cameraRef.current) {
//           setInstruction("HOLD STILL...");

//           const photo = await cameraRef.current.takePictureAsync({
//             quality: 0.7,
//             skipProcessing: false,
//           });

//           //Resize image to speed up upload
//           const resized = await ImageManipulator.manipulateAsync(
//             photo.uri,
//             [{ resize: { width: 800 } }],
//             { compress: 0.7, format: ImageManipulator.SaveFormat.JPEG },
//           );

//           handleUpload(resized.uri);
//         }
//       }, 2000);
//     } catch (error) {
//       console.error("Capture Error:", error);
//       resetUI();
//     }
//   };

//   const handleClose = () => {
//     setModalVisible(false);
//     setTimeout(() => {
//       router.replace("/");
//     }, 100);
//   };

//   const handleUpload = async (imageUri: string) => {
//     setIsRecording(false);
//     setLoading(true);

//     try {
//       const formData = new FormData();
//       formData.append("face_image", {
//         uri: imageUri,
//         name: "face_verify.jpg",
//         type: "image/jpeg",
//       } as any);

//       if (sessionId) {
//         const safeSessionId = Array.isArray(sessionId)
//           ? sessionId[0]
//           : sessionId;
//         formData.append("session_id", safeSessionId);
//       }

//       const data = await sendFaceScan(formData);
//       console.log("[DATA...]", data);

//       if (data.passed) {
//         router.push({
//           pathname: "/swap/id-scan",
//           // params: {sessionId: JSON.stringify(data.session_id)}
//         })
//       } else if (data.locked) {
//         setModalVisible(true);
//       } else {
//         setErrorModalVisible(true);
//         // console.log(data.message || "Verification failed.");
//         resetUI();
//       }
//     } catch (error) {
//       setErrorModalVisible(true);
//       console.log("Error uploading scan");
//       console.error("[CATCH ERROR]..", error);
//       resetUI();
//     } finally {
//       setLoading(false);
//     }
//   };

//   const resetUI = () => {
//     setIsRecording(false);
//     setInstruction("Center your face in the oval");
//     progressAnim.setValue(0);
//     blinkAnim.setValue(0);
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <CameraView
//         ref={cameraRef}
//         style={StyleSheet.absoluteFill}
//         facing="front"
//         mode="picture"
//       />

//       <View style={styles.viewfinderContainer} pointerEvents="none">
//         <View style={styles.ovalBoundary} />
//       </View>

//       {isRecording && (
//         <View style={styles.recordingStatus}>
//           <Animated.View style={[styles.redDot, { opacity: blinkAnim }]} />
//           <Text style={styles.recordingText}>SECURE RECORDING</Text>
//         </View>
//       )}

//       {/* Dynamic Instruction */}
//       <View style={styles.instructionBox}>
//         <Text style={styles.instructionText}>{instruction}</Text>
//       </View>

//       {isRecording && (
//         <View style={styles.progressBarBg}>
//           <Animated.View
//             style={[
//               styles.progressBarFill,
//               {
//                 width: progressAnim.interpolate({
//                   inputRange: [0, 1],
//                   outputRange: ["0%", "100%"],
//                 }),
//               },
//             ]}
//           />
//         </View>
//       )}

//       <View style={styles.overlay}>
//         {loading ? (
//           <View style={styles.loadingContainer}>
//             <ActivityIndicator size="large" color={colors.primary} />
//             <Text style={styles.helperText}>ENCRYPTING & VERIFYING...</Text>
//           </View>
//         ) : (
//           <Pressable
//             disabled={isRecording}
//             onPress={startLivenessScan}
//             style={({ pressed }) => [
//               styles.captureContainer,
//               { opacity: pressed || isRecording ? 0.7 : 1 },
//             ]}
//           >
//             <View style={styles.captureBtn}>
//               <View
//                 style={[
//                   styles.captureBtnInner,
//                   isRecording && styles.captureBtnActive,
//                 ]}
//               />
//             </View>
//             <Text style={styles.helperText}>
//               {isRecording ? "RECORDING..." : "START LIVENESS SCAN"}
//             </Text>
//           </Pressable>
//         )}
//       </View>
//       <CustomModal
//         visible={modalVisible}
//         onClose={() => handleClose()}
//         title="Identity Verification Failed"
//         icon="error"
//         iconColor={colors.danger}
//         description="Sorry we cannot proceed to replace your line. Please visit safaricom customer care desk near you to be assisted. Thank you"
//       />

//       <CustomModal
//         visible={erroModalVisible}
//         onClose={() => setErrorModalVisible(false)}
//         title="Face Recognition"
//         // icon="error"
//         iconColor={colors.danger}
//         description="Face recognition failed! Please try again."
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "black" },
//   center: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 30,
//     backgroundColor: "#f9f9f9",
//   },

//   viewfinderContainer: {
//     ...StyleSheet.absoluteFillObject,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   ovalBoundary: {
//     width: 260,
//     height: 360,
//     borderRadius: 130,
//     borderWidth: 3,
//     borderColor: colors.primary,
//     borderStyle: "dashed",
//     backgroundColor: "rgba(0,0,0,0.2)",
//   },

//   recordingStatus: {
//     position: "absolute",
//     top: 60,
//     flexDirection: "row",
//     alignItems: "center",
//     alignSelf: "center",
//     backgroundColor: "rgba(0,0,0,0.7)",
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     borderRadius: 20,
//   },
//   redDot: {
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     backgroundColor: colors.danger,
//     marginRight: 8,
//   },
//   recordingText: {
//     color: "white",
//     fontWeight: "800",
//     fontSize: 11,
//     letterSpacing: 1,
//   },

//   instructionBox: {
//     position: "absolute",
//     top: 140,
//     width: "100%",
//     alignItems: "center",
//   },
//   instructionText: {
//     color: "white",
//     fontSize: 18,
//     fontWeight: "800",
//     textAlign: "center",
//     textShadowColor: "black",
//     textShadowRadius: 6,
//   },

//   progressBarBg: {
//     position: "absolute",
//     bottom: 180,
//     width: "60%",
//     height: 4,
//     backgroundColor: "rgba(255,255,255,0.3)",
//     alignSelf: "center",
//     borderRadius: 2,
//   },
//   progressBarFill: { height: "100%", backgroundColor: colors.primary },

//   overlay: {
//     position: "absolute",
//     bottom: 50,
//     left: 0,
//     right: 0,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   loadingContainer: {
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   captureContainer: {
//     alignItems: "center",
//     justifyContent: "center",
//     width: "100%",
//   },
//   captureBtn: {
//     width: 84,
//     height: 84,
//     borderRadius: 42,
//     backgroundColor: "rgba(255, 255, 255, 0.2)",
//     borderWidth: 4,
//     borderColor: "white",
//     justifyContent: "center",
//     alignItems: "center",
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 5,
//     elevation: 8,
//   },
//   captureBtnInner: {
//     width: 64,
//     height: 64,
//     borderRadius: 32,
//     backgroundColor: "white",
//     borderWidth: 2,
//     borderColor: colors.primary,
//   },
//   captureBtnActive: {
//     backgroundColor: colors.danger,
//     borderRadius: 8,
//     width: 40,
//     height: 40,
//   },
//   helperText: {
//     color: "white",
//     fontSize: 12,
//     fontWeight: "900",
//     marginTop: 12,
//     letterSpacing: 1.5,
//     textTransform: "uppercase",
//     textShadowColor: "rgba(0, 0, 0, 0.75)",
//     textShadowOffset: { width: -1, height: 1 },
//     textShadowRadius: 10,
//   },

//   permissionIconCircle: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     backgroundColor: "rgba(48, 181, 74, 0.1)",
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 20,
//   },
//   permissionTitle: {
//     fontSize: 22,
//     fontWeight: "800",
//     color: "#333",
//     marginBottom: 10,
//   },
//   permissionText: {
//     fontSize: 15,
//     color: "#666",
//     textAlign: "center",
//     lineHeight: 22,
//     marginBottom: 30,
//   },
//   grantButton: {
//     backgroundColor: colors.primary,
//     paddingVertical: 16,
//     paddingHorizontal: 40,
//     borderRadius: 14,
//   },
//   grantButtonText: { color: "white", fontWeight: "bold", fontSize: 16 },
// });

import { getSessionStatus } from "@/api/userService";
import { useSession } from "@/context/SessionContext";
import { colors } from "@/theme/colors";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function FaceScanResultScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { sessionId } = useSession();

  useEffect(() => {
    if (!sessionId) return;

    let isMounted = true;
    let attempts = 0;
    const maxAttempts = 30;
    const intervalMs = 2000;

    const pollStatus = async () => {
      if (!isMounted) return;

      try {
        const data = await getSessionStatus(sessionId);

        if (data.stage === "DIDIT_PASSED") {
          setLoading(false);
          router.replace("/swap/simex");
          return;
        }

        if (data.stage === "DIDIT_FAILED") {
          setLoading(false);
          router.replace("/swap/verification/fail");
          return;
        }

        attempts++;

        if (attempts >= maxAttempts) {
          setError("Verification taking longer than expected.");
          setLoading(false);
          return;
        }

        setTimeout(pollStatus, intervalMs);
      } catch (err) {
        setError("Failed to fetch verification result.");
        setLoading(false);
      }
    };

    pollStatus();

    return () => {
      isMounted = false;
    };
  }, [sessionId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
