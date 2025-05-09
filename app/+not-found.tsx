import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Ionicons } from "@expo/vector-icons";
import { Link, Stack } from "expo-router";
import { Dimensions, StyleSheet, View } from "react-native";
import { ParticleBackground } from "../components/ParticleBackground";
import { COLORS } from "../constants/theme";

const { width } = Dimensions.get("window");

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Page Not Found" }} />
      <ThemedView style={styles.container}>
        <ParticleBackground />
        <View style={styles.content}>
          <ThemedText type="title" style={styles.title}>
            Oops! Page Not Found
          </ThemedText>

          <ThemedText type="default" style={styles.description}>
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved.
          </ThemedText>

          <View style={styles.actions}>
            <Link href="/" style={styles.button}>
              <Ionicons name="home" size={20} color={COLORS.white} />
              <ThemedText type="link" style={styles.buttonText}>
                Go to Home
              </ThemedText>
            </Link>

            <Link href="/" style={[styles.button, styles.secondaryButton]}>
              <Ionicons name="arrow-back" size={20} color={COLORS.primary} />
              <ThemedText
                type="link"
                style={[styles.buttonText, styles.secondaryButtonText]}
              >
                Go Back
              </ThemedText>
            </Link>
          </View>

          <View style={styles.helpSection}>
            <ThemedText type="default" style={styles.helpTitle}>
              Need Help?
            </ThemedText>
            <ThemedText type="default" style={styles.helpText}>
              Contact our support team or check our FAQ section
            </ThemedText>
            <Link href="/support" style={styles.helpLink}>
              <ThemedText type="link" style={styles.helpLinkText}>
                Get Support
              </ThemedText>
            </Link>
          </View>
        </View>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    marginBottom: 12,
    textAlign: "center",
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 32,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
    lineHeight: 24,
  },
  actions: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 40,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 8,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontFamily: "SpaceMono",
  },
  secondaryButton: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  secondaryButtonText: {
    color: COLORS.primary,
  },
  helpSection: {
    alignItems: "center",
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 16,
    width: "100%",
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  helpTitle: {
    fontSize: 18,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
    marginBottom: 8,
  },
  helpText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
    textAlign: "center",
    marginBottom: 12,
  },
  helpLink: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  helpLinkText: {
    color: COLORS.primary,
    fontSize: 14,
    fontFamily: "SpaceMono",
  },
});
