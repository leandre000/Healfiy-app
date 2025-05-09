import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Animated,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { ParticleBackground } from "../../components/ParticleBackground";
import { COLORS, SHADOWS, SPACING, TYPOGRAPHY } from "../../constants/theme";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function SupportScreen() {
  const router = useRouter();
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [scaleAnim] = useState(new Animated.Value(1));

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const faqs: FAQItem[] = [
    {
      id: 1,
      question: "How do I schedule a video consultation?",
      answer:
        "To schedule a video consultation, go to the Consult tab and select a doctor. Click on their profile and choose an available time slot. You'll receive a confirmation email with the meeting link.",
    },
    {
      id: 2,
      question: "What payment methods are accepted?",
      answer:
        "We accept all major credit cards, debit cards, and digital payment methods including Apple Pay and Google Pay. Insurance claims are also supported for eligible services.",
    },
    {
      id: 3,
      question: "How do I access my medical records?",
      answer:
        "Your medical records can be accessed through the Records section in your profile. All consultations, prescriptions, and test results are automatically updated and available for download.",
    },
    {
      id: 4,
      question: "What if I need to cancel an appointment?",
      answer:
        "You can cancel or reschedule appointments up to 24 hours before the scheduled time through the Appointments tab. Late cancellations may be subject to a fee.",
    },
  ];

  const handleFAQPress = (id: number) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      // Here you would typically send the message to your backend
      console.log("Sending message:", message);
      setMessage("");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ParticleBackground />
      <ScrollView style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Support</Text>
          <Animated.View
            style={[
              styles.settingsButton,
              { transform: [{ scale: scaleAnim }] },
            ]}
          >
            <Pressable
              onPress={() => router.push("/settings")}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
            >
              <Ionicons
                name="settings-outline"
                size={24}
                color={COLORS.textPrimary}
              />
            </Pressable>
          </Animated.View>
        </View>

        {/* FAQ Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          {faqs.map((faq) => (
            <Pressable
              key={faq.id}
              style={[
                styles.faqItem,
                expandedFAQ === faq.id && styles.expandedFaqItem,
              ]}
              onPress={() => handleFAQPress(faq.id)}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.faqQuestion}>{faq.question}</Text>
                <Ionicons
                  name={expandedFAQ === faq.id ? "chevron-up" : "chevron-down"}
                  size={20}
                  color={COLORS.textSecondary}
                />
              </View>
              {expandedFAQ === faq.id && (
                <Text style={styles.faqAnswer}>{faq.answer}</Text>
              )}
            </Pressable>
          ))}
        </View>

        {/* Contact Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Support</Text>
          <View style={styles.contactOptions}>
            <TouchableOpacity
              style={styles.contactOption}
              onPress={() => router.push("tel:+1234567890")}
            >
              <View
                style={[
                  styles.contactIcon,
                  { backgroundColor: COLORS.primary + "20" },
                ]}
              >
                <Ionicons
                  name="call-outline"
                  size={24}
                  color={COLORS.primary}
                />
              </View>
              <Text style={styles.contactTitle}>Call Us</Text>
              <Text style={styles.contactSubtitle}>24/7 Support</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.contactOption}
              onPress={() => router.push("mailto:support@telehealth.com")}
            >
              <View
                style={[
                  styles.contactIcon,
                  { backgroundColor: COLORS.secondary + "20" },
                ]}
              >
                <Ionicons
                  name="mail-outline"
                  size={24}
                  color={COLORS.secondary}
                />
              </View>
              <Text style={styles.contactTitle}>Email Us</Text>
              <Text style={styles.contactSubtitle}>Response within 24h</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Live Chat */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Live Chat</Text>
          <View style={styles.chatContainer}>
            <View style={styles.chatMessages}>
              <View style={styles.messageBubble}>
                <Text style={styles.messageText}>
                  Hello! How can I help you today?
                </Text>
                <Text style={styles.messageTime}>10:00 AM</Text>
              </View>
            </View>
            <View style={styles.chatInput}>
              <TextInput
                style={styles.input}
                placeholder="Type your message..."
                value={message}
                onChangeText={setMessage}
                placeholderTextColor={COLORS.textSecondary}
                multiline
              />
              <TouchableOpacity
                style={[
                  styles.sendButton,
                  !message.trim() && styles.sendButtonDisabled,
                ]}
                onPress={handleSendMessage}
                disabled={!message.trim()}
              >
                <Ionicons
                  name="send"
                  size={20}
                  color={message.trim() ? COLORS.white : COLORS.textSecondary}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.xxl,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Bold",
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },
  section: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Bold",
    marginBottom: SPACING.md,
  },
  faqItem: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginBottom: SPACING.sm,
    padding: SPACING.md,
    ...SHADOWS.small,
  },
  expandedFaqItem: {
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  faqHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  faqQuestion: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Medium",
    flex: 1,
    marginRight: SPACING.sm,
  },
  faqAnswer: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Regular",
    marginTop: SPACING.sm,
    lineHeight: 20,
  },
  contactOptions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  contactOption: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.md,
    marginHorizontal: SPACING.xs,
    alignItems: "center",
    ...SHADOWS.small,
  },
  contactIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  contactTitle: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Bold",
    marginBottom: SPACING.xs,
  },
  contactSubtitle: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Regular",
  },
  chatContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.md,
    ...SHADOWS.small,
  },
  chatMessages: {
    minHeight: 200,
    marginBottom: SPACING.md,
  },
  messageBubble: {
    backgroundColor: COLORS.primary + "20",
    borderRadius: 12,
    padding: SPACING.md,
    maxWidth: "80%",
    alignSelf: "flex-start",
  },
  messageText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Regular",
  },
  messageTime: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Regular",
    marginTop: SPACING.xs,
  },
  chatInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.background,
    borderRadius: 24,
    paddingHorizontal: SPACING.md,
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Regular",
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  sendButtonDisabled: {
    backgroundColor: COLORS.border,
  },
});
