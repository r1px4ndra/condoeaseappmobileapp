import React from "react";
import { StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import { IconSymbol } from "@/components/ui/IconSymbol";

export default function Payment() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton}>
          <IconSymbol
                    size={40}
                    color="#808080"
                    name="chevron.left"
                  />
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
      <Text style={styles.title}>Payment Page</Text>
      <TouchableOpacity style={styles.payButton}>
        <Text style={styles.payButtonText}>Proceed to Pay</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingBottom: 50,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 40,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  menuButton: {
    padding: 10,
  },
  logo: {
    width: 200,
    height: 50,
  },
  profileButton: {
    padding: 10,
  },
  scrollContent: {
    paddingBottom: 50,
  },
    payButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    alignContent: "center",
    textAlign: "center",
  },
  payButton: {
    backgroundColor: "#F28D35",
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 40,
    margin: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
    menuButton: {
    padding: 10,
  },
  logo: {
    width: 200,
    height: 50,
  },
  profileButton: {
    padding: 10,
  },
});
