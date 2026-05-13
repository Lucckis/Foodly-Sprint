import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import LogoutButton from "../../components/logout";
import ProfileHeader from "../../components/profileHeader";
import ProfileSection from "../../components/profileSection";
import api from "../../services/api";
import { logout } from "../../services/authService";

interface UserData {
  nome: string;
  email: string;
  role: string;
  cep?: string;
  rua?: string;
  bairro?: string;
}

export default function Perfil() {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  const formatCEP = (val?: string) => {
    if (!val) return "Não informado";
    const clean = val.replace(/\D/g, "");
    return clean.length === 8
      ? `${clean.slice(0, 5)}-${clean.slice(5)}`
      : clean;
  };

  useEffect(() => {
    async function loadUserData() {
      try {
        const storedUser = await AsyncStorage.getItem("@Foodly:user");
        if (!storedUser) {
          router.replace("/(auth)");
          return;
        }

        const parsedUser = JSON.parse(storedUser);

        try {
          const response = await api.get("/usuarios");
          const dadosDoBanco = response.data.find(
            (u: any) => u.email === parsedUser.email,
          );

          if (dadosDoBanco) {
            setUser({
              ...dadosDoBanco,
              cep: formatCEP(dadosDoBanco.cep),
            });
            // Mantém o cache atualizado
            await AsyncStorage.setItem(
              "@Foodly:user",
              JSON.stringify(dadosDoBanco),
            );
          } else {
            setUser({ ...parsedUser, cep: formatCEP(parsedUser.cep) });
          }
        } catch (apiErr) {
          setUser({ ...parsedUser, cep: formatCEP(parsedUser.cep) });
        }
      } catch (err) {
        Alert.alert("Erro", "Falha ao carregar perfil.");
      } finally {
        setLoading(false);
      }
    }
    loadUserData();
  }, []);

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)");
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4CC9A6" />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <LinearGradient colors={["#f8f9ff", "#ffffff"]} style={{ flex: 1 }}>
        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}
        >
          {user && (
            <>
              <ProfileHeader
                name={user.nome}
                email={user.email}
                onEdit={() => {}}
              />

              <ProfileSection
                title="Informações da Conta"
                options={[
                  `Nome: ${user.nome}`,
                  `E-mail: ${user.email}`,
                  `Tipo: ${user.role === "ROLE_CUSTOMER" ? "Cliente" : "Restaurante"}`,
                ]}
              />

              <ProfileSection
                title="Endereço de Entrega"
                options={[
                  `CEP: ${user.cep}`,
                  `Rua: ${user.rua || "Não informada"}`,
                  `Bairro: ${user.bairro || "Não informado"}`,
                ]}
              />
            </>
          )}

          <View style={styles.logoutWrapper}>
            <LogoutButton onLogout={handleLogout} />
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, paddingHorizontal: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  logoutWrapper: { marginTop: 30, alignItems: "center", marginBottom: 40 },
});
