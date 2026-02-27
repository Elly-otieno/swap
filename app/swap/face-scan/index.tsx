// import StepIndicator from "@/components/StepIndicator";
// import SwapHeader from "@/components/SwapHeader";
// import InstructionItem from "@/components/InstructionItem";
// import Button from "@/components/Button";
// import { colors } from "@/theme/colors";
// import { MaterialIcons } from "@expo/vector-icons";
// import { useRouter } from "expo-router";
// import React, { useState } from "react";
// import { ScrollView, StyleSheet, Text, View } from "react-native";
// import BiometricVisual from "@/components/BiometricVisual";

// interface InstructionProps {
//   icon: React.ComponentProps<typeof MaterialIcons>["name"];
//   label: string;
// }

// export default function FaceVerificationIntro() {
//   const [loading, setLoading] = useState(false);
//   const router = useRouter();

//   const handleContinue = () => {
//     setLoading(true);
//     setTimeout(() => {
//       router.push("/swap/face-scan/face-scan");
//     }, 1000);
//     setLoading(false);
//   };

//   return (
//     <View style={styles.wrapper}>
//       <SwapHeader title="Verification" showBack />

//       <ScrollView
//         contentContainerStyle={styles.content}
//         showsVerticalScrollIndicator={false}
//       >
//         <StepIndicator total={6} current={3} />

//         <Text style={styles.title}>Verify Your Identity</Text>

//         <BiometricVisual />

//         <View style={styles.instructions}>
//           <InstructionItem icon="light-mode" text="Find good lighting" />
//           <InstructionItem icon="visibility" text="Remove glasses and hats" />
//           <InstructionItem
//             icon="center-focus-strong"
//             text="Keep your face centered"
//           />
//         </View>

//         <View style={styles.securityBox}>
//           <MaterialIcons
//             name="verified-user"
//             size={20}
//             color={colors.primary}
//             style={{ marginTop: 2 }}
//           />
//           <Text style={styles.securityText}>
//             Your biometric data is never stored — only a secure proof is used
//             for identity verification.
//           </Text>
//         </View>
//       </ScrollView>

//       <View style={styles.footer}>
//         <Button loading={loading} onPress={handleContinue}>
//           Start Face Scan
//         </Button>

//         <Text style={styles.helperText}>This will take about 10 seconds</Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   wrapper: {
//     flex: 1,
//     backgroundColor: colors.backgroundLight,
//   },
//   content: {
//     paddingHorizontal: 20,
//     paddingBottom: 30,
//   },
//   title: {
//     textAlign: "center",
//     fontSize: 22,
//     fontWeight: "bold",
//     marginVertical: 16,
//     color: colors.textPrimary,
//   },
//   circleWrapper: {
//     alignItems: "center",
//     marginVertical: 24,
//   },
//   circleOuter: {
//     width: 200,
//     height: 200,
//     borderRadius: 100,
//     borderWidth: 2,
//     borderStyle: "dashed",
//     borderColor: colors.primary,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   circleInner: {
//     width: 170,
//     height: 170,
//     borderRadius: 85,
//     backgroundColor: "rgba(0,168,81,0.08)",
//     alignItems: "center",
//     justifyContent: "center",
//   },

//   instructions: {
//     gap: 12,
//     marginBottom: 20,
//   },
//   securityBox: {
//     flexDirection: "row",
//     gap: 10,
//     padding: 16,
//     borderRadius: 12,
//     backgroundColor: "#E8F5E9",
//     borderWidth: 1,
//     borderColor: "rgba(0,168,81,0.2)",
//   },
//   securityText: {
//     flex: 1,
//     fontSize: 13,
//     lineHeight: 18,
//     color: colors.textPrimary,
//   },
//   footer: {
//     paddingHorizontal: 20,
//     paddingBottom: 30,
//   },
//   helperText: {
//     textAlign: "center",
//     fontSize: 12,
//     color: colors.textSecondary,
//     marginTop: 8,
//   },
// });

import { WebView } from "react-native-webview";
import { useRouter, useLocalSearchParams } from "expo-router";
import { StatusBar, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/theme/colors";
import { useCallback, useEffect } from "react"; 
import { useSession } from "@/context/SessionContext";
import { useCameraPermissions } from 'expo-camera';

export default function FaceScan() {
  const { diditUrl } = useLocalSearchParams<{ diditUrl: string }>();
  const { sessionId } = useSession();
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();

  useEffect(() => {
    if (!permission || permission.status !== 'granted') {
      requestPermission();
    }
  }, [permission]);

  const handleNavigation = useCallback((request: any) => {
    const { url } = request;

    console.log("WebView trying to load:", url);

    //Primary deep link 
    if (url.startsWith("swap://kyc-complete")) {
      const match = url.match(/session_id=([^&]+)/);
      const id = match ? match[1] : null;

      if (id) {
        router.replace({
          pathname: "/swap/face-scan/face-scan",
          params: { sessionId: id },
        });
      }

      return false;
    }

    //FALLBACK: Didit hitting webhook inside WebView
    if (url.includes("/didit/webhook/")) {
      console.log("Fallback triggered — webhook detected in WebView");

      const statusMatch = url.match(/status=([^&]+)/);
      const status = statusMatch ? statusMatch[1] : null;

      console.log("verification status:", status);

      // Move to result screen anyway
      if (sessionId) {
        router.replace({
          pathname: "/swap/face-scan/face-scan",
        });
      }

      return false;
    }

    return true;
  }, [sessionId]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.primary }}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <View style={{ flex: 1, paddingTop: 20 }}>
      <WebView
        source={{ uri: diditUrl }}
        javaScriptEnabled
        domStorageEnabled
        originWhitelist={["*"]}
        startInLoadingState
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        allowsFullscreenVideo
        androidHardwareAccelerationDisabled={false}
        onShouldStartLoadWithRequest={handleNavigation}
        onPermissionRequest={(request: any) => {
          request.grant(request.resources);
        }}
      />
      </View>
    </SafeAreaView>
  );
}