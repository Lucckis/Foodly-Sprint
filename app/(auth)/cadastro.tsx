import { yupResolver } from "@hookform/resolvers/yup";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import * as yup from "yup";

import InputField from "../../components/CampoInput";
import { registerUser } from "../../services/authService";

const { width } = Dimensions.get("window");

// Schema de validação
const schema = yup.object({
  nome: yup.string().required("Nome é obrigatório"),
  email: yup.string().email("E-mail inválido").required("E-mail é obrigatório"),
  senha: yup
    .string()
    .min(6, "Mínimo 6 caracteres")
    .required("Senha obrigatória"),
  cep: yup.string().min(8, "CEP incompleto").required("CEP é obrigatório"),
  role: yup.string().required("Selecione o tipo de conta"),
  rua: yup.string(),
  bairro: yup.string(),
});

export default function CadastroScreen() {
  const [loading, setLoading] = useState(false);
  const [buscandoCep, setBuscandoCep] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { role: "ROLE_CUSTOMER", rua: "", bairro: "" },
  });

  const handleCepChange = async (
    text: string,
    onChange: (t: string) => void,
  ) => {
    const cepLimpo = text.replace(/\D/g, "");
    let displayCep = cepLimpo;
    if (cepLimpo.length > 5)
      displayCep = `${cepLimpo.slice(0, 5)}-${cepLimpo.slice(5, 8)}`;
    onChange(displayCep);

    if (cepLimpo.length === 8) {
      try {
        setBuscandoCep(true);
        const response = await fetch(
          `https://viacep.com.br/ws/${cepLimpo}/json/`,
        );
        const data = await response.json();
        if (!data.erro) {
          setValue("rua", data.logradouro);
          setValue("bairro", data.bairro);
        } else {
          Alert.alert("Erro", "CEP não encontrado.");
        }
      } catch (error) {
        console.error(error);
      } finally {
        setBuscandoCep(false);
      }
    }
  };

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      const payload = { ...data, cep: data.cep.replace(/\D/g, "") };
      await registerUser(payload);
      Alert.alert("Sucesso", "Conta criada com sucesso!");
      router.replace("/(auth)");
    } catch (err: any) {
      const msg = err.response?.data?.message || "Erro ao realizar cadastro.";
      Alert.alert("Erro", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={["#4CC9A6", "#8A4FFF"]} style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={require("../../assets/images/Foodly.png")}
          style={styles.miniLogo}
        />
        <Text style={styles.title}>Crie sua conta</Text>

        <View style={styles.formContainer}>
          <Controller
            control={control}
            name="nome"
            render={({ field: { onChange, value } }) => (
              <InputField
                placeholder="Nome Completo"
                icon="person-outline"
                onChangeText={onChange}
                value={value}
                error={errors.nome?.message}
              />
            )}
          />

          <View style={styles.row}>
            <View style={styles.col}>
              <Controller
                control={control}
                name="cep"
                render={({ field: { onChange, value } }) => (
                  <View>
                    <InputField
                      placeholder="00000-000"
                      icon="location-outline"
                      keyboardType="numeric"
                      maxLength={9}
                      onChangeText={(t) => handleCepChange(t, onChange)}
                      value={value}
                      error={errors.cep?.message}
                    />
                    {buscandoCep && (
                      <ActivityIndicator
                        size="small"
                        color="#4CC9A6"
                        style={styles.loaderInside}
                      />
                    )}
                  </View>
                )}
              />
            </View>
            <View style={styles.col}>
              <Controller
                control={control}
                name="rua"
                render={({ field: { value } }) => (
                  <InputField
                    placeholder="Rua"
                    icon="map-outline"
                    value={value}
                    editable={false}
                  />
                )}
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.col}>
              <Controller
                control={control}
                name="bairro"
                render={({ field: { value } }) => (
                  <InputField
                    placeholder="Bairro"
                    icon="business-outline"
                    value={value}
                    editable={false}
                  />
                )}
              />
            </View>
            <View style={styles.col}>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                  <InputField
                    placeholder="E-mail"
                    icon="mail-outline"
                    autoCapitalize="none"
                    onChangeText={onChange}
                    value={value}
                    error={errors.email?.message}
                  />
                )}
              />
            </View>
          </View>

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

          <Text style={styles.labelRole}>Tipo de conta:</Text>
          <Controller
            control={control}
            name="role"
            render={({ field: { onChange, value } }) => (
              <View style={styles.row}>
                <TouchableOpacity
                  style={[
                    styles.roleButton,
                    value === "ROLE_CUSTOMER" && styles.roleActive,
                  ]}
                  onPress={() => onChange("ROLE_CUSTOMER")}
                >
                  <Text
                    style={[
                      styles.roleText,
                      value === "ROLE_CUSTOMER" && styles.roleTextActive,
                    ]}
                  >
                    Cliente
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.roleButton,
                    value === "ROLE_RESTAURANT_OWNER" && styles.roleActive,
                  ]}
                  onPress={() => onChange("ROLE_RESTAURANT_OWNER")}
                >
                  <Text
                    style={[
                      styles.roleText,
                      value === "ROLE_RESTAURANT_OWNER" &&
                        styles.roleTextActive,
                    ]}
                  >
                    Restaurante
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          />

          <TouchableOpacity
            onPress={handleSubmit(onSubmit)}
            style={styles.btn}
            disabled={loading}
          >
            <LinearGradient
              colors={["#8A4FFF", "#4CC9A6"]}
              style={styles.btnG}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.btnT}>
                {loading ? "CADASTRANDO..." : "FINALIZAR CADASTRO"}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.replace("/(auth)")}
            style={styles.loginLink}
          >
            <Text style={styles.loginLinkText}>
              Já tem uma conta?{" "}
              <Text style={styles.loginLinkBold}>Faça login</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  scroll: { alignItems: "center", paddingBottom: 40 },
  miniLogo: { width: 90, height: 90, marginTop: 40, marginBottom: 10 },
  title: { color: "#fff", fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  formContainer: { width: width * 0.9, alignItems: "center" },

  row: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  col: {
    width: "49%",
  },

  loaderInside: { position: "absolute", right: 12, top: 22 },
  labelRole: {
    color: "#fff",
    alignSelf: "flex-start",
    marginTop: 15,
    marginBottom: 10,
    fontSize: 14,
    fontWeight: "bold",
  },

  roleButton: {
    width: "49%",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  roleActive: { backgroundColor: "#fff", borderColor: "#fff" },
  roleText: { color: "#fff", fontWeight: "bold" },
  roleTextActive: { color: "#8A4FFF" },

  btn: { width: "100%", marginTop: 20, borderRadius: 16 },
  btnG: { paddingVertical: 18, borderRadius: 16, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "bold", fontSize: 16, letterSpacing: 1 },

  loginLink: { marginTop: 25 },
  loginLinkText: { color: "#fff", fontSize: 14 },
  loginLinkBold: { fontWeight: "bold", textDecorationLine: "underline" },
});
