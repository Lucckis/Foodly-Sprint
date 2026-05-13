import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export interface Restaurante {
  id: number;
  nome: string;
  descricao: string;
  categoria: string;
  imagemUrl: string;
  nomeDono?: string;
}

type PlaceListProps = {
  locais: Restaurante[];
  isAdmin?: boolean;
  onDelete?: (id: number) => void;
  onEdit?: (item: Restaurante) => void;
  onPress?: (item: Restaurante) => void;
};

export default function PlaceList({
  locais,
  isAdmin,
  onDelete,
  onEdit,
  onPress,
}: PlaceListProps) {
  if (locais.length === 0) {
    return <Text style={styles.noResults}>Nenhum restaurante encontrado</Text>;
  }

  return (
    <View style={{ paddingBottom: 20 }}>
      {locais.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.card}
          activeOpacity={0.8}
          onPress={() => onPress?.(item)}
        >
          <View style={styles.imageWrapper}>
            {item.imagemUrl ? (
              <Image source={{ uri: item.imagemUrl }} style={styles.image} />
            ) : (
              <View style={styles.placeholder}>
                <Ionicons name="restaurant-outline" size={30} color="#ccc" />
              </View>
            )}
          </View>

          <View style={styles.infoContainer}>
            <View style={styles.headerRow}>
              <Text style={styles.nome} numberOfLines={1}>
                {item.nome}
              </Text>
              {isAdmin && (
                <View style={styles.adminActions}>
                  <TouchableOpacity
                    onPress={() => onEdit?.(item)}
                    style={styles.actionBtn}
                  >
                    <Ionicons name="create-outline" size={20} color="#4A90E2" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => onDelete?.(item.id)}
                    style={styles.actionBtn}
                  >
                    <Ionicons name="trash-outline" size={20} color="#FF4D4D" />
                  </TouchableOpacity>
                </View>
              )}
            </View>
            <Text style={styles.tipo}>{item.categoria}</Text>
            <Text style={styles.descricao} numberOfLines={1}>
              {item.descricao || "Sem descrição"}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// ... mantenha seus styles iguais
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    flexDirection: "row",
    padding: 12,
    marginBottom: 14,
    marginHorizontal: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  imageWrapper: {
    width: 85,
    height: 85,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#f5f5f5",
  },
  image: { width: "100%", height: "100%" },
  placeholder: { flex: 1, justifyContent: "center", alignItems: "center" },
  infoContainer: { flex: 1, marginLeft: 12 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  nome: { fontSize: 17, fontWeight: "700", color: "#1a1a1a", flex: 1 },
  tipo: { fontSize: 13, color: "#00a86b", fontWeight: "600", marginTop: 2 },
  descricao: { fontSize: 12, color: "#777", marginTop: 2 },
  adminActions: { flexDirection: "row", gap: 10 },
  actionBtn: { padding: 4 },
  noResults: {
    textAlign: "center",
    color: "#888",
    marginTop: 40,
    fontSize: 16,
  },
});
