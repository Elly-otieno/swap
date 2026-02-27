import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, View, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from "react-native";
import { formatKenyanPhone, isValidKenyanPhone } from "../utils/formatPhone";
import Button from "./Button";
import CustomModal from "./CustomModal";
import PhoneInput from "./PhoneInput";
import StepHeader from "./StepHeader";
import StepIndicator from "./StepIndicator";
import { colors } from "@/theme/colors";
import { sendPhoneNumber } from "@/api/userService";
import { useSession } from "@/context/SessionContext";

export default function StepOneForm() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [erroModalVisible, setErrorModalVisible] = useState(false);

  const { sessionId, setSessionId } = useSession();

  const router = useRouter();

  function handleChange(text: string) {
    const formatted = formatKenyanPhone(text);
    setPhone(formatted);
  }

  async function handleVerify() {
    const digits = phone.replace(/\D/g, "");

    if (!isValidKenyanPhone(digits)) return;

    setLoading(true);

    try {
      const result = await sendPhoneNumber(phone);
      console.log('[RESULT]', result);
      
      if (!result.allowed) {
        if (result.reason == "Line not found") {
          setModalVisible(true);
        } else {
          setErrorModalVisible(true);
        }
      } else {
        setSessionId(result.session_id)
        router.push({
          pathname: "/swap/personal-details",
          // params: { sessionId: JSON.stringify(result.session_id)}
        });
      }
    } catch (error) {
      console.error("[ERROR]", error);
    } finally {
      setLoading(false);
    }
  }

  const handleClose = () => {
    setModalVisible(false);
    setTimeout(() => {
      router.replace("/");
    }, 100);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0} 
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{ flex: 1 }}>
          <StepIndicator total={6} current={1} />

          <StepHeader
            step={1}
            total={6}
            title="Which number do you want to swap?"
          />

          <PhoneInput value={phone} onChangeText={handleChange} />

          <View style={styles.buttonWrapper}>
            <Button
              loading={loading}
              disabled={!isValidKenyanPhone(phone)}
              onPress={handleVerify}
            >
              Verify Number
            </Button>
          </View>
        </View>
      </TouchableWithoutFeedback>

      <CustomModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        title="Invalid phone number"
        iconColor={colors.danger}
        description="Please enter a valid safaricom phone number"
      />

      <CustomModal
        visible={erroModalVisible}
        onClose={() => handleClose()}
        title=""
        icon="error"
        iconColor={colors.danger}
        description="Sorry we cannot proceed to replace your line..."
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  buttonWrapper: {
    marginTop: "auto", 
    paddingVertical: 24,
  }
});
