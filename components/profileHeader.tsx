import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface ProfileHeaderProps {
  name: string;
  email: string;
  onEdit: () => void;
}

export default function ProfileHeader({
  name,
  email,
  onEdit,
}: ProfileHeaderProps) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Image
          source={require("../assets/images/user.png")}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.nome}>{name}</Text>
          <Text style={styles.email}>{email}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.editButton}
        onPress={onEdit}
        activeOpacity={0.8}
      >
        <Ionicons name="pencil-outline" size={18} color="#fff" />
        <Text style={styles.editText}>Editar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#e0e0e0",
    marginRight: 15,
  },
  nome: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
  },
  email: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    backgroundColor: "#6bc0a9",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 10,
  },
  editText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 5,
  },
});
