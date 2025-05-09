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
import { ParticleBackground } from "../../components/ParticleBackground";
import { COLORS } from "../../constants/theme";

type MenuItem = {
  id: number;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: string;
  color?: string;
};

export default function ProfileScreen() {
  const router = useRouter();

  const doctorInfo = {
    name: "Dr. John Smith",
    specialty: "Cardiologist",
    experience: "15 years",
    rating: 4.8,
    patients: 156,
    consultations: 1200,
    education: [
      {
        degree: "MD",
        institution: "Harvard Medical School",
        year: "2008",
      },
      {
        degree: "Residency in Cardiology",
        institution: "Johns Hopkins Hospital",
        year: "2012",
      },
    ],
    certifications: [
      "Board Certified in Cardiology",
      "Advanced Cardiac Life Support",
      "Basic Life Support",
    ],
  };

  const menuItems: MenuItem[] = [
    {
      id: 1,
      title: "Edit Profile",
      icon: "person-outline",
      route: "/profile/edit",
    },
    {
      id: 2,
      title: "Account Settings",
      icon: "settings-outline",
      route: "/profile/settings",
    },
    {
      id: 3,
      title: "Notifications",
      icon: "notifications-outline",
      route: "/profile/notifications",
    },
    {
      id: 4,
      title: "Privacy & Security",
      icon: "shield-outline",
      route: "/profile/privacy",
    },
    {
      id: 5,
      title: "Help & Support",
      icon: "help-circle-outline",
      route: "/profile/support",
    },
    {
      id: 6,
      title: "Logout",
      icon: "log-out-outline",
      route: "/auth/login",
      color: COLORS.error,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ParticleBackground />
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <View style={styles.profileHeader}>
            <Image
              source={{ uri: "https://i.pravatar.cc/300" }}
              style={styles.profileImage}
            />
            <View style={styles.profileInfo}>
              <Text style={styles.name}>{doctorInfo.name}</Text>
              <Text style={styles.specialty}>{doctorInfo.specialty}</Text>
              <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{doctorInfo.experience}</Text>
                  <Text style={styles.statLabel}>Experience</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{doctorInfo.rating}</Text>
                  <Text style={styles.statLabel}>Rating</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{doctorInfo.patients}</Text>
                  <Text style={styles.statLabel}>Patients</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Education</Text>
          {doctorInfo.education.map((edu, index) => (
            <View key={index} style={styles.educationItem}>
              <Text style={styles.degree}>{edu.degree}</Text>
              <Text style={styles.institution}>{edu.institution}</Text>
              <Text style={styles.year}>{edu.year}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Certifications</Text>
          {doctorInfo.certifications.map((cert, index) => (
            <View key={index} style={styles.certificationItem}>
              <Ionicons
                name="checkmark-circle"
                size={20}
                color={COLORS.success}
              />
              <Text style={styles.certificationText}>{cert}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => router.push(item.route)}
            >
              <View style={styles.menuItemLeft}>
                <Ionicons
                  name={item.icon}
                  size={24}
                  color={item.color || COLORS.textPrimary}
                />
                <Text
                  style={[
                    styles.menuItemText,
                    item.color && { color: item.color },
                  ]}
                >
                  {item.title}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={24}
                color={COLORS.textSecondary}
              />
            </TouchableOpacity>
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
    padding: 20,
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    fontSize: 24,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Bold",
    marginBottom: 4,
  },
  specialty: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Medium",
    marginBottom: 12,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 18,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Bold",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Regular",
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Bold",
    marginBottom: 16,
  },
  educationItem: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  degree: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Bold",
    marginBottom: 4,
  },
  institution: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Medium",
    marginBottom: 4,
  },
  year: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Regular",
  },
  certificationItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  certificationText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Medium",
    marginLeft: 12,
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuItemText: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Medium",
    marginLeft: 12,
  },
});
