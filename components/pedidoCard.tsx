import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface OrderCardProps {
  imagem: any;
  restaurante: string;
  status: string;
  data: string;
  item: string;
  total: string;
  onPress?: () => void;
}

export default function OrderCard({
  imagem,
  restaurante,
  status,
  data,
  item,
  total,
  onPress,
}: OrderCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.row}>
        <Image source={imagem} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.restaurant}>{restaurante}</Text>
          <Text style={styles.status}>{status}</Text>
          <Text style={styles.date}>{data}</Text>
        </View>
      </View>

      <View style={styles.details}>
        <Text style={styles.item}>{item}</Text>
        <Text style={styles.total}>Total: {total}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    width: "90%",
    alignSelf: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  restaurant: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  status: {
    fontSize: 14,
    color: "#4caf50",
    marginTop: 2,
  },
  date: {
    fontSize: 12,
    color: "#555",
    marginTop: 2,
  },
  details: {
    marginTop: 10,
  },
  item: {
    fontSize: 14,
    color: "#333",
  },
  total: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#000",
    marginTop: 4,
  },
});
