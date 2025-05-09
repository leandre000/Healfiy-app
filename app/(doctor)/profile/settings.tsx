import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ParticleBackground } from "../../../components/ParticleBackground";
import { COLORS } from "../../../constants/theme";

type SettingSection = {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  route?: string;
  items?: {
    id: string;
    title: string;
    description: string;
    icon: keyof typeof Ionicons.glyphMap;
    route?: string;
  }[];
};

export default function ProfileSettingsScreen() {
  const router = useRouter();

  const sections: SettingSection[] = [
    {
      id: "profile",
      title: "Edit Profile",
      icon: "person-outline",
      color: COLORS.primary,
      items: [
        {
          id: "profile-picture",
          title: "Profile Picture",
          description: "Change your profile picture",
          icon: "camera-outline",
          route: "/profile/edit/picture",
        },
        {
          id: "personal-info",
          title: "Personal Information",
          description: "Update your name, email, and other details",
          icon: "person-outline",
          route: "/profile/edit/info",
        },
        {
          id: "password",
          title: "Change Password",
          description: "Update your password",
          icon: "lock-closed-outline",
          route: "/profile/edit/password",
        },
      ],
    },
    {
      id: "account",
      title: "Account Settings",
      icon: "settings-outline",
      color: COLORS.info,
      items: [
        {
          id: "language",
          title: "Language",
          description: "Change app language",
          icon: "language-outline",
          route: "/profile/settings/language",
        },
        {
          id: "theme",
          title: "Theme",
          description: "Change app theme",
          icon: "color-palette-outline",
          route: "/profile/settings/theme",
        },
        {
          id: "timezone",
          title: "Timezone",
          description: "Set your timezone",
          icon: "time-outline",
          route: "/profile/settings/timezone",
        },
      ],
    },
    {
      id: "notifications",
      title: "Notifications",
      icon: "notifications-outline",
      color: COLORS.warning,
      items: [
        {
          id: "app-notifications",
          title: "App Notifications",
          description: "Manage app notifications",
          icon: "notifications-outline",
          route: "/profile/settings/notifications/app",
        },
        {
          id: "email-notifications",
          title: "Email Notifications",
          description: "Manage email notifications",
          icon: "mail-outline",
          route: "/profile/settings/notifications/email",
        },
        {
          id: "sms-notifications",
          title: "SMS Notifications",
          description: "Manage SMS notifications",
          icon: "chatbubble-outline",
          route: "/profile/settings/notifications/sms",
        },
      ],
    },
    {
      id: "privacy",
      title: "Privacy & Security",
      icon: "shield-outline",
      color: COLORS.success,
      items: [
        {
          id: "data-privacy",
          title: "Data Privacy",
          description: "Manage your data privacy settings",
          icon: "shield-checkmark-outline",
          route: "/profile/settings/privacy/data",
        },
        {
          id: "security",
          title: "Security",
          description: "Manage security settings",
          icon: "lock-closed-outline",
          route: "/profile/settings/privacy/security",
        },
        {
          id: "two-factor",
          title: "Two-Factor Authentication",
          description: "Enable or disable 2FA",
          icon: "key-outline",
          route: "/profile/settings/privacy/2fa",
        },
      ],
    },
    {
      id: "support",
      title: "Help & Support",
      icon: "help-circle-outline",
      color: COLORS.error,
      items: [
        {
          id: "faq",
          title: "FAQ",
          description: "Frequently asked questions",
          icon: "help-circle-outline",
          route: "/support/faq",
        },
        {
          id: "contact",
          title: "Contact Support",
          description: "Get in touch with our support team",
          icon: "mail-outline",
          route: "/support/contact",
        },
        {
          id: "feedback",
          title: "Send Feedback",
          description: "Help us improve the app",
          icon: "chatbubble-ellipses-outline",
          route: "/support/feedback",
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ParticleBackground />
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>Settings</Text>
        </View>

        <View style={styles.profileSection}>
          <Image
            source={{ uri: "https://via.placeholder.com/100" }}
            style={styles.profileImage}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Dr. Smith</Text>
            <Text style={styles.profileEmail}>dr.smith@example.com</Text>
          </View>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => router.push("/profile/edit")}
          >
            <Ionicons name="pencil" size={20} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.sections}>
          {sections.map((section) => (
            <View key={section.id} style={styles.section}>
              <View style={styles.sectionHeader}>
                <View
                  style={[
                    styles.sectionIcon,
                    { backgroundColor: section.color + "20" },
                  ]}
                >
                  <Ionicons
                    name={section.icon}
                    size={24}
                    color={section.color}
                  />
                </View>
                <Text style={styles.sectionTitle}>{section.title}</Text>
              </View>

              <View style={styles.sectionItems}>
                {section.items?.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.sectionItem}
                    onPress={() => router.push(item.route!)}
                  >
                    <View style={styles.itemInfo}>
                      <View
                        style={[
                          styles.itemIcon,
                          { backgroundColor: section.color + "20" },
                        ]}
                      >
                        <Ionicons
                          name={item.icon}
                          size={20}
                          color={section.color}
                        />
                      </View>
                      <View style={styles.itemText}>
                        <Text style={styles.itemTitle}>{item.title}</Text>
                        <Text style={styles.itemDescription}>
                          {item.description}
                        </Text>
                      </View>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={COLORS.textSecondary}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}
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
    alignItems: "center",
    padding: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    elevation: 2,
  },
  title: {
    fontSize: 24,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    borderRadius: 16,
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    elevation: 2,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  profileName: {
    fontSize: 18,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
  },
  editButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary + "20",
    justifyContent: "center",
    alignItems: "center",
  },
  sections: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 18,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
  },
  sectionItems: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    elevation: 2,
  },
  sectionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  itemInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  itemIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  itemText: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
  },
});
