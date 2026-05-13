import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function PromoBanner() {
  return (
    <LinearGradient
      colors={["#4fc591", "#1b9b6a"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.banner}
    >
      <View style={styles.content}>
        <Text style={styles.badgeText}>
          <Ionicons name="leaf-outline" size={16} color="#fff" /> Combata o
          desperdício, economize dinheiro
        </Text>

        <Text style={styles.mainText}>
          Alimentos de qualidade com até{" "}
          <Text style={styles.boldText}>70% OFF</Text>
        </Text>

        <Text style={styles.subText}>
          Resgate produtos próximos do vencimento e excedentes
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    alignItems: "center",
    maxWidth: 300,
  },
  badgeText: {
    color: "#eafaf4",
    fontSize: 13,
    marginBottom: 8,
    textAlign: "center",
  },
  mainText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 6,
    lineHeight: 28,
  },
  boldText: {
    fontWeight: "bold",
  },
  subText: {
    color: "#dff5eb",
    fontSize: 13,
    textAlign: "center",
  },
});
