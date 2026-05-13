import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import React, { useCallback, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Modal,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import api from "../../services/api";

import CategorySelector from "../../components/categories";
import PlaceList from "../../components/PlaceList";
import PromoBanner from "../../components/PromoBanner";

export default function Home() {
  const [locais, setLocais] = useState<any[]>([]);
  const [categorias, setCategorias] = useState<any[]>([]);
  const [produtos, setProdutos] = useState<any[]>([]);

  const [userRole, setUserRole] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [selectedRestaurante, setSelectedRestaurante] = useState<any>(null);

  const [menuVisible, setMenuVisible] = useState(false);
  const [resModal, setResModal] = useState(false);
  const [prodModal, setProdModal] = useState(false);

  const [formRes, setFormRes] = useState({
    nome: "",
    descricao: "",
    categoria: "",
    imagemUrl: "",
  });

  const [formProd, setFormProd] = useState({
    nome: "",
    descricao: "",
    preco: "",
    imagemUrl: "",
    categoriaId: "",
  });

  useFocusEffect(
    useCallback(() => {
      fetchInitialData();
    }, []),
  );

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const [role, name] = await Promise.all([
        AsyncStorage.getItem("@Foodly:role"),
        AsyncStorage.getItem("@Foodly:name"),
      ]);

      setUserRole(role);
      setUserName(name);

      const [resRest, resCat] = await Promise.all([
        api.get("/restaurantes"),
        api.get("/categorias"),
      ]);
      setLocais(resRest.data);
      setCategorias(resCat.data);
    } catch (e) {
      console.error("Erro ao carregar dados:", e);
    } finally {
      setLoading(false);
    }
  };

  const abrirCardapio = async (restaurante: any) => {
    setSelectedRestaurante(restaurante);
    setMenuVisible(true);
    try {
      const res = await api.get(`/produtos/restaurante/${restaurante.id}`);
      setProdutos(res.data);
    } catch (e) {
      setProdutos([]);
    }
  };

  const adicionarAoCarrinho = async (produto: any, restaurante: any) => {
    try {
      const resAlvo = restaurante || selectedRestaurante;

      if (!resAlvo) {
        Alert.alert("Erro", "Informações do restaurante não encontradas.");
        return;
      }

      const cartData = await AsyncStorage.getItem("@Foodly:cart");
      let carrinho = cartData ? JSON.parse(cartData) : [];

      const index = carrinho.findIndex(
        (item: any) => String(item.id) === String(produto.id),
      );

      if (index !== -1) {
        carrinho[index].quantidade += 1;
      } else {
        carrinho.push({
          id: produto.id,
          nome: produto.nome,
          preco: produto.preco,
          quantidade: 1,
          imagemUrl: produto.imagemUrl,
          restauranteId: resAlvo.id,
          restauranteNome: resAlvo.nome,
        });
      }

      await AsyncStorage.setItem("@Foodly:cart", JSON.stringify(carrinho));
      Alert.alert("Sucesso", `${produto.nome} adicionado!`);
    } catch (error) {
      Alert.alert("Erro", "Falha ao processar carrinho.");
    }
  };

  const salvarRestaurante = async () => {
    try {
      if (!formRes.nome || !formRes.categoria)
        return Alert.alert("Aviso", "Preencha os campos.");
      await api.post("/restaurantes", formRes);
      setResModal(false);
      setFormRes({ nome: "", descricao: "", categoria: "", imagemUrl: "" });
      fetchInitialData();
    } catch (e) {
      Alert.alert("Erro", "Falha ao criar restaurante.");
    }
  };

  const salvarProduto = async () => {
    try {
      const payload = {
        ...formProd,
        preco: parseFloat(formProd.preco.replace(",", ".")),
        restauranteId: selectedRestaurante.id,
        categoriaId: Number(formProd.categoriaId),
      };
      await api.post("/produtos", payload);
      setProdModal(false);
      setFormProd({
        nome: "",
        descricao: "",
        preco: "",
        imagemUrl: "",
        categoriaId: "",
      });
      abrirCardapio(selectedRestaurante);
    } catch (e) {
      Alert.alert("Erro", "Falha ao criar produto.");
    }
  };

  const eDonoDesteRestaurante =
    userRole === "ROLE_ADMIN" ||
    (userRole === "ROLE_RESTAURANT_OWNER" &&
      selectedRestaurante?.nomeDono === userName);

  return (
    <View style={styles.mainContainer}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={fetchInitialData} />
        }
      >
        <PromoBanner />
        <CategorySelector
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          list={categorias}
        />
        <PlaceList
          locais={locais.filter(
            (l) =>
              selectedCategory === "Todos" || l.categoria === selectedCategory,
          )}
          onPress={abrirCardapio}
        />
        <View style={styles.footerSpacer} />
      </ScrollView>

      {(userRole === "ROLE_RESTAURANT_OWNER" || userRole === "ROLE_ADMIN") && (
        <TouchableOpacity style={styles.fab} onPress={() => setResModal(true)}>
          <LinearGradient
            colors={["#8A4FFF", "#4CC9A6"]}
            style={styles.fabGradient}
          >
            <Ionicons name="restaurant" size={22} color="#fff" />
            <Text style={styles.fabText}>Novo Restaurante</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}

      {/* Modal Cardápio */}
      <Modal visible={menuVisible} animationType="slide">
        <SafeAreaView style={styles.flexOne}>
          <View style={styles.menuTop}>
            <TouchableOpacity onPress={() => setMenuVisible(false)}>
              <Ionicons name="chevron-down" size={35} color="#333" />
            </TouchableOpacity>
            <Text style={styles.boldTextSmall}>
              {selectedRestaurante?.nome}
            </Text>
            {eDonoDesteRestaurante ? (
              <TouchableOpacity onPress={() => setProdModal(true)}>
                <LinearGradient
                  colors={["#8A4FFF", "#4CC9A6"]}
                  style={styles.btnSmallAddGradient}
                >
                  <Ionicons name="add" size={18} color="#fff" />
                  <Text style={styles.whiteBoldText}>ITEM</Text>
                </LinearGradient>
              </TouchableOpacity>
            ) : (
              <View style={{ width: 40 }} />
            )}
          </View>

          <FlatList
            data={produtos}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <View style={styles.itemCard}>
                <Image
                  source={{
                    uri: item.imagemUrl || "https://via.placeholder.com/150",
                  }}
                  style={styles.itemImg}
                />
                <View style={styles.itemInfo}>
                  <Text style={styles.boldText}>{item.nome}</Text>
                  <Text style={styles.priceText}>
                    R$ {item.preco.toFixed(2)}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => adicionarAoCarrinho(item, selectedRestaurante)}
                  style={{ padding: 10 }}
                >
                  <Ionicons name="add-circle" size={32} color="#00a86b" />
                </TouchableOpacity>
              </View>
            )}
          />
        </SafeAreaView>

        <Modal visible={prodModal} transparent animationType="fade">
          <View style={styles.overlay}>
            <View style={styles.dialog}>
              <View style={styles.modalHeaderRow}>
                <Text style={styles.modalTitleCustom}>Novo Produto</Text>
                <TouchableOpacity onPress={() => setProdModal(false)}>
                  <Ionicons name="close-circle" size={28} color="#FF5252" />
                </TouchableOpacity>
              </View>
              <TextInput
                placeholder="Nome"
                style={styles.inputStyledSimple}
                value={formProd.nome}
                onChangeText={(t) => setFormProd({ ...formProd, nome: t })}
              />
              <TextInput
                placeholder="Preço"
                keyboardType="numeric"
                style={styles.inputStyledSimple}
                value={formProd.preco}
                onChangeText={(t) => setFormProd({ ...formProd, preco: t })}
              />
              <TextInput
                placeholder="URL Foto"
                style={styles.inputStyledSimple}
                value={formProd.imagemUrl}
                onChangeText={(t) => setFormProd({ ...formProd, imagemUrl: t })}
              />

              <Text style={styles.labelSection}>Categoria</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ maxHeight: 50 }}
              >
                {categorias.map((c) => (
                  <TouchableOpacity
                    key={c.id}
                    style={[
                      styles.productChip,
                      formProd.categoriaId === String(c.id) &&
                        styles.productChipActive,
                    ]}
                    onPress={() =>
                      setFormProd({ ...formProd, categoriaId: String(c.id) })
                    }
                  >
                    <Text
                      style={[
                        styles.productChipText,
                        formProd.categoriaId === String(c.id) &&
                          styles.productChipTextActive,
                      ]}
                    >
                      {c.nome}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <TouchableOpacity
                style={styles.btnSaveProduct}
                onPress={salvarProduto}
              >
                <LinearGradient
                  colors={["#4CC9A6", "#8A4FFF"]}
                  style={styles.btnSaveGradient}
                >
                  <Text style={styles.btnSaveProductText}>SALVAR</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </Modal>

      <Modal visible={resModal} animationType="slide">
        <SafeAreaView style={styles.modalFullContainer}>
          <ScrollView style={{ padding: 20 }}>
            <TouchableOpacity onPress={() => setResModal(false)}>
              <Ionicons name="close" size={30} />
            </TouchableOpacity>
            <Text style={styles.modalTitleCustom}>Novo Restaurante</Text>

            <TextInput
              placeholder="Nome"
              style={styles.inputStyledSimple}
              value={formRes.nome}
              onChangeText={(t) => setFormRes({ ...formRes, nome: t })}
            />
            <TextInput
              placeholder="Descrição"
              style={styles.inputStyledSimple}
              value={formRes.descricao}
              onChangeText={(t) => setFormRes({ ...formRes, descricao: t })}
            />
            <TextInput
              placeholder="URL Imagem"
              style={styles.inputStyledSimple}
              value={formRes.imagemUrl}
              onChangeText={(t) => setFormRes({ ...formRes, imagemUrl: t })}
            />

            <Text style={styles.labelSection}>Selecione a Categoria</Text>
            <View style={styles.row}>
              {categorias.map((c) => (
                <TouchableOpacity
                  key={c.id}
                  onPress={() => setFormRes({ ...formRes, categoria: c.nome })}
                  style={[
                    styles.newChip,
                    formRes.categoria === c.nome && styles.newChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.newChipText,
                      formRes.categoria === c.nome && styles.newChipTextActive,
                    ]}
                  >
                    {c.nome}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              onPress={salvarRestaurante}
              style={styles.submitButton}
            >
              <LinearGradient
                colors={["#8A4FFF", "#4CC9A6"]}
                style={styles.submitGradient}
              >
                <Text style={styles.submitText}>CRIAR AGORA</Text>
              </LinearGradient>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: "#fff" },
  flexOne: { flex: 1 },
  footerSpacer: { height: 100 },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 20,
    borderRadius: 30,
    overflow: "hidden",
    elevation: 5,
  },
  fabGradient: { padding: 15, flexDirection: "row", alignItems: "center" },
  fabText: { color: "#fff", fontWeight: "bold", marginLeft: 8 },
  menuTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    paddingTop: 40,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  boldTextSmall: { fontWeight: "bold", fontSize: 18 },
  btnSmallAddGradient: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderRadius: 10,
  },
  whiteBoldText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
    marginLeft: 4,
  },
  itemCard: {
    flexDirection: "row",
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#f9f9f9",
    alignItems: "center",
  },
  itemImg: { width: 60, height: 60, borderRadius: 10 },
  itemInfo: { flex: 1, paddingLeft: 12 },
  boldText: { fontWeight: "bold", fontSize: 16 },
  priceText: { color: "#00a86b", fontWeight: "bold", marginTop: 4 },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    padding: 20,
  },
  dialog: { backgroundColor: "#fff", borderRadius: 20, padding: 20 },
  modalHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  modalTitleCustom: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  inputStyledSimple: {
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  labelSection: { fontWeight: "bold", marginVertical: 10 },
  productChip: {
    padding: 10,
    backgroundColor: "#eee",
    borderRadius: 20,
    marginRight: 8,
    height: 40,
  },
  productChipActive: { backgroundColor: "#8A4FFF" },
  productChipText: { color: "#666", fontWeight: "bold" },
  productChipTextActive: { color: "#fff" },
  btnSaveProduct: { marginTop: 15, borderRadius: 10, overflow: "hidden" },
  btnSaveGradient: { padding: 15, alignItems: "center" },
  btnSaveProductText: { color: "#fff", fontWeight: "bold" },
  row: { flexDirection: "row", flexWrap: "wrap" },
  newChip: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  newChipActive: { backgroundColor: "#4CC9A6", borderColor: "#4CC9A6" },
  newChipText: { color: "#666", fontWeight: "bold" },
  newChipTextActive: { color: "#fff" },
  submitButton: { marginTop: 20, borderRadius: 10, overflow: "hidden" },
  submitGradient: { padding: 15, alignItems: "center" },
  submitText: { color: "#fff", fontWeight: "bold" },
  modalFullContainer: { flex: 1, backgroundColor: "#fff" },
});
