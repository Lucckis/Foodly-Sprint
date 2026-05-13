import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

export default function HeaderTop() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/Foodly.png")}
        style={styles.logo}
        resizeMode="contain"
      />
      <TouchableOpacity style={styles.cartButton}>
        <Ionicons name="cart-outline" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#6d7bbb",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  logo: {
    width: 100,
    height: 35,
  },
  cartButton: {
    backgroundColor: "#6bc0a9",
    borderRadius: 30,
    padding: 8,
  },
});
