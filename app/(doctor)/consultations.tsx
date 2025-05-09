import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { ParticleBackground } from "../../components/ParticleBackground";
import { COLORS } from "../../constants/theme";

type Consultation = {
  id: number;
  patientName: string;
  date: string;
  time: string;
  type: "Video Consultation" | "In-person";
  status: "Scheduled" | "In Progress" | "Completed" | "Cancelled";
  duration: string;
  reason: string;
  notes?: string;
  recordingUrl?: string;
  transcriptUrl?: string;
};

export default function ConsultationsScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const consultations: Consultation[] = [
    {
      id: 1,
      patientName: "Sarah Johnson",
      date: "2024-02-20",
      time: "09:00 AM",
      type: "Video Consultation",
      status: "Scheduled",
      duration: "30 min",
      reason: "Follow-up checkup",
      notes: "Patient requested to discuss new symptoms",
    },
    {
      id: 2,
      patientName: "Michael Brown",
      date: "2024-02-20",
      time: "10:30 AM",
      type: "In-person",
      status: "In Progress",
      duration: "45 min",
      reason: "Initial consultation",
    },
    {
      id: 3,
      patientName: "Emma Wilson",
      date: "2024-02-19",
      time: "02:00 PM",
      type: "Video Consultation",
      status: "Completed",
      duration: "30 min",
      reason: "Prescription renewal",
      recordingUrl: "https://example.com/recording1",
      transcriptUrl: "https://example.com/transcript1",
    },
    {
      id: 4,
      patientName: "John Davis",
      date: "2024-02-19",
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
      date: "2024-02-18",
      time: "04:30 PM",
      type: "Video Consultation",
      status: "Completed",
      duration: "30 min",
      reason: "Follow-up checkup",
      recordingUrl: "https://example.com/recording2",
      transcriptUrl: "https://example.com/transcript2",
    },
  ];

  const filteredConsultations = consultations.filter((consultation) =>
    consultation.patientName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: Consultation["status"]) => {
    switch (status) {
      case "Scheduled":
        return COLORS.primary;
      case "In Progress":
        return COLORS.warning;
      case "Completed":
        return COLORS.success;
      case "Cancelled":
        return COLORS.error;
      default:
        return COLORS.textSecondary;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ParticleBackground />
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Consultations</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push("/consultations/new")}
          >
            <Ionicons name="add" size={24} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons
            name="search"
            size={20}
            color={COLORS.textSecondary}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search consultations..."
            placeholderTextColor={COLORS.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {consultations.filter((c) => c.status === "Scheduled").length}
            </Text>
            <Text style={styles.statLabel}>Scheduled</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {consultations.filter((c) => c.status === "In Progress").length}
            </Text>
            <Text style={styles.statLabel}>In Progress</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {consultations.filter((c) => c.status === "Completed").length}
            </Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
        </View>

        <View style={styles.consultationsList}>
          {filteredConsultations.map((consultation) => (
            <TouchableOpacity
              key={consultation.id}
              style={styles.consultationCard}
              onPress={() => router.push(`/consultations/${consultation.id}`)}
            >
              <View style={styles.consultationHeader}>
                <View style={styles.consultationInfo}>
                  <Text style={styles.consultationName}>
                    {consultation.patientName}
                  </Text>
                  <Text style={styles.consultationDateTime}>
                    {consultation.date} at {consultation.time}
                  </Text>
                  <Text style={styles.consultationType}>
                    {consultation.type}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor:
                        getStatusColor(consultation.status) + "20",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      { color: getStatusColor(consultation.status) },
                    ]}
                  >
                    {consultation.status}
                  </Text>
                </View>
              </View>

              <View style={styles.consultationDetails}>
                <View style={styles.detailItem}>
                  <Ionicons
                    name="time-outline"
                    size={16}
                    color={COLORS.textSecondary}
                  />
                  <Text style={styles.detailText}>
                    Duration: {consultation.duration}
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons
                    name="document-text-outline"
                    size={16}
                    color={COLORS.textSecondary}
                  />
                  <Text style={styles.detailText}>
                    Reason: {consultation.reason}
                  </Text>
                </View>
                {consultation.notes && (
                  <View style={styles.notesContainer}>
                    <Text style={styles.notesLabel}>Notes:</Text>
                    <Text style={styles.notesText}>{consultation.notes}</Text>
                  </View>
                )}
              </View>

              {consultation.status === "Completed" && (
                <View style={styles.consultationActions}>
                  {consultation.recordingUrl && (
                    <TouchableOpacity
                      style={[styles.actionButton, styles.recordingButton]}
                      onPress={() => router.push(consultation.recordingUrl!)}
                    >
                      <Ionicons
                        name="videocam-outline"
                        size={16}
                        color={COLORS.primary}
                      />
                      <Text
                        style={[styles.actionText, { color: COLORS.primary }]}
                      >
                        View Recording
                      </Text>
                    </TouchableOpacity>
                  )}
                  {consultation.transcriptUrl && (
                    <TouchableOpacity
                      style={[styles.actionButton, styles.transcriptButton]}
                      onPress={() => router.push(consultation.transcriptUrl!)}
                    >
                      <Ionicons
                        name="document-text-outline"
                        size={16}
                        color={COLORS.info}
                      />
                      <Text style={[styles.actionText, { color: COLORS.info }]}>
                        View Transcript
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              )}

              {consultation.status === "Scheduled" && (
                <View style={styles.consultationActions}>
                  <TouchableOpacity
                    style={[styles.actionButton, styles.startButton]}
                    onPress={() =>
                      router.push(`/consultations/${consultation.id}/start`)
                    }
                  >
                    <Ionicons
                      name="play-circle-outline"
                      size={16}
                      color={COLORS.success}
                    />
                    <Text
                      style={[styles.actionText, { color: COLORS.success }]}
                    >
                      Start Consultation
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.actionButton, styles.rescheduleButton]}
                    onPress={() =>
                      router.push(
                        `/consultations/${consultation.id}/reschedule`
                      )
                    }
                  >
                    <Ionicons
                      name="calendar-outline"
                      size={16}
                      color={COLORS.primary}
                    />
                    <Text
                      style={[styles.actionText, { color: COLORS.primary }]}
                    >
                      Reschedule
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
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
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 20,
    paddingHorizontal: 16,
    height: 48,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: "100%",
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
  consultationsList: {
    padding: 20,
  },
  consultationCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    elevation: 2,
  },
  consultationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  consultationInfo: {
    flex: 1,
  },
  consultationName: {
    fontSize: 18,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  consultationDateTime: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  consultationType: {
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
  consultationDetails: {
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
  consultationActions: {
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
  startButton: {
    borderColor: COLORS.success,
  },
  rescheduleButton: {
    borderColor: COLORS.primary,
  },
  recordingButton: {
    borderColor: COLORS.primary,
  },
  transcriptButton: {
    borderColor: COLORS.info,
  },
  actionText: {
    fontSize: 14,
    fontFamily: "SpaceMono",
    marginLeft: 8,
  },
});
