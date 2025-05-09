import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Animated,
  Easing,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { ParticleBackground } from "../../components/ParticleBackground";
import { COLORS, SHADOWS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export default function ConsultScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Animation values
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const searchScaleAnim = useRef(new Animated.Value(1)).current;
  const headerScaleAnim = useRef(new Animated.Value(1)).current;
  const iconRotateAnim = useRef(new Animated.Value(0)).current;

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

  const handleSearchFocus = () => {
    setIsSearchFocused(true);
    Animated.spring(searchScaleAnim, {
      toValue: 1.02,
      useNativeDriver: true,
    }).start();
  };

  const handleSearchBlur = () => {
    setIsSearchFocused(false);
    Animated.spring(searchScaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const handleFilterPress = () => {
    Animated.sequence([
      Animated.timing(iconRotateAnim, {
        toValue: 1,
        duration: 300,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      Animated.timing(iconRotateAnim, {
        toValue: 0,
        duration: 300,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ]).start(() => {
      router.push("/consult/filter");
    });
  };

  const handleCategoryPress = (id: number) => {
    setSelectedCategory(id);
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

  const handleDoctorPress = (id: number) => {
    setSelectedDoctor(id);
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

  const spin = iconRotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const categories = [
    {
      id: 1,
      name: "General",
      icon: "medical-outline" as const,
      count: 12,
    },
    {
      id: 2,
      name: "Cardiology",
      icon: "heart-outline" as const,
      count: 8,
    },
    {
      id: 3,
      name: "Dermatology",
      icon: "body-outline" as const,
      count: 6,
    },
    {
      id: 4,
      name: "Pediatrics",
      icon: "people-outline" as const,
      count: 5,
    },
  ];

  const doctors = [
    {
      id: 1,
      name: "Dr. Michael Chen",
      specialty: "Cardiology",
      rating: 4.9,
      reviews: 128,
      experience: "15 years",
      availability: "Available Now",
      image: "https://example.com/doctor1.jpg",
      languages: ["English", "Mandarin"],
      nextSlot: "10:00 AM",
    },
    {
      id: 2,
      name: "Dr. Sarah Wilson",
      specialty: "Dermatology",
      rating: 4.8,
      reviews: 95,
      experience: "12 years",
      availability: "Available in 30 min",
      image: "https://example.com/doctor2.jpg",
      languages: ["English", "Spanish"],
      nextSlot: "11:30 AM",
    },
    {
      id: 3,
      name: "Dr. James Brown",
      specialty: "General Medicine",
      rating: 4.7,
      reviews: 156,
      experience: "20 years",
      availability: "Available Now",
      image: "https://example.com/doctor3.jpg",
      languages: ["English"],
      nextSlot: "2:00 PM",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ParticleBackground />
      <Animated.View
        style={[
          styles.header,
          {
            transform: [{ scale: headerScaleAnim }],
          },
        ]}
      >
        <Text style={styles.title}>Video Consultations</Text>
        <Animated.View
          style={[
            styles.filterButton,
            {
              transform: [{ scale: scaleAnim }, { rotate: spin }],
            },
          ]}
        >
          <Pressable
            onPress={handleFilterPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
          >
            <Ionicons
              name="options-outline"
              size={20}
              color={COLORS.textPrimary}
            />
          </Pressable>
        </Animated.View>
      </Animated.View>

      <ScrollView style={styles.content}>
        {/* Search Bar */}
        <Animated.View
          style={[
            styles.searchContainer,
            {
              transform: [{ scale: searchScaleAnim }],
            },
          ]}
        >
          <Ionicons
            name="search-outline"
            size={20}
            color={COLORS.textSecondary}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search doctors, specialties..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={COLORS.textSecondary}
            onFocus={handleSearchFocus}
            onBlur={handleSearchBlur}
          />
        </Animated.View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesContainer}
          >
            {categories.map((category) => (
              <Animated.View
                key={category.id}
                style={[
                  styles.categoryCard,
                  {
                    opacity: fadeAnim,
                    transform: [
                      {
                        scale: selectedCategory === category.id ? 0.98 : 1,
                      },
                    ],
                  },
                ]}
              >
                <Pressable
                  style={({ pressed }) => [
                    styles.categoryContent,
                    pressed && { opacity: 0.7 },
                  ]}
                  onPress={() => handleCategoryPress(category.id)}
                >
                  <Animated.View
                    style={[
                      styles.categoryIcon,
                      {
                        backgroundColor: COLORS.primary + "20",
                        transform: [
                          {
                            scale: selectedCategory === category.id ? 1.1 : 1,
                          },
                        ],
                      },
                    ]}
                  >
                    <Ionicons
                      name={category.icon}
                      size={24}
                      color={COLORS.primary}
                    />
                  </Animated.View>
                  <Text style={styles.categoryName}>{category.name}</Text>
                  <Text style={styles.categoryCount}>
                    {category.count} doctors
                  </Text>
                </Pressable>
              </Animated.View>
            ))}
          </ScrollView>
        </View>

        {/* Available Doctors */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Now</Text>
          {doctors.map((doctor) => (
            <Animated.View
              key={doctor.id}
              style={[
                styles.doctorCard,
                {
                  opacity: fadeAnim,
                  transform: [
                    {
                      scale: selectedDoctor === doctor.id ? 0.98 : 1,
                    },
                  ],
                },
              ]}
            >
              <Pressable
                style={({ pressed }) => [
                  styles.doctorContent,
                  pressed && { opacity: 0.7 },
                ]}
                onPress={() => handleDoctorPress(doctor.id)}
              >
                <View style={styles.doctorInfo}>
                  <View style={styles.doctorHeader}>
                    <Text style={styles.doctorName}>{doctor.name}</Text>
                    <View style={styles.ratingContainer}>
                      <Ionicons
                        name="star"
                        size={16}
                        color={COLORS.warning}
                        style={styles.ratingIcon}
                      />
                      <Text style={styles.ratingText}>{doctor.rating}</Text>
                      <Text style={styles.reviewsText}>
                        ({doctor.reviews} reviews)
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.doctorSpecialty}>{doctor.specialty}</Text>
                  <View style={styles.doctorDetails}>
                    <View style={styles.detailItem}>
                      <Ionicons
                        name="time-outline"
                        size={16}
                        color={COLORS.textSecondary}
                      />
                      <Text style={styles.detailText}>
                        {doctor.experience} experience
                      </Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Ionicons
                        name="language-outline"
                        size={16}
                        color={COLORS.textSecondary}
                      />
                      <Text style={styles.detailText}>
                        {doctor.languages.join(", ")}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.availabilityContainer}>
                    <Animated.View
                      style={[
                        styles.availabilityDot,
                        {
                          backgroundColor:
                            doctor.availability === "Available Now"
                              ? COLORS.success
                              : COLORS.warning,
                          transform: [
                            {
                              scale: selectedDoctor === doctor.id ? 1.2 : 1,
                            },
                          ],
                        },
                      ]}
                    />
                    <Text
                      style={[
                        styles.availabilityText,
                        {
                          color:
                            doctor.availability === "Available Now"
                              ? COLORS.success
                              : COLORS.warning,
                        },
                      ]}
                    >
                      {doctor.availability}
                    </Text>
                  </View>
                </View>
                <Pressable
                  style={({ pressed }) => [
                    styles.consultButton,
                    pressed && { opacity: 0.8 },
                  ]}
                  onPress={() => router.push(`/consult/start/${doctor.id}`)}
                >
                  <Text style={styles.consultButtonText}>Consult Now</Text>
                  <Text style={styles.nextSlotText}>
                    Next: {doctor.nextSlot}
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
  filterButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    margin: SPACING.lg,
    paddingHorizontal: SPACING.md,
    borderRadius: 12,
    ...SHADOWS.small,
  },
  searchIcon: {
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Regular",
  },
  section: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Bold",
    marginBottom: SPACING.md,
  },
  categoriesContainer: {
    marginHorizontal: -SPACING.lg,
    paddingHorizontal: SPACING.lg,
  },
  categoryCard: {
    width: 120,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginRight: SPACING.md,
    ...SHADOWS.small,
  },
  categoryContent: {
    padding: SPACING.md,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  categoryName: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Bold",
    marginBottom: SPACING.xs,
  },
  categoryCount: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Regular",
  },
  doctorCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginBottom: SPACING.sm,
    ...SHADOWS.small,
  },
  doctorContent: {
    flexDirection: "row",
    padding: SPACING.md,
  },
  doctorInfo: {
    flex: 1,
    marginRight: SPACING.md,
  },
  doctorHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.xs,
  },
  doctorName: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Bold",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingIcon: {
    marginRight: SPACING.xs,
  },
  ratingText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textPrimary,
    fontFamily: "Poppins-Bold",
    marginRight: SPACING.xs,
  },
  reviewsText: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Regular",
  },
  doctorSpecialty: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Medium",
    marginBottom: SPACING.xs,
  },
  doctorDetails: {
    marginBottom: SPACING.xs,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.xs,
  },
  detailText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontFamily: "Poppins-Regular",
    marginLeft: SPACING.xs,
  },
  availabilityContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  availabilityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: SPACING.xs,
  },
  availabilityText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontFamily: "Poppins-Medium",
  },
  consultButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 90,
    alignSelf: "center",
  },
  consultButtonText: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontFamily: "Poppins-Medium",
    marginBottom: SPACING.xs,
  },
  nextSlotText: {
    color: COLORS.white + "CC",
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontFamily: "Poppins-Regular",
  },
});
