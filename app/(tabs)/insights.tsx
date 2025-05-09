import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS, SHADOWS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export default function InsightsScreen() {
  const insights = [
    {
      id: 1,
      title: "Blood Pressure Trend",
      description: "Your blood pressure has been stable over the last 30 days",
      icon: "trending-up",
      color: COLORS.success,
    },
    {
      id: 2,
      title: "Sleep Quality",
      description: "Sleep duration has improved by 15% this week",
      icon: "moon",
      color: COLORS.info,
    },
    {
      id: 3,
      title: "Activity Level",
      description: "You've reached your daily step goal 5 days this week",
      icon: "fitness",
      color: COLORS.primary,
    },
  ];

  const recommendations = [
    {
      id: 1,
      title: "Increase Water Intake",
      description: "Based on your activity level, aim for 8 glasses daily",
      icon: "water",
    },
    {
      id: 2,
      title: "Exercise Reminder",
      description: "Schedule 30 minutes of moderate exercise",
      icon: "bicycle",
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>AI Insights</Text>
        <TouchableOpacity style={styles.refreshButton}>
          <Ionicons name="refresh" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Health Overview</Text>
          {insights.map((insight) => (
            <View key={insight.id} style={styles.insightCard}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: insight.color + "20" },
                ]}
              >
                <Ionicons name={insight.icon} size={24} color={insight.color} />
              </View>
              <View style={styles.insightInfo}>
                <Text style={styles.insightTitle}>{insight.title}</Text>
                <Text style={styles.insightDescription}>
                  {insight.description}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AI Recommendations</Text>
          {recommendations.map((recommendation) => (
            <View key={recommendation.id} style={styles.recommendationCard}>
              <View style={styles.recommendationInfo}>
                <Text style={styles.recommendationTitle}>
                  {recommendation.title}
                </Text>
                <Text style={styles.recommendationDescription}>
                  {recommendation.description}
                </Text>
              </View>
              <Ionicons
                name={recommendation.icon}
                size={24}
                color={COLORS.primary}
              />
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.quickActionItem}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: COLORS.primary + "20" },
                ]}
              >
                <Ionicons name="analytics" size={24} color={COLORS.primary} />
              </View>
              <Text style={styles.quickActionText}>Detailed Analysis</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionItem}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: COLORS.secondary + "20" },
                ]}
              >
                <Ionicons name="download" size={24} color={COLORS.secondary} />
              </View>
              <Text style={styles.quickActionText}>Export Data</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionItem}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: COLORS.info + "20" },
                ]}
              >
                <Ionicons name="share" size={24} color={COLORS.info} />
              </View>
              <Text style={styles.quickActionText}>Share Report</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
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
    fontFamily: TYPOGRAPHY.fontFamily.bold,
  },
  refreshButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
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
  insightCard: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.small,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  insightInfo: {
    flex: 1,
  },
  insightTitle: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textPrimary,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    marginBottom: SPACING.xs,
  },
  insightDescription: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
  },
  recommendationCard: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.small,
  },
  recommendationInfo: {
    flex: 1,
  },
  recommendationTitle: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textPrimary,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    marginBottom: SPACING.xs,
  },
  recommendationDescription: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  quickActionItem: {
    alignItems: "center",
    flex: 1,
  },
  quickActionText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    marginTop: SPACING.xs,
  },
});
