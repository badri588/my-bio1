import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function Certifications({ navigation }) {
  const Card = ({ title, desc, icon, onPress }) => (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.iconBox}>
        <Ionicons name={icon} size={22} color="#dbeafe" />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDesc}>{desc}</Text>
      </View>

      <MaterialIcons name="arrow-forward-ios" size={18} color="#93c5fd" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient
        colors={["#070b18", "#0a1632", "#081226"]}
        style={styles.bg}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Certifications</Text>
          <Text style={styles.subtitle}>
            Apply • Track • Download Certificates
          </Text>
        </View>

        {/* Cards */}
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          <Card
            title="Apply for Certification"
            desc="Submit new certification application"
            icon="document-text-outline"
            onPress={() => navigation.navigate("ApplyCertification")}
          />

          <Card
            title="My Applications"
            desc="Track submitted certification requests"
            icon="time-outline"
            onPress={() => navigation.navigate("MyCertificationStatus")}
          />

          <Card
            title="Approved Certificates"
            desc="Download your approved certificates"
            icon="checkmark-done-outline"
            onPress={() => navigation.navigate("ApprovedCertificates")}
          />

          <Card
            title="Rejected Applications"
            desc="View rejected certification details"
            icon="close-circle-outline"
            onPress={() => navigation.navigate("RejectedCertificates")}
          />
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#050816",
  },

  bg: {
    flex: 1,
    padding: 20,
  },

  header: {
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#e0f2fe",
  },

  subtitle: {
    fontSize: 14,
    color: "#93c5fd",
    marginTop: 4,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0f1b33",
    padding: 18,
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#1e3a8a",
  },

  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#1e3a8a",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  cardTitle: {
    color: "#e0f2fe",
    fontSize: 16,
    fontWeight: "600",
  },

  cardDesc: {
    color: "#93c5fd",
    fontSize: 12,
    marginTop: 3,
  },
});
