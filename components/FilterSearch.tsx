import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type FilterSearchProps = {
  selectedFilter: string;
  onSelectFilter: (filter: string) => void;
};

export default function FilterSearch({
  selectedFilter,
  onSelectFilter,
}: FilterSearchProps) {
  const filters = [
    { name: "Estabelecimentos", icon: "leaf-outline" },
    { name: "Kits Surpresa", icon: "cube-outline" },
  ];

  return (
    <View style={styles.container}>
      {filters.map((filter) => {
        const isActive = selectedFilter === filter.name;
        return (
          <TouchableOpacity
            key={filter.name}
            style={[styles.button, isActive && styles.activeButton]}
            onPress={() => onSelectFilter(filter.name)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={filter.icon as any}
              size={16}
              color={isActive ? "#fff" : "#666"}
              style={styles.icon}
            />
            <Text style={[styles.text, isActive && styles.activeText]}>
              {filter.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 12,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginHorizontal: 6,
    backgroundColor: "#fff",
  },
  activeButton: {
    backgroundColor: "#2ecc71",
    borderColor: "#2ecc71",
  },
  icon: {
    marginRight: 6,
  },
  text: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  activeText: {
    color: "#fff",
    fontWeight: "600",
  },
});
