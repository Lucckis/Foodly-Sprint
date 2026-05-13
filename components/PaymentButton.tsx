import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface PaymentButtonProps {
  onPress: () => void;
}

export default function PaymentButton({ onPress }: PaymentButtonProps) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>Pagamento</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  text: {
    fontSize: 16,
    color: "#000",
    fontWeight: "500",
  },
});
