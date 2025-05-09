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
  View,
} from "react-native";
import { ParticleBackground } from "../../components/ParticleBackground";
import { COLORS, SHADOWS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export default function AppointmentsScreen() {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedAppointment, setSelectedAppointment] = useState<number | null>(
    null
  );
  const scaleAnim = new Animated.Value(1);
  const fadeAnim = new Animated.Value(1);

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

  const handleAppointmentPress = (id: number) => {
    setSelectedAppointment(id);
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.5,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const appointments = [
    {
      id: 1,
      doctor: "Dr. Michael Chen",
      specialty: "Cardiology",
      date: "2024-03-20",
      time: "10:00 AM",
      type: "Virtual Consultation",
      status: "confirmed",
      duration: "30 min",
      notes: "Follow-up consultation for blood pressure management",
    },
    {
      id: 2,
      doctor: "Dr. Sarah Wilson",
      specialty: "Dermatology",
      date: "2024-03-22",
      time: "2:30 PM",
      type: "In-person Visit",
      status: "pending",
      duration: "45 min",
      notes: "Annual skin check-up",
    },
    {
      id: 3,
      doctor: "Dr. James Brown",
      specialty: "General Medicine",
      date: "2024-03-25",
      time: "11:15 AM",
      type: "Follow-up",
      status: "confirmed",
      duration: "20 min",
      notes: "Review of lab results",
    },
  ];

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const currentDate = new Date();
  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();
  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const renderCalendar = () => {
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<View key={`empty-${i}`} style={styles.calendarDay} />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const isSelected = day === selectedDate.getDate();
      const hasAppointment = appointments.some(
        (apt) => new Date(apt.date).getDate() === day
      );

      days.push(
        <Pressable
          key={day}
          style={({ pressed }) => [
            styles.calendarDay,
            isSelected && styles.selectedDay,
            hasAppointment && styles.hasAppointment,
            pressed && { transform: [{ scale: 0.95 }] },
          ]}
          onPress={() => {
            const newDate = new Date(selectedDate);
            newDate.setDate(day);
            setSelectedDate(newDate);
          }}
        >
          <Text
            style={[
              styles.dayText,
              isSelected && styles.selectedDayText,
              hasAppointment && styles.appointmentDayText,
            ]}
          >
            {day}
          </Text>
          {hasAppointment && <View style={styles.appointmentDot} />}
        </Pressable>
      );
    }

    return days;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ParticleBackground />
      <View style={styles.header}>
        <Text style={styles.title}>Schedule</Text>
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <Pressable
            style={styles.addButton}
            onPress={() => router.push("/consult")}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
          >
            <Ionicons name="add" size={20} color={COLORS.white} />
          </Pressable>
        </Animated.View>
      </View>

      <ScrollView style={styles.content}>
        {/* Calendar */}
        <View style={styles.calendarSection}>
          <View style={styles.calendarHeader}>
            {weekDays.map((day) => (
              <Text key={day} style={styles.weekDay}>
                {day}
              </Text>
            ))}
          </View>
          <View style={styles.calendarGrid}>{renderCalendar()}</View>
        </View>

        {/* Appointments List */}
        <View style={styles.appointmentsSection}>
          <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
          {appointments.map((appointment) => (
            <Animated.View
              key={appointment.id}
              style={[
                styles.appointmentCard,
                {
                  opacity: fadeAnim,
                  transform: [
                    {
                      scale: selectedAppointment === appointment.id ? 0.98 : 1,
                    },
                  ],
                },
              ]}
            >
              <Pressable
                style={({ pressed }) => [
                  styles.appointmentContent,
                  pressed && { opacity: 0.7 },
                ]}
                onPress={() => handleAppointmentPress(appointment.id)}
              >
                <View style={styles.appointmentTime}>
                  <Text style={styles.appointmentDate}>
                    {new Date(appointment.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </Text>
                  <Text style={styles.appointmentHour}>{appointment.time}</Text>
                  <Text style={styles.appointmentDuration}>
                    {appointment.duration}
                  </Text>
                </View>
                <View style={styles.appointmentInfo}>
                  <Text style={styles.appointmentTitle}>
                    {appointment.doctor}
                  </Text>
                  <Text style={styles.appointmentType}>
                    {appointment.specialty} • {appointment.type}
                  </Text>
                  <Text style={styles.appointmentNotes}>
                    {appointment.notes}
                  </Text>
                  <View style={styles.statusContainer}>
                    <View
                      style={[
                        styles.statusDot,
                        {
                          backgroundColor:
                            appointment.status === "confirmed"
                              ? COLORS.success
                              : COLORS.warning,
                        },
                      ]}
                    />
                    <Text
                      style={[
                        styles.statusText,
                        {
                          color:
                            appointment.status === "confirmed"
                              ? COLORS.success
                              : COLORS.warning,
                        },
                      ]}
                    >
                      {appointment.status.charAt(0).toUpperCase() +
                        appointment.status.slice(1)}
                    </Text>
                  </View>
                </View>
                <Pressable
                  style={({ pressed }) => [
                    styles.actionButton,
                    appointment.type === "Virtual Consultation" &&
                      styles.joinButton,
                    pressed && { opacity: 0.8 },
                  ]}
                  onPress={() => router.push("/consult")}
                >
                  <Text
                    style={[
                      styles.actionButtonText,
                      appointment.type === "Virtual Consultation" &&
                        styles.joinButtonText,
                    ]}
                  >
                    {appointment.type === "Virtual Consultation"
                      ? "Join"
                      : "View"}
                  </Text>
                </Pressable>
              </Pressable>
            </Animated.View>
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
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
  },
  calendarSection: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  calendarHeader: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: SPACING.md,
  },
  weekDay: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Medium",
    width: 40,
    textAlign: "center",
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
  },
  calendarDay: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    margin: 4,
    borderRadius: 20,
  },
  selectedDay: {
    backgroundColor: COLORS.primary,
  },
  hasAppointment: {
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  dayText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Regular",
  },
  selectedDayText: {
    color: COLORS.white,
    fontFamily: "Poppins-Bold",
  },
  appointmentDayText: {
    color: COLORS.primary,
  },
  appointmentDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
    position: "absolute",
    bottom: 4,
  },
  appointmentsSection: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Bold",
    marginBottom: SPACING.md,
  },
  appointmentCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginBottom: SPACING.sm,
    ...SHADOWS.small,
  },
  appointmentContent: {
    flexDirection: "row",
    padding: SPACING.md,
  },
  appointmentTime: {
    marginRight: SPACING.md,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 70,
  },
  appointmentDate: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Medium",
  },
  appointmentHour: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Bold",
  },
  appointmentDuration: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Regular",
    marginTop: SPACING.xs,
  },
  appointmentInfo: {
    flex: 1,
    justifyContent: "center",
  },
  appointmentTitle: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Bold",
  },
  appointmentType: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Regular",
    marginBottom: SPACING.xs,
  },
  appointmentNotes: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Regular",
    marginBottom: SPACING.xs,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: SPACING.xs,
  },
  statusText: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontFamily: "Poppins-Medium",
  },
  actionButton: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 6,
    justifyContent: "center",
    backgroundColor: COLORS.background,
    alignSelf: "center",
  },
  joinButton: {
    backgroundColor: COLORS.primary,
  },
  actionButtonText: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontFamily: "Poppins-Medium",
    color: COLORS.textPrimary,
  },
  joinButtonText: {
    color: COLORS.white,
  },
});
