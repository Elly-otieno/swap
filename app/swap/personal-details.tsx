import { sendPrimaryDetails } from "@/api/userService";
import Button from "@/components/Button";
import CustomModal from "@/components/CustomModal";
import DetailInput from "@/components/DetailInput";
import StepIndicator from "@/components/StepIndicator";
import SwapHeader from "@/components/SwapHeader";
import { colors } from "@/theme/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState, useContext } from "react";
import { useSession } from "@/context/SessionContext";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function PersonalDetailsForm() {
  const [fullName, setFullName] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [yob, setYob] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({
    fullName: "",
    idNumber: "",
    yob: "",
  });
  const [modalVisible, setModalVisible] = useState(false);

  const { sessionId } = useSession();

  const router = useRouter();
  const isFormInvalid = !fullName.trim() || !idNumber.trim() || !yob.trim();

  const validateForm = () => {
    const newErrors = { fullName: "", idNumber: "", yob: "" };
    const currentYear = new Date().getFullYear();

    if (!fullName.trim()) {
      newErrors.fullName = "Name is required";
    } else if (/\d/.test(fullName)) {
      newErrors.fullName = "Names should not contain numbers";
    } else if (fullName.trim().split(/\s+/).length < 2) {
      newErrors.fullName = "Please provide at least two names";
    }

    if (!idNumber.trim()) {
      newErrors.idNumber = "ID number is required";
    } else if (idNumber.length < 6 || idNumber.length > 9) {
      newErrors.idNumber = "Please enter a valid ID number (6-9 digits)";
    }

    const yobNum = parseInt(yob);
    if (!yob) {
      newErrors.yob = "Year of Birth is required";
    } else if (!/^\d{4}$/.test(yob)) {
      newErrors.yob = "Enter a valid 4-digit year";
    } else if (yobNum > currentYear - 18) {
      newErrors.yob = "You must be at least 18 years old";
    } else if (yobNum < 1920) {
      newErrors.yob = "Please enter a valid year";
    }

    setErrors(newErrors);
    return Object.values(newErrors).every((err) => err === "");
  };

  const hasErrors = Object.values(errors).some((msg) => msg !== "");
  const isButtonDisabled = isFormInvalid || hasErrors || loading;

  const handleContinue = async () => {
    const isValid = validateForm();
    if (isValid) {
      try {
        setLoading(true);
        const result = await sendPrimaryDetails(
          sessionId as string,
          fullName,
          idNumber,
          yob,
        );

        console.log('[Result ]......', result);
        
        if (result.passed && result.didit_session?.url) {
          console.log('RESULT & SESSION_ID', result, 'sesssion', sessionId);
          
          router.push({
            pathname: "/swap/face-scan",
            params: { diditUrl: result.didit_session.url, },
          });
        } else {
          setModalVisible(true);
        }
      } catch (error) {
        console.error("[ERROR]", error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleClose = () => {
    setModalVisible(false);
    setTimeout(() => {
      router.replace("/");
    }, 100);
  };

  return (
    <View style={styles.mainWrapper}>
      <SwapHeader
        title="Personal Details"
        showBack={true}
        onHelp={() => alert("Please enter details as they appear on your ID.")}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <StepIndicator total={6} current={2} />

        <Text style={styles.title}>Enter Your Details</Text>

        <View style={styles.card}>
          <DetailInput
            icon="person"
            label="Full Name"
            value={fullName}
            onChangeText={(text) => {
              setFullName(text);
              if (errors.fullName) setErrors({ ...errors, fullName: "" });
            }}
            placeholder="John Doe Mwangi"
            error={errors.fullName}
          />

          <DetailInput
            icon="badge"
            label="ID Number"
            value={idNumber}
            onChangeText={(text) => {
              setIdNumber(text);
              if (errors.idNumber) setErrors({ ...errors, idNumber: "" });
            }}
            placeholder="12345678"
            error={errors.idNumber}
          />

          <DetailInput
            icon="calendar-today"
            label="Year of Birth"
            value={yob}
            onChangeText={(text) => {
              setYob(text);
              if (errors.yob) setErrors({ ...errors, yob: "" });
            }}
            placeholder="1985"
            keyboardType="number-pad"
            error={errors.yob}
          />
        </View>

        {/* <View style={styles.backupContainer}>
          <Text style={styles.label}>Backup Phone Number (Optional)</Text>
          <TextInput
            placeholder="0712345678"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={styles.input}
          />
        </View> */}

        <View style={styles.infoBox}>
          <MaterialIcons name="info" size={20} color="#1565C0" />
          <Text style={styles.infoText}>
            We'll use these details to verify your identity
          </Text>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <Button
          disabled={isButtonDisabled}
          loading={loading}
          onPress={handleContinue}
        >
          Continue to Verification
        </Button>

        <Pressable style={styles.helpButton}>
          <Text style={styles.helpText}>I need help</Text>
          <MaterialIcons
            name="chevron-right"
            size={16}
            color={colors.primary}
          />
        </Pressable>
      </View>
      <CustomModal
        visible={modalVisible}
        onClose={() => handleClose()}
        title="Identity Verification Failed"
        icon="error"
        iconColor={colors.danger}
        description="Sorry we cannot proceed to replace your line. Please visit safaricom customer care desk near you to be assisted. Thank you"
      />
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
    paddingHorizontal: 16,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
    color: colors.textPrimary,
  },
  card: {
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 20,
  },
  backupContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    marginBottom: 8,
    color: colors.textSecondary,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 12,
  },
  infoBox: {
    flexDirection: "row",
    gap: 8,
    backgroundColor: "#E3F2FD",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  infoText: {
    fontSize: 13,
    color: "#1565C0",
    flex: 1,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 34,
    gap: 16,
  },
  helpButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  helpText: {
    color: colors.primary,
    fontWeight: "600",
  },
});
