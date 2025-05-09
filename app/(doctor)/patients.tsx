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

type Patient = {
  id: number;
  name: string;
  age: number;
  gender: string;
  lastVisit: string;
  nextAppointment: string;
  status: "Active" | "Inactive";
  phone: string;
  email: string;
  medicalHistory: string[];
};

export default function PatientsScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const patients: Patient[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      age: 32,
      gender: "Female",
      lastVisit: "2024-02-15",
      nextAppointment: "2024-03-01",
      status: "Active",
      phone: "+1 (555) 123-4567",
      email: "sarah.j@email.com",
      medicalHistory: ["Hypertension", "Type 2 Diabetes"],
    },
    {
      id: 2,
      name: "Michael Brown",
      age: 45,
      gender: "Male",
      lastVisit: "2024-02-14",
      nextAppointment: "2024-02-28",
      status: "Active",
      phone: "+1 (555) 234-5678",
      email: "michael.b@email.com",
      medicalHistory: ["Asthma", "Allergies"],
    },
    {
      id: 3,
      name: "Emma Wilson",
      age: 28,
      gender: "Female",
      lastVisit: "2024-02-13",
      nextAppointment: "2024-02-27",
      status: "Active",
      phone: "+1 (555) 345-6789",
      email: "emma.w@email.com",
      medicalHistory: ["Migraine", "Anxiety"],
    },
    {
      id: 4,
      name: "John Davis",
      age: 55,
      gender: "Male",
      lastVisit: "2024-02-12",
      nextAppointment: "2024-02-26",
      status: "Inactive",
      phone: "+1 (555) 456-7890",
      email: "john.d@email.com",
      medicalHistory: ["Arthritis", "High Cholesterol"],
    },
    {
      id: 5,
      name: "Lisa Anderson",
      age: 38,
      gender: "Female",
      lastVisit: "2024-02-11",
      nextAppointment: "2024-02-25",
      status: "Active",
      phone: "+1 (555) 567-8901",
      email: "lisa.a@email.com",
      medicalHistory: ["Hypothyroidism", "Depression"],
    },
  ];

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <ParticleBackground />
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Patients</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push("/patients/new")}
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
            placeholder="Search patients..."
            placeholderTextColor={COLORS.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{patients.length}</Text>
            <Text style={styles.statLabel}>Total Patients</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {patients.filter((p) => p.status === "Active").length}
            </Text>
            <Text style={styles.statLabel}>Active Patients</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {patients.filter((p) => p.nextAppointment).length}
            </Text>
            <Text style={styles.statLabel}>Upcoming Appointments</Text>
          </View>
        </View>

        <View style={styles.patientsList}>
          {filteredPatients.map((patient) => (
            <TouchableOpacity
              key={patient.id}
              style={styles.patientCard}
              onPress={() => router.push(`/patients/${patient.id}`)}
            >
              <View style={styles.patientHeader}>
                <View style={styles.patientInfo}>
                  <Text style={styles.patientName}>{patient.name}</Text>
                  <Text style={styles.patientDetails}>
                    {patient.age} years • {patient.gender}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor:
                        patient.status === "Active"
                          ? COLORS.success + "20"
                          : COLORS.error + "20",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      {
                        color:
                          patient.status === "Active"
                            ? COLORS.success
                            : COLORS.error,
                      },
                    ]}
                  >
                    {patient.status}
                  </Text>
                </View>
              </View>

              <View style={styles.patientContact}>
                <View style={styles.contactItem}>
                  <Ionicons
                    name="call-outline"
                    size={16}
                    color={COLORS.textSecondary}
                  />
                  <Text style={styles.contactText}>{patient.phone}</Text>
                </View>
                <View style={[styles.contactItem, { marginTop: 8 }]}>
                  <Ionicons
                    name="mail-outline"
                    size={16}
                    color={COLORS.textSecondary}
                  />
                  <Text style={styles.contactText}>{patient.email}</Text>
                </View>
              </View>

              <View style={styles.medicalHistory}>
                <Text style={styles.sectionTitle}>Medical History</Text>
                <View style={styles.tagsContainer}>
                  {patient.medicalHistory.map((condition, index) => (
                    <View key={index} style={styles.tag}>
                      <Text style={styles.tagText}>{condition}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.appointmentInfo}>
                <View style={styles.appointmentItem}>
                  <Text style={styles.appointmentLabel}>Last Visit</Text>
                  <Text style={styles.appointmentValue}>
                    {patient.lastVisit}
                  </Text>
                </View>
                <View style={styles.appointmentItem}>
                  <Text style={styles.appointmentLabel}>Next Appointment</Text>
                  <Text style={styles.appointmentValue}>
                    {patient.nextAppointment}
                  </Text>
                </View>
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
  patientsList: {
    padding: 20,
  },
  patientCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    elevation: 2,
  },
  patientHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 18,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  patientDetails: {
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
  patientContact: {
    marginBottom: 12,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  contactText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
    marginLeft: 4,
  },
  medicalHistory: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
    marginBottom: 8,
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tag: {
    backgroundColor: COLORS.primary + "20",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 12,
    color: COLORS.primary,
    fontFamily: "SpaceMono",
  },
  appointmentInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  appointmentItem: {
    flex: 1,
  },
  appointmentLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: "SpaceMono",
    marginBottom: 4,
  },
  appointmentValue: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontFamily: "SpaceMono",
  },
});
