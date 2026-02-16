import Button from "@/components/Button";
import StepIndicator from "@/components/StepIndicator";
import SwapHeader from "@/components/SwapHeader";
import { colors } from "@/theme/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Question = {
  id: string;
  question: string;
  correctAnswer: string;
};

const QUESTION_BANK: Question[] = [
  {
    id: "1",
    question: "What is your M-PESA FULIZA limit?",
    correctAnswer: "2000",
  },
  { id: "2", question: "Last amount sent via M-PESA?", correctAnswer: "500" },
  { id: "3", question: "Year you registered your SIM?", correctAnswer: "2019" },
  {
    id: "4",
    question: "Your primary Safaricom town?",
    correctAnswer: "Nairobi",
  },
  { id: "5", question: "Approx monthly airtime spend?", correctAnswer: "1000" },
  { id: "6", question: "Last bundle purchased?", correctAnswer: "Data" },
];

export default function SecurityQuestionsScreen() {
  const router = useRouter();
  const [answer, setAnswer] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [attempted, setAttempted] = useState(0);
  const [showFailModal, setShowFailModal] = useState(false);

  const selectedQuestions = useMemo(() => {
    return [...QUESTION_BANK].sort(() => 0.5 - Math.random()).slice(0, 5);
  }, []);

  const currentQuestion = selectedQuestions[currentIndex];
  const passed = correctCount >= 3;

  const handleSubmit = () => {
    if (!currentQuestion) return;

    const isCorrect =
      answer.trim().toLowerCase() ===
      currentQuestion.correctAnswer.toLowerCase();

    const newCorrectCount = isCorrect ? correctCount + 1 : correctCount;
    const newAttempted = attempted + 1;

    if (isCorrect) setCorrectCount(newCorrectCount);
    setAttempted(newAttempted);
    setAnswer("");

    // If already reached passing threshold
    if (newCorrectCount >= 3) return;

    // If failed to reach threshold within 5 attempts
    if (newAttempted >= 5) {
      setShowFailModal(true);
      return;
    }

    setCurrentIndex((i) => i + 1);
  };

  const handleReset = () => {
    setShowFailModal(false);
    setCurrentIndex(0);
    setCorrectCount(0);
    setAttempted(0);
    setAnswer("");
  };

  return (
    <View style={styles.mainWrapper}>
      <SwapHeader title="Security Verification" showBack />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <StepIndicator total={6} current={5} />

          <View style={styles.infoBox}>
            <MaterialIcons name="info" size={20} color="#1565c0" />
            <Text style={styles.infoText}>
              To verify ownership, answer 3 out of 5 questions correctly.
            </Text>
          </View>

          {!passed ? (
            <View style={styles.questionContainer}>
              <View style={styles.progressPill}>
                <Text style={styles.progressText}>
                  Question {attempted + 1} of 5
                </Text>
              </View>

              <View style={styles.card}>
                <Text style={styles.question}>{currentQuestion?.question}</Text>

                <TextInput
                  value={answer}
                  onChangeText={setAnswer}
                  placeholder="Enter answer"
                  style={styles.input}
                  autoFocus
                />
              </View>
            </View>
          ) : (
            <View style={styles.successBox}>
              <View style={styles.successCircle}>
                <MaterialIcons
                  name="verified-user"
                  size={60}
                  color={colors.primary}
                />
              </View>
              <Text style={styles.successTitle}>Ownership Verified</Text>
              <Text style={styles.successSubtitle}>
                You have successfully answered the security questions.
              </Text>
            </View>
          )}
        </ScrollView>

        <View style={styles.footer}>
          {!passed ? (
            <Button onPress={handleSubmit} disabled={!answer.trim()}>
              Submit Answer
            </Button>
          ) : (
            <Button onPress={() => router.push("/swap/simex")}>Proceed</Button>
          )}
        </View>
      </KeyboardAvoidingView>

      {/* Reusable Modal logic integrated */}
      {showFailModal && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <MaterialIcons name="error-outline" size={50} color="#d32f2f" />
            <Text style={styles.modalTitle}>Verification Failed</Text>
            <Text style={styles.modalText}>
              You did not answer enough questions correctly to verify ownership.
            </Text>
            <Button onPress={handleReset}>Retry Verification</Button>
          </View>
        </View>
      )}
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
  },
  infoBox: {
    flexDirection: "row",
    backgroundColor: "#e3f2fd",
    padding: 14,
    borderRadius: 12,
    gap: 10,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#bbdefb",
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: "#1565c0",
    lineHeight: 20,
  },
  questionContainer: {
    alignItems: "center",
  },
  progressPill: {
    backgroundColor: "#f5f5f5",
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 16,
  },
  progressText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.textSecondary,
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  question: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: 24,
  },
  input: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
    fontSize: 18,
    paddingVertical: 10,
    textAlign: "center",
    color: colors.textPrimary,
    marginBottom: 10,
  },
  successBox: {
    alignItems: "center",
    paddingTop: 40,
  },
  successCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(0, 168, 81, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.textPrimary,
  },
  successSubtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: 8,
    paddingHorizontal: 20,
  },
  footer: {
    padding: 20,
    paddingBottom: Platform.OS === "ios" ? 34 : 20,
    backgroundColor: colors.backgroundLight,
  },
  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modalBox: {
    width: "85%",
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 20,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
  },
  modalText: {
    textAlign: "center",
    color: colors.textSecondary,
    marginBottom: 24,
    lineHeight: 20,
  },
});
