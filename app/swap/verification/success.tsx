import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ScrollView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import SwapHeader from "@/components/SwapHeader";
import StepIndicator from "@/components/StepIndicator";
import Button from "@/components/Button";
import { colors } from "@/theme/colors";
import { useRouter } from "expo-router";

const Success: React.FC = () => {
  const scale = useRef(new Animated.Value(0.8)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const router = useRouter();

  return (
    <View style={styles.mainWrapper}>
      <SwapHeader title="Identity Verified" showBack={false} />

      <ScrollView 
        style={styles.container} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <StepIndicator total={6} current={4} />

        <View style={styles.content}>
          <Animated.View
            style={[
              styles.successCircle,
              { transform: [{ scale }], opacity },
            ]}
          >
            <MaterialIcons name="check" size={70} color="#fff" />
          </Animated.View>

          <Text style={styles.title}>Identity Verified!</Text>
          <Text style={styles.subtitle}>
            We've confirmed it's really you
          </Text>

          <View style={styles.infoCard}>
            <View style={styles.iconBox}>
              <MaterialIcons
                name="shield"
                size={24}
                color={colors.primary}
              />
            </View>

            <View>
              <Text style={styles.infoTitle}>
                Biometric check completed
              </Text>
              <Text style={styles.infoSub}>
                Verification time: 8 seconds
              </Text>
            </View>
          </View>

          <View style={styles.securedRow}>
            <MaterialIcons
              name="verified-user"
              size={16}
              color="#888"
            />
            <Text style={styles.securedText}>
              Secured by blockchain verification
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
        onPress={()=>{
            router.push("/")
        }}
        >Continue to Next Step</Button> 
      </View>
    </View>
  );
};

export default Success;

const styles = StyleSheet.create({
  mainWrapper: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  content: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 30,
  },
  successCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    elevation: 6,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 6,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: "center",
    marginBottom: 24,
  },
  infoCard: {
    flexDirection: "row",
    gap: 14,
    backgroundColor: "#E8F5E9",
    padding: 18,
    borderRadius: 12,
    width: "100%",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(0,128,0,0.1)",
  },
  iconBox: {
    backgroundColor: "rgba(0,128,0,0.1)",
    padding: 8,
    borderRadius: 8,
    alignSelf: 'center'
  },
  infoTitle: {
    fontWeight: "600",
    fontSize: 16,
    color: colors.textPrimary,
  },
  infoSub: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  securedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  securedText: {
    fontSize: 12,
    color: "#888",
  },
  footer: {
    padding: 20,
    paddingBottom: 34, 
    backgroundColor: colors.backgroundLight,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
  },
});