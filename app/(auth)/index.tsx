import { yupResolver } from "@hookform/resolvers/yup";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import * as yup from "yup";

import InputField from "../../components/CampoInput";
import SocialButton from "../../components/SocialButton";
import { loginWithEmail } from "../../services/authService";

const schema = yup.object({
  email: yup.string().email("E-mail inválido").required("Informe o e-mail"),
  senha: yup.string().min(6, "Mínimo 6 caracteres").required("Informe a senha"),
});

export default function LoginScreen() {
  const [loading, setLoading] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onLogin = async (data: any) => {
    try {
      setLoading(true);
      await loginWithEmail(data.email, data.senha);
      router.replace("/(tabs)/home");
    } catch (error: any) {
      const msg =
        error.response?.status === 403
          ? "E-mail ou senha incorretos."
          : "Erro ao conectar com o servidor.";
      Alert.alert("Erro de Acesso", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.wrapper}
    >
      <LinearGradient colors={["#4CC9A6", "#8A4FFF"]} style={styles.gradient}>
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <Image
            source={require("../../assets/images/Foodly.png")}
            style={styles.logo}
          />
          <Text style={styles.subtitle}>Seja bem-vindo de novo!</Text>

          <View style={styles.form}>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <InputField
                  placeholder="E-mail"
                  icon="mail-outline"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  onChangeText={onChange}
                  value={value}
                  error={errors.email?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="senha"
              render={({ field: { onChange, value } }) => (
                <InputField
                  placeholder="Senha"
                  icon="lock-closed-outline"
                  secureTextEntry
                  onChangeText={onChange}
                  value={value}
                  error={errors.senha?.message}
                />
              )}
            />

            <TouchableOpacity
              onPress={handleSubmit(onLogin)}
              style={styles.mainButton}
              disabled={loading}
            >
              <LinearGradient
                colors={["#8A4FFF", "#4CC9A6"]}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>
                  {loading ? "Autenticando..." : "Entrar"}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.link}
            onPress={() => router.push("/(auth)/cadastro")}
          >
            <Text style={styles.linkText}>
              Não tem conta? <Text style={styles.boldText}>Cadastre-se</Text>
            </Text>
          </TouchableOpacity>

          <View style={styles.socialContainer}>
            <Text style={styles.orText}>Ou acesse com</Text>
            <View style={styles.socialRow}>
              <SocialButton
                image={require("../../assets/images/Google.png")}
                onPress={() =>
                  Alert.alert("Aviso", "Configurar API futuramente.")
                }
              />
              <SocialButton
                image={require("../../assets/images/Facebook.png")}
                onPress={() =>
                  Alert.alert("Aviso", "Configurar API futuramente.")
                }
              />
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
  },
  logo: {
    width: 130,
    height: 130,
    marginBottom: 10,
  },
  subtitle: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 30,
    fontWeight: "500",
  },
  form: {
    width: "100%",
  },
  mainButton: {
    marginTop: 20,
    borderRadius: 16,
    overflow: "hidden",
  },
  buttonGradient: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  link: {
    marginTop: 25,
  },
  linkText: {
    color: "#fff",
    fontSize: 15,
  },
  boldText: {
    fontWeight: "bold",
  },
  socialContainer: {
    marginTop: 40,
    alignItems: "center",
  },
  orText: {
    color: "#fff",
    marginBottom: 15,
    fontSize: 14,
  },
  socialRow: {
    flexDirection: "row",
  },
});
