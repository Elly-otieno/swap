// import { colors } from "@/theme/colors";
// import { MaterialIcons } from "@expo/vector-icons";
// import { useRouter } from "expo-router";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   Animated,
//   Easing,
//   Pressable,
//   StyleSheet,
//   Text,
//   View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// const FRONT_STEPS = [
//   "Place the front of your ID inside the frame",
//   "Hold steady",
// ];

// const BACK_STEPS = ["Flip your ID to the back", "Align it within the frame"];

// export default function IdScanScreen() {
//   const router = useRouter();

//   const [progress, setProgress] = useState(0);
//   const [instructionIndex, setInstructionIndex] = useState(0);
//   const [cardDetected, setCardDetected] = useState(false);
//   const [glareFree, setGlareFree] = useState(false);
//   const [isFrontSide, setIsFrontSide] = useState(true);

//   const progressAnim = useRef(new Animated.Value(0)).current;

//   const steps = isFrontSide ? FRONT_STEPS : BACK_STEPS;

//   //Mock scanning lifecycle
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setProgress((prev) => {
//         const next = prev + 5;

//         if (next >= 20) setCardDetected(true);
//         if (next >= 40) setGlareFree(true);

//         if (next >= 50 && instructionIndex < steps.length - 1) {
//           setInstructionIndex((i) => i + 1);
//         }

//         // Finish front → switch to back
//         if (next >= 100 && isFrontSide) {
//           clearInterval(interval);
//           setTimeout(() => {
//             setIsFrontSide(false);
//             resetScan();
//           }, 800);
//         }

//         // Finish back → navigate away
//         if (next >= 100 && !isFrontSide) {
//           clearInterval(interval);
//           setTimeout(() => {
//             router.replace("/swap/confirmation");
//           }, 1000);
//         }

//         return next;
//       });
//     }, 350);

//     return () => clearInterval(interval);
//   }, [isFrontSide]);

//   const resetScan = () => {
//     setProgress(0);
//     setInstructionIndex(0);
//     setCardDetected(false);
//     setGlareFree(false);
//   };

//   // Animate progress
//   useEffect(() => {
//     Animated.timing(progressAnim, {
//       toValue: progress,
//       duration: 300,
//       easing: Easing.linear,
//       useNativeDriver: false,
//     }).start();
//   }, [progress]);

//   const widthInterpolate = progressAnim.interpolate({
//     inputRange: [0, 100],
//     outputRange: ["0%", "100%"],
//   });

//   const handleCancel = () => {
//     router.back();
//   };

//   return (
//     <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
//       <View style={styles.header}>
//         <Pressable onPress={handleCancel}>
//           <MaterialIcons name="close" size={28} color="white" />
//         </Pressable>
//         <Text style={styles.headerTitle}>ID Verification</Text>
//         <View style={{ width: 28 }} />
//       </View>

//       <Text style={styles.title}>{steps[instructionIndex]}</Text>

//       <View style={styles.cameraContainer}>
//         <View style={styles.viewfinder}>
//           <MaterialIcons
//             name="credit-card"
//             size={60}
//             color="rgba(255,255,255,0.3)"
//           />
//         </View>

//         <View style={styles.floatingCard}>
//           <Text style={styles.instructionText}>{steps[instructionIndex]}</Text>

//           <View style={styles.statusRow}>
//             <StatusItem label="ID detected" active={cardDetected} />
//             <StatusItem label="No glare" active={glareFree} />
//           </View>
//         </View>
//       </View>

//       <View style={styles.bottomSheet}>
//         <View style={styles.verifyingRow}>
//           <MaterialIcons
//             name="sync"
//             size={20}
//             color={colors.primary}
//             style={{ marginRight: 8 }}
//           />
//           <Text style={styles.verifyingText}>
//             {isFrontSide ? "Scanning front..." : "Scanning back..."}
//           </Text>
//         </View>

//         <Text style={styles.subText}>Keep your ID steady and well lit</Text>

//         <View style={styles.progressBarBackground}>
//           <Animated.View
//             style={[styles.progressBarFill, { width: widthInterpolate }]}
//           />
//         </View>

//         <Pressable onPress={handleCancel}>
//           <Text style={styles.cancelText}>CANCEL SCAN</Text>
//         </Pressable>
//       </View>
//     </SafeAreaView>
//   );
// }

// const StatusItem = ({ label, active }: { label: string; active: boolean }) => (
//   <View style={styles.statusItem}>
//     <MaterialIcons
//       name={active ? "check-circle" : "radio-button-unchecked"}
//       size={16}
//       color={active ? colors.primary : "#aaa"}
//     />
//     <Text style={styles.statusLabel}>{label}</Text>
//   </View>
// );

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "rgba(24,34,16,0.95)",
//     justifyContent: "space-between",
//   },
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     padding: 16,
//     justifyContent: "space-between",
//   },
//   headerTitle: {
//     color: "white",
//     fontSize: 18,
//     fontWeight: "700",
//   },
//   title: {
//     color: "white",
//     fontSize: 22,
//     fontWeight: "700",
//     textAlign: "center",
//     marginTop: 10,
//   },
//   cameraContainer: {
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   viewfinder: {
//     width: 300,
//     height: 190,
//     borderRadius: 16,
//     borderWidth: 4,
//     borderColor: "#66d411",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   floatingCard: {
//     marginTop: 20,
//     backgroundColor: "rgba(255,255,255,0.1)",
//     padding: 16,
//     borderRadius: 12,
//     alignItems: "center",
//   },
//   instructionText: {
//     color: "white",
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   statusRow: {
//     flexDirection: "row",
//     marginTop: 12,
//     gap: 16,
//   },
//   statusItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 4,
//   },
//   statusLabel: {
//     color: "white",
//     fontSize: 12,
//   },
//   bottomSheet: {
//     backgroundColor: "white",
//     padding: 20,
//     borderTopLeftRadius: 24,
//     borderTopRightRadius: 24,
//   },
//   verifyingRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   verifyingText: {
//     fontSize: 18,
//     fontWeight: "700",
//   },
//   subText: {
//     textAlign: "center",
//     color: "#666",
//     marginVertical: 8,
//   },
//   progressBarBackground: {
//     height: 6,
//     backgroundColor: "#eee",
//     borderRadius: 6,
//     overflow: "hidden",
//     marginVertical: 12,
//   },
//   progressBarFill: {
//     height: 6,
//     backgroundColor: "#66d411",
//   },
//   cancelText: {
//     textAlign: "center",
//     color: "#999",
//     fontWeight: "700",
//     marginTop: 12,
//   },
// });

import React, { useState, useRef } from 'react';
import { View, StyleSheet, Text, Pressable, Dimensions, ActivityIndicator } from 'react-native';
import { CameraView } from 'expo-camera';

const { width, height } = Dimensions.get('window');

interface IDScannerProps {
  sessionId: string | string[];
  onComplete: (result: any) => void; 
}

export default function IDScanner({ sessionId, onComplete }: IDScannerProps) {
  const [step, setStep] = useState<'front' | 'back'>('front');
  const [loading, setLoading] = useState(false);
  const [capturedImages, setCapturedImages] = useState({ front: '', back: '' });
 const cameraRef = useRef<CameraView>(null);

  const handleCapture = async () => {
    // Check if cameraRef.current exists before calling methods
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
      });

      if (!photo) return;

      if (step === 'front') {
        setCapturedImages(prev => ({ ...prev, front: photo.uri }));
        setStep('back');
      } else {
        // Since setCapturedImages is async, we pass the current photo.uri directly
        processUpload(capturedImages.front, photo.uri);
      }
    }
  };

 const processUpload = async (frontUri: string, backUri: string) => {
    setLoading(true);
    const formData = new FormData();
    
    // Ensure sessionId is a string
    const safeSessionId = Array.isArray(sessionId) ? sessionId[0] : sessionId;
    
    formData.append('session_id', safeSessionId);
    formData.append('id_front', { 
        uri: frontUri, 
        name: 'front.jpg', 
        type: 'image/jpeg' 
    } as any);
    formData.append('id_back', { 
        uri: backUri, 
        name: 'back.jpg', 
        type: 'image/jpeg' 
    } as any);
    try {
      const response = await fetch('YOUR_API_URL/swap/id-verify/', {
        method: 'POST',
        body: formData,
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const result = await response.json();
      onComplete(result);
    } catch (error) {
      alert("Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <CameraView style={StyleSheet.absoluteFill} ref={cameraRef} facing="back">
        
        {/* The Frame Overlay */}
        <View style={styles.maskContainer}>
          <View style={styles.maskOutter} />
          <View style={styles.maskRow}>
            <View style={styles.maskOutter} />
            <View style={styles.idFrame} />
            <View style={styles.maskOutter} />
          </View>
          <View style={styles.maskOutter} />
        </View>

        <View style={styles.content}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{step === 'front' ? "STEP 1/2" : "STEP 2/2"}</Text>
          </View>
          
          <Text style={styles.title}>
            Scan {step === 'front' ? "Front of ID" : "Back of ID"}
          </Text>
          <Text style={styles.subtitle}>
            Position the {step} of your ID card within the white frame
          </Text>

          {loading ? (
            <ActivityIndicator size="large" color="#fff" />
          ) : (
            <Pressable style={styles.captureBtn} onPress={handleCapture}>
              <View style={styles.captureBtnInner} />
            </Pressable>
          )}
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  maskContainer: { ...StyleSheet.absoluteFillObject, justifyContent: 'center' },
  maskRow: { flexDirection: 'row', height: 230 },
  maskOutter: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  idFrame: {
    width: width * 0.85,
    height: 230,
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 16,
    backgroundColor: 'transparent',
  },
  content: {
    position: 'absolute',
    bottom: 60,
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 10,
  },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  title: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { color: '#ccc', textAlign: 'center', marginBottom: 30 },
  captureBtn: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureBtnInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
  },
});

