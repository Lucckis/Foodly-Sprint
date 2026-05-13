import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CartItem from "../../components/CartItem";
import api from "../../services/api";

export default function Pedidos() {
  const [carrinho, setCarrinho] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const carregarCarrinho = async () => {
    const stored = await AsyncStorage.getItem("@Foodly:cart");
    setCarrinho(stored ? JSON.parse(stored) : []);
  };

  useFocusEffect(
    useCallback(() => {
      carregarCarrinho();
    }, []),
  );

  const alterarQuantidade = async (id: number, acao: "mais" | "menos") => {
    let novoCarrinho = [...carrinho];
    const index = novoCarrinho.findIndex((i) => String(i.id) === String(id));
    if (index === -1) return;

    if (acao === "mais") {
      novoCarrinho[index].quantidade += 1;
    } else {
      if (novoCarrinho[index].quantidade > 1) {
        novoCarrinho[index].quantidade -= 1;
      } else {
        novoCarrinho.splice(index, 1);
      }
    }
    setCarrinho(novoCarrinho);
    await AsyncStorage.setItem("@Foodly:cart", JSON.stringify(novoCarrinho));
  };

  const finalizarPedido = async () => {
    if (carrinho.length === 0) return;
    setLoading(true);

    try {
      const grupos = carrinho.reduce((acc: { [key: number]: any[] }, item) => {
        const resId = Number(item.restauranteId);
        if (!acc[resId]) acc[resId] = [];
        acc[resId].push(item);
        return acc;
      }, {});

      const envios = Object.keys(grupos).map((resId) => {
        const payload = {
          restauranteId: Number(resId),
          itens: grupos[Number(resId)].map((i: any) => ({
            produtoId: i.id,
            quantidade: i.quantidade,
          })),
        };
        return api.post("/pedidos", payload);
      });

      await Promise.all(envios);

      Alert.alert("Sucesso!", "Pedido(s) enviado(s) com sucesso!");
      await AsyncStorage.removeItem("@Foodly:cart");
      setCarrinho([]);
    } catch (e) {
      Alert.alert("Erro", "Falha ao processar pedido.");
    } finally {
      setLoading(false);
    }
  };

  const total = carrinho.reduce((acc, i) => acc + i.preco * i.quantidade, 0);

  if (carrinho.length === 0) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <Ionicons name="cart-outline" size={100} color="#E0E0E0" />
        <Text style={styles.emptyText}>Sua sacola está vazia</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.header}>
        <Text style={styles.title}>Minha Sacola</Text>
        <Text style={styles.subtitle}>
          {new Set(carrinho.map((i) => i.restauranteId)).size > 1
            ? "Múltiplos Restaurantes"
            : `Pedindo em: ${carrinho[0]?.restauranteNome}`}
        </Text>
      </View>

      <FlatList
        data={carrinho}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <CartItem
            isCartView
            nome={item.nome}
            preco={item.preco}
            quantidade={item.quantidade}
            imagemUrl={item.imagemUrl}
            onAdd={() => alterarQuantidade(item.id, "mais")}
            onRemove={() => alterarQuantidade(item.id, "menos")}
          />
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.totalText}>Total: R$ {total.toFixed(2)}</Text>
        <TouchableOpacity
          style={styles.confirmBtn}
          onPress={finalizarPedido}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.btnText}>Finalizar</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 25,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderColor: "#f0f0f0",
  },
  title: { fontSize: 24, fontWeight: "bold" },
  subtitle: { color: "#00a86b", fontWeight: "600", marginTop: 5 },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { fontSize: 18, color: "#999", marginTop: 10 },
  footer: { padding: 20, borderTopWidth: 1, borderColor: "#eee" },
  totalText: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  confirmBtn: {
    backgroundColor: "#00a86b",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
