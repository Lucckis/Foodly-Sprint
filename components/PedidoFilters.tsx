import React, { useState, useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Pedido {
  id: number;
  imagem: any;
  restaurante: string;
  status: "Pendente" | "Em entrega" | "Entregue";
  data: string;
  item: string;
  total: string;
}

interface PedidoFiltersProps {
  pedidos: Pedido[];
  onFiltrar: (pedidosFiltrados: Pedido[]) => void;
}

const filtros = ["Todos", "Pendentes", "Em entrega", "Entregue"];

export default function PedidoFilters({ pedidos, onFiltrar }: PedidoFiltersProps) {
  const [filtroSelecionado, setFiltroSelecionado] = useState<string>("Todos");

  useEffect(() => {
    let filtrados =
      filtroSelecionado === "Todos"
        ? pedidos
        : pedidos.filter((pedido) => {
            if (filtroSelecionado === "Pendentes") return pedido.status === "Pendente";
            return pedido.status === filtroSelecionado;
          });

    onFiltrar(filtrados);
  }, [filtroSelecionado, pedidos]);

  return (
    <View style={styles.container}>
      {filtros.map((item) => (
        <TouchableOpacity
          key={item}
          style={[
            styles.filterButton,
            filtroSelecionado === item && styles.filterButtonActive,
          ]}
          onPress={() => setFiltroSelecionado(item)}
        >
          <Text
            style={[
              styles.filterText,
              filtroSelecionado === item && styles.filterTextActive,
            ]}
          >
            {item}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
    flexWrap: "wrap",
  },
  filterButton: {
    backgroundColor: "#fff",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  filterButtonActive: {
    backgroundColor: "#000",
  },
  filterText: {
    fontSize: 14,
    color: "#000",
  },
  filterTextActive: {
    color: "#fff",
    fontWeight: "bold",
  },
});
