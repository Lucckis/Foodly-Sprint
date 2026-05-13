import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function HomeHeader() {
  return (
    <View style={styles.headerContainer}>
      <Image
        source={require("../assets/images/Foodly.png")}
        style={styles.logo}
      />
      <Text style={styles.sobre}>Sobre Nós</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },
  logo: {
    width: 180,
    height: 180,
    resizeMode: "contain",
    marginBottom: 10,
    borderRadius: 50,
  },
  sobre: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2596be",
    textAlign: "center",
  },
});
