import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type CartItemProps = {
  nome: string;
  descricao?: string;
  preco: number;
  imagemUrl?: string;
  quantidade?: number;
  onAdd?: () => void;
  onRemove?: () => void;
  isCartView?: boolean;
};

export default function CartItem({
  nome,
  descricao,
  preco,
  imagemUrl,
  quantidade,
  onAdd,
  onRemove,
  isCartView,
}: CartItemProps) {
  return (
    <View style={[styles.container, isCartView && styles.containerCart]}>
      <View
        style={isCartView ? styles.imageContainerSmall : styles.imageContainer}
      >
        {imagemUrl ? (
          <Image source={{ uri: imagemUrl }} style={styles.fill} />
        ) : (
          <View style={styles.placeholder}>
            <Ionicons name="fast-food-outline" size={24} color="#ccc" />
          </View>
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.nome} numberOfLines={1}>
          {nome}
        </Text>

        {!isCartView && descricao ? (
          <Text style={styles.descricao} numberOfLines={2}>
            {descricao}
          </Text>
        ) : null}

        <Text style={styles.preco}>
          R$ {(preco * (quantidade || 1)).toFixed(2)}
        </Text>
      </View>

      <View style={styles.actions}>
        {isCartView ? (
          <View style={styles.quantityContainer}>
            <TouchableOpacity onPress={onRemove} style={styles.qtyBtn}>
              <Ionicons name="remove" size={18} color="#4CC9A6" />
            </TouchableOpacity>
            <Text style={styles.qtyText}>{quantidade}</Text>
            <TouchableOpacity onPress={onAdd} style={styles.qtyBtn}>
              <Ionicons name="add" size={18} color="#4CC9A6" />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.btnAdd} onPress={onAdd}>
            <Ionicons name="add" size={24} color="#fff" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
  },
  containerCart: {
    elevation: 0,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    borderRadius: 0,
    marginBottom: 0,
    paddingVertical: 15,
  },
  imageContainer: {
    width: 70,
    height: 70,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#f9f9f9",
  },
  imageContainerSmall: {
    width: 50,
    height: 50,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#f9f9f9",
  },
  fill: { width: "100%", height: "100%" },
  placeholder: { flex: 1, justifyContent: "center", alignItems: "center" },
  info: { flex: 1, marginLeft: 12, justifyContent: "center" },
  nome: { fontSize: 16, fontWeight: "700", color: "#1a1a1a" },
  descricao: { fontSize: 13, color: "#777", marginTop: 2 },
  preco: { fontSize: 15, fontWeight: "700", color: "#00a86b", marginTop: 4 },
  actions: { marginLeft: 8 },
  btnAdd: {
    backgroundColor: "#4CC9A6",
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0fdf9",
    borderRadius: 20,
    paddingHorizontal: 4,
  },
  qtyBtn: { padding: 6 },
  qtyText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginHorizontal: 8,
  },
});
