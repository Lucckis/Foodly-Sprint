import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface SectionProps {
  title: string;
  options: string[];
  onOptionPress?: (option: string) => void;
}

export default function ProfileSection({
  title,
  options,
  onOptionPress,
}: SectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.card}>
        {options.map((opt, index) => (
          <TouchableOpacity
            key={opt}
            style={[
              styles.option,
              index < options.length - 1 && styles.borderBottom,
            ]}
            onPress={() => onOptionPress?.(opt)}
            activeOpacity={0.8}
          >
            <Text style={styles.optionText}>{opt}</Text>
            {onOptionPress && (
              <Ionicons
                name="chevron-forward-outline"
                size={18}
                color="#6d7bbb"
              />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 25,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#6d7bbb",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  borderBottom: {
    borderBottomWidth: 0.8,
    borderColor: "#eee",
  },
  optionText: {
    fontSize: 15,
    color: "#444",
  },
});
