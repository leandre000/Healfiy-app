import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { HealthCard } from "../../components/HealthCard";
import { ParticleBackground } from "../../components/ParticleBackground";
import { COLORS, SHADOWS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export default function HomeScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = React.useState(3);

  const handleNotificationPress = () => {
    setNotifications(0);
    // Navigate to notifications screen
  };

  const healthTips = [
    {
      id: 1,
      title: "Stay Hydrated",
      description: "Drink 8 glasses of water daily",
      icon: "water-outline" as const,
    },
    {
      id: 2,
      title: "Daily Exercise",
      description: "30 minutes of moderate activity",
      icon: "fitness-outline" as const,
    },
    {
      id: 3,
      title: "Healthy Sleep",
      description: "Aim for 7-8 hours of sleep",
      icon: "moon-outline" as const,
    },
  ];

  const recentActivities = [
    {
      id: 1,
      title: "Blood Pressure Check",
      time: "2 hours ago",
      value: "120/80",
      icon: "heart-outline" as const,
    },
    {
      id: 2,
      title: "Medication Reminder",
      time: "4 hours ago",
      value: "Completed",
      icon: "medical-outline" as const,
    },
    {
      id: 3,
      title: "Daily Steps",
      time: "6 hours ago",
      value: "8,500 steps",
      icon: "footsteps-outline" as const,
    },
  ];

  const quickAccess = [
    {
      id: 1,
      title: "Medications",
      icon: "medical-outline" as const,
      color: COLORS.primary,
    },
    {
      id: 2,
      title: "Records",
      icon: "document-text-outline" as const,
      color: COLORS.secondary,
    },
    {
      id: 3,
      title: "Lab Results",
      icon: "flask-outline" as const,
      color: COLORS.accent,
    },
    {
      id: 4,
      title: "Vaccines",
      icon: "shield-outline" as const,
      color: COLORS.info,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ParticleBackground />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.greeting}>Good Morning,</Text>
            <Text style={styles.name}>David</Text>
          </View>
          <TouchableOpacity
            style={styles.notificationButton}
            onPress={handleNotificationPress}
          >
            <Ionicons
              name="notifications-outline"
              size={24}
              color={COLORS.textPrimary}
            />
            {notifications > 0 && (
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationText}>{notifications}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Quick Consult Button */}
        <TouchableOpacity
          style={styles.quickConsultButton}
          onPress={() => router.push("/consult")}
        >
          <View style={styles.quickConsultContent}>
            <View style={styles.quickConsultInfo}>
              <Text style={styles.quickConsultTitle}>Start a Consultation</Text>
              <Text style={styles.quickConsultSubtitle}>
                Connect with a doctor now
              </Text>
            </View>
            <View style={styles.quickConsultIcon}>
              <Ionicons
                name="videocam-outline"
                size={32}
                color={COLORS.white}
              />
            </View>
          </View>
        </TouchableOpacity>

        {/* Quick Access */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.quickAccessGrid}>
            {quickAccess.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.quickAccessItem}
                onPress={() => router.push("/records")}
              >
                <View
                  style={[
                    styles.quickAccessIcon,
                    { backgroundColor: item.color + "20" },
                  ]}
                >
                  <Ionicons name={item.icon} size={24} color={item.color} />
                </View>
                <Text style={styles.quickAccessTitle}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Health Overview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Health Overview</Text>
          <HealthCard
            title="Blood Pressure"
            value="120/80"
            unit="mmHg"
            icon="heart-outline"
            trend="neutral"
            color={COLORS.primary}
          />
          <HealthCard
            title="Blood Sugar"
            value="5.6"
            unit="mmol/L"
            icon="fitness-outline"
            trend="down"
            color={COLORS.secondary}
          />
          <HealthCard
            title="Heart Rate"
            value="72"
            unit="bpm"
            icon="pulse-outline"
            trend="up"
            color={COLORS.accent}
          />
        </View>

        {/* Recent Activities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activities</Text>
          {recentActivities.map((activity) => (
            <View key={activity.id} style={styles.activityCard}>
              <View
                style={[
                  styles.activityIcon,
                  { backgroundColor: COLORS.primary + "20" },
                ]}
              >
                <Ionicons
                  name={activity.icon}
                  size={24}
                  color={COLORS.primary}
                />
              </View>
              <View style={styles.activityInfo}>
                <Text style={styles.activityTitle}>{activity.title}</Text>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
              <Text style={styles.activityValue}>{activity.value}</Text>
            </View>
          ))}
        </View>

        {/* Health Tips Carousel */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Health Tips</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.tipsContainer}
          >
            {healthTips.map((tip) => (
              <TouchableOpacity key={tip.id} style={styles.tipCard}>
                <View
                  style={[
                    styles.tipIconContainer,
                    { backgroundColor: COLORS.primary + "20" },
                  ]}
                >
                  <Ionicons name={tip.icon} size={24} color={COLORS.primary} />
                </View>
                <Text style={styles.tipTitle}>{tip.title}</Text>
                <Text style={styles.tipDescription}>{tip.description}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Upcoming Appointments */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming</Text>
            <TouchableOpacity onPress={() => router.push("/appointments")}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.appointmentCard}>
            <View style={styles.appointmentTime}>
              <Text style={styles.appointmentDate}>Today</Text>
              <Text style={styles.appointmentHour}>10:00 AM</Text>
            </View>
            <View style={styles.appointmentInfo}>
              <Text style={styles.appointmentTitle}>Dr. Michael Chen</Text>
              <Text style={styles.appointmentType}>
                Cardiology Consultation
              </Text>
            </View>
            <TouchableOpacity
              style={styles.joinButton}
              onPress={() => router.push("/consult")}
            >
              <Text style={styles.joinButtonText}>Join</Text>
            </TouchableOpacity>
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
  scrollView: {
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
  headerContent: {
    flex: 1,
  },
  greeting: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textSecondary,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
  },
  name: {
    fontSize: TYPOGRAPHY.fontSize.xl,
    color: COLORS.textPrimary,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: SPACING.md,
  },
  notificationBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: COLORS.accent,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  notificationText: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
  },
  quickConsultButton: {
    margin: SPACING.lg,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: SPACING.lg,
    ...SHADOWS.medium,
  },
  quickConsultContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  quickConsultInfo: {
    flex: 1,
  },
  quickConsultTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    color: COLORS.white,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    marginBottom: SPACING.xs,
  },
  quickConsultSubtitle: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.white + "CC",
    fontFamily: TYPOGRAPHY.fontFamily.regular,
  },
  quickConsultIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.white + "20",
    justifyContent: "center",
    alignItems: "center",
  },
  section: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    color: COLORS.textPrimary,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    marginBottom: SPACING.md,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  seeAll: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.primary,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },
  quickAccessGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -SPACING.xs,
  },
  quickAccessItem: {
    width: "25%",
    padding: SPACING.xs,
    alignItems: "center",
  },
  quickAccessIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.xs,
  },
  quickAccessTitle: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.textSecondary,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    textAlign: "center",
  },
  activityCard: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    alignItems: "center",
    ...SHADOWS.small,
  },
  activityIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textPrimary,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
  },
  activityTime: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
  },
  activityValue: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.primary,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },
  tipsContainer: {
    marginHorizontal: -SPACING.lg,
    paddingHorizontal: SPACING.lg,
  },
  tipCard: {
    width: 200,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.md,
    marginRight: SPACING.md,
    ...SHADOWS.small,
  },
  tipIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  tipTitle: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textPrimary,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    marginBottom: SPACING.xs,
  },
  tipDescription: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
  },
  appointmentCard: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.md,
    ...SHADOWS.small,
  },
  appointmentTime: {
    marginRight: SPACING.md,
    alignItems: "center",
    justifyContent: "center",
  },
  appointmentDate: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },
  appointmentHour: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textPrimary,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
  },
  appointmentInfo: {
    flex: 1,
    justifyContent: "center",
  },
  appointmentTitle: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textPrimary,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
  },
  appointmentType: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
  },
  joinButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
    justifyContent: "center",
  },
  joinButtonText: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },
});
