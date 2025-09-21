import { View, Text, StyleSheet } from "react-native";
import React from "react";

export default function Test() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to the New Screen 🎉</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
  },
});