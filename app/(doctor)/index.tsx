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
import { ParticleBackground } from "../../components/ParticleBackground";
import { COLORS } from "../../constants/theme";

type Stat = {
  id: number;
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
};

export default function DoctorDashboard() {
  const router = useRouter();

  const stats: Stat[] = [
    {
      id: 1,
      title: "Today's Appointments",
      value: "8",
      icon: "calendar",
      color: COLORS.primary,
    },
    {
      id: 2,
      title: "Total Patients",
      value: "156",
      icon: "people",
      color: COLORS.success,
    },
    {
      id: 3,
      title: "Consultations",
      value: "12",
      icon: "videocam",
      color: COLORS.warning,
    },
    {
      id: 4,
      title: "Rating",
      value: "4.8",
      icon: "star",
      color: COLORS.info,
    },
  ];

  const upcomingAppointments = [
    {
      id: 1,
      patientName: "Sarah Johnson",
      time: "09:00 AM",
      type: "Video Consultation",
      status: "Confirmed",
      duration: "30 min",
      reason: "Follow-up checkup",
    },
    {
      id: 2,
      patientName: "Michael Brown",
      time: "10:30 AM",
      type: "In-person",
      status: "Pending",
      duration: "45 min",
      reason: "Initial consultation",
    },
    {
      id: 3,
      patientName: "Emma Wilson",
      time: "02:00 PM",
      type: "Video Consultation",
      status: "Confirmed",
      duration: "30 min",
      reason: "Prescription renewal",
    },
    {
      id: 4,
      patientName: "John Davis",
      time: "03:30 PM",
      type: "In-person",
      status: "Confirmed",
      duration: "45 min",
      reason: "Physical examination",
    },
  ];

  const recentPatients = [
    {
      id: 1,
      name: "Sarah Johnson",
      lastVisit: "2024-02-15",
      nextAppointment: "2024-03-01",
      status: "Active",
    },
    {
      id: 2,
      name: "Michael Brown",
      lastVisit: "2024-02-14",
      nextAppointment: "2024-02-28",
      status: "Active",
    },
    {
      id: 3,
      name: "Emma Wilson",
      lastVisit: "2024-02-13",
      nextAppointment: "2024-02-27",
      status: "Active",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ParticleBackground />
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.name}>Dr. Smith</Text>
          </View>
          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => router.push("/notifications")}
          >
            <Ionicons
              name="notifications-outline"
              size={24}
              color={COLORS.textPrimary}
            />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          {stats.map((stat) => (
            <View key={stat.id} style={styles.statCard}>
              <View
                style={[
                  styles.statIcon,
                  { backgroundColor: stat.color + "20" },
                ]}
              >
                <Ionicons name={stat.icon} size={24} color={stat.color} />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statTitle}>{stat.title}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today&apos;s Schedule</Text>
            <TouchableOpacity onPress={() => router.push("/schedule")}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          {upcomingAppointments.map((appointment) => (
            <TouchableOpacity
              key={appointment.id}
              style={styles.appointmentCard}
              onPress={() => router.push(`/appointments/${appointment.id}`)}
            >
              <View style={styles.appointmentInfo}>
                <Text style={styles.appointmentTime}>{appointment.time}</Text>
                <Text style={styles.appointmentName}>
                  {appointment.patientName}
                </Text>
                <Text style={styles.appointmentType}>{appointment.type}</Text>
                <Text style={styles.appointmentDuration}>
                  Duration: {appointment.duration}
                </Text>
                <Text style={styles.appointmentReason}>
                  Reason: {appointment.reason}
                </Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor:
                      appointment.status === "Confirmed"
                        ? COLORS.success + "20"
                        : COLORS.warning + "20",
                  },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    {
                      color:
                        appointment.status === "Confirmed"
                          ? COLORS.success
                          : COLORS.warning,
                    },
                  ]}
                >
                  {appointment.status}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Patients</Text>
            <TouchableOpacity onPress={() => router.push("/patients")}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          {recentPatients.map((patient) => (
            <TouchableOpacity
              key={patient.id}
              style={styles.patientCard}
              onPress={() => router.push(`/patients/${patient.id}`)}
            >
              <View style={styles.patientInfo}>
                <Text style={styles.patientName}>{patient.name}</Text>
                <Text style={styles.patientDetails}>
                  Last Visit: {patient.lastVisit}
                </Text>
                <Text style={styles.patientDetails}>
                  Next Appointment: {patient.nextAppointment}
                </Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor: COLORS.success + "20",
                  },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    {
                      color: COLORS.success,
                    },
                  ]}
                >
                  {patient.status}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
          </View>
          <View style={styles.quickActions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => router.push("/consultations/new")}
            >
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: COLORS.primary + "20" },
                ]}
              >
                <Ionicons name="videocam" size={24} color={COLORS.primary} />
              </View>
              <Text style={styles.actionText}>Start Consultation</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => router.push("/patients/new")}
            >
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: COLORS.success + "20" },
                ]}
              >
                <Ionicons name="person-add" size={24} color={COLORS.success} />
              </View>
              <Text style={styles.actionText}>Add Patient</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => router.push("/schedule/new")}
            >
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: COLORS.warning + "20" },
                ]}
              >
                <Ionicons name="calendar" size={24} color={COLORS.warning} />
              </View>
              <Text style={styles.actionText}>Set Availability</Text>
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
    padding: 20,
  },
  greeting: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
  },
  name: {
    fontSize: 24,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    elevation: 2,
  },
  notificationBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.error,
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 10,
    gap: 10,
  },
  statCard: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    elevation: 2,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
  },
  section: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
  },
  seeAll: {
    fontSize: 14,
    color: COLORS.primary,
    fontFamily: "SpaceMono",
  },
  appointmentCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    elevation: 2,
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentTime: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  appointmentName: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  appointmentType: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  appointmentDuration: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  appointmentReason: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontFamily: "SpaceMono",
  },
  patientCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    elevation: 2,
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  patientDetails: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    elevation: 2,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
    textAlign: "center",
  },
});
