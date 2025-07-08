import { IconSymbol } from "@/components/ui/IconSymbol";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TenantDashboard() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton}>
          <IconSymbol name="menucard.fill" size={24} color="#000000" />
        </TouchableOpacity>
        <Image
          source={require("../../assets/images/icon.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <TouchableOpacity style={styles.profileButton}>
          <IconSymbol name="person.circle" size={24} color="#000000" />
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Welcome Section */}
        <Text style={styles.welcomeText}>Welcome, [User]!</Text>

        {/* Announcements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Announcements</Text>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>!! Announcement Header !!</Text>
            <Text style={styles.cardDescription}>
              Announcement description: Lorem ipsum dolor sit amet, consectetur adipiscing elit...
            </Text>
          </View>
        </View>

        {/* Payment and Billing */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment and Billing</Text>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Balance</Text>
            <Text style={styles.cardSubtitle}>as of MM/DD/YYYY</Text>
            <Text style={styles.cardValue}>-123,456.78</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Dues</Text>
            <Text style={styles.cardSubtitle}>as of MM/DD/YYYY</Text>
            <Text style={styles.cardValue}>6,543.21</Text>
          </View>
        </View>

        {/* Maintenance Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Maintenance Information</Text>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Request Maintenance</Text>
            <Text style={styles.cardDescription}>Submit a maintenance request form</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Maintenance Status</Text>
            <Text style={styles.cardDescription}>No ongoing maintenance request</Text>
          </View>
        </View>

        {/* Unit Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Unit Information</Text>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Tenant Details</Text>
            <Text style={styles.cardDescription}>ID, Documents</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Lease & Unit Details</Text>
            <Text style={styles.cardDescription}>
              Lease Type, Start & End Date, Amenities
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  menuButton: {
    padding: 10,
  },
  logo: {
    width: 120,
    height: 40,
  },
  profileButton: {
    padding: 10,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  card: {
    borderWidth: 1,
    borderColor: "#A9A9A9",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "bold",
  },
  cardSubtitle: {
    fontSize: 12,
    color: "#A9A9A9",
  },
  cardValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000000",
  },
  cardDescription: {
    fontSize: 12,
    color: "#000000",
  },
});
