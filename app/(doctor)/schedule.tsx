import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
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

type Appointment = {
  id: number;
  patientName: string;
  time: string;
  type: "Video Consultation" | "In-person";
  status: "Confirmed" | "Pending" | "Cancelled";
  duration: string;
  reason: string;
  notes?: string;
};

export default function ScheduleScreen() {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState(new Date());

  const appointments: Appointment[] = [
    {
      id: 1,
      patientName: "Sarah Johnson",
      time: "09:00 AM",
      type: "Video Consultation",
      status: "Confirmed",
      duration: "30 min",
      reason: "Follow-up checkup",
      notes: "Patient requested to discuss new symptoms",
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
      status: "Cancelled",
      duration: "45 min",
      reason: "Physical examination",
      notes: "Patient requested to reschedule",
    },
    {
      id: 5,
      patientName: "Lisa Anderson",
      time: "04:30 PM",
      type: "Video Consultation",
      status: "Confirmed",
      duration: "30 min",
      reason: "Follow-up checkup",
    },
  ];

  const getStatusColor = (status: Appointment["status"]) => {
    switch (status) {
      case "Confirmed":
        return COLORS.success;
      case "Pending":
        return COLORS.warning;
      case "Cancelled":
        return COLORS.error;
      default:
        return COLORS.textSecondary;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  const getDayAppointments = (date: Date) => {
    // In a real app, this would filter appointments based on the selected date
    return appointments;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ParticleBackground />
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Schedule</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push("/schedule/new")}
          >
            <Ionicons name="add" size={24} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        <View style={styles.dateNavigation}>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => {
              const newDate = new Date(selectedDate);
              newDate.setDate(newDate.getDate() - 1);
              setSelectedDate(newDate);
            }}
          >
            <Ionicons
              name="chevron-back"
              size={24}
              color={COLORS.textPrimary}
            />
          </TouchableOpacity>
          <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => {
              const newDate = new Date(selectedDate);
              newDate.setDate(newDate.getDate() + 1);
              setSelectedDate(newDate);
            }}
          >
            <Ionicons
              name="chevron-forward"
              size={24}
              color={COLORS.textPrimary}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {appointments.filter((a) => a.status === "Confirmed").length}
            </Text>
            <Text style={styles.statLabel}>Confirmed</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {appointments.filter((a) => a.status === "Pending").length}
            </Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {appointments.filter((a) => a.status === "Cancelled").length}
            </Text>
            <Text style={styles.statLabel}>Cancelled</Text>
          </View>
        </View>

        <View style={styles.appointmentsList}>
          {getDayAppointments(selectedDate).map((appointment) => (
            <TouchableOpacity
              key={appointment.id}
              style={styles.appointmentCard}
              onPress={() => router.push(`/appointments/${appointment.id}`)}
            >
              <View style={styles.appointmentHeader}>
                <View style={styles.appointmentInfo}>
                  <Text style={styles.appointmentTime}>{appointment.time}</Text>
                  <Text style={styles.appointmentName}>
                    {appointment.patientName}
                  </Text>
                  <Text style={styles.appointmentType}>{appointment.type}</Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor:
                        getStatusColor(appointment.status) + "20",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      { color: getStatusColor(appointment.status) },
                    ]}
                  >
                    {appointment.status}
                  </Text>
                </View>
              </View>

              <View style={styles.appointmentDetails}>
                <View style={styles.detailItem}>
                  <Ionicons
                    name="time-outline"
                    size={16}
                    color={COLORS.textSecondary}
                  />
                  <Text style={styles.detailText}>
                    Duration: {appointment.duration}
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons
                    name="document-text-outline"
                    size={16}
                    color={COLORS.textSecondary}
                  />
                  <Text style={styles.detailText}>
                    Reason: {appointment.reason}
                  </Text>
                </View>
                {appointment.notes && (
                  <View style={styles.notesContainer}>
                    <Text style={styles.notesLabel}>Notes:</Text>
                    <Text style={styles.notesText}>{appointment.notes}</Text>
                  </View>
                )}
              </View>

              <View style={styles.appointmentActions}>
                <TouchableOpacity
                  style={[styles.actionButton, styles.rescheduleButton]}
                  onPress={() =>
                    router.push(`/appointments/${appointment.id}/reschedule`)
                  }
                >
                  <Ionicons
                    name="calendar-outline"
                    size={16}
                    color={COLORS.primary}
                  />
                  <Text style={[styles.actionText, { color: COLORS.primary }]}>
                    Reschedule
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.actionButton, styles.cancelButton]}
                  onPress={() =>
                    router.push(`/appointments/${appointment.id}/cancel`)
                  }
                >
                  <Ionicons
                    name="close-circle-outline"
                    size={16}
                    color={COLORS.error}
                  />
                  <Text style={[styles.actionText, { color: COLORS.error }]}>
                    Cancel
                  </Text>
                </TouchableOpacity>
              </View>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  dateNavigation: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  dateButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    elevation: 2,
  },
  dateText: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: "center",
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    elevation: 2,
  },
  statValue: {
    fontSize: 24,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
    textAlign: "center",
  },
  appointmentsList: {
    padding: 20,
  },
  appointmentCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    elevation: 2,
  },
  appointmentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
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
    fontSize: 18,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  appointmentType: {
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
  appointmentDetails: {
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
    marginLeft: 8,
  },
  notesContainer: {
    marginTop: 8,
    padding: 12,
    backgroundColor: COLORS.background,
    borderRadius: 8,
  },
  notesLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  notesText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
  },
  appointmentActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderWidth: 1,
  },
  rescheduleButton: {
    borderColor: COLORS.primary,
  },
  cancelButton: {
    borderColor: COLORS.error,
  },
  actionText: {
    fontSize: 14,
    fontFamily: "SpaceMono",
    marginLeft: 8,
  },
});
