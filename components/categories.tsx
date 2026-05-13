import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type CategoryProps = {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  list: any[];
};

export default function CategorySelector({
  selectedCategory,
  onSelectCategory,
  list,
}: CategoryProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContainer}
    >
      <TouchableOpacity
        style={[
          styles.button,
          selectedCategory === "Todos" && styles.activeButton,
        ]}
        onPress={() => onSelectCategory("Todos")}
      >
        <Text
          style={[
            styles.text,
            selectedCategory === "Todos" && styles.activeText,
          ]}
        >
          Todos
        </Text>
      </TouchableOpacity>

      {list.map((cat) => {
        const isActive = selectedCategory === cat.nome;
        return (
          <TouchableOpacity
            key={cat.id.toString()}
            style={[styles.button, isActive && styles.activeButton]}
            onPress={() => onSelectCategory(cat.nome)}
          >
            <View style={styles.iconText}>
              <MaterialCommunityIcons
                name="tag-outline"
                size={16}
                color={isActive ? "#fff" : "#333"}
              />
              <Text style={[styles.text, isActive && styles.activeText]}>
                {cat.nome}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { paddingVertical: 10, paddingHorizontal: 15 },
  button: {
    height: 38,
    justifyContent: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 20,
    paddingHorizontal: 16,
    marginRight: 8,
  },
  activeButton: { backgroundColor: "#4CC9A6", borderColor: "#4CC9A6" },
  iconText: { flexDirection: "row", alignItems: "center", gap: 6 },
  text: { color: "#333", fontWeight: "500" },
  activeText: { color: "#fff", fontWeight: "700" },
});
