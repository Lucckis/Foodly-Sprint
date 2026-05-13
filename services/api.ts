import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { Platform } from "react-native";

const API_URL =
  Platform.OS === "android" ? "http://10.0.2.2:8080" : "http://localhost:8080";

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem("@Foodly:token");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error("Erro ao recuperar token no interceptor", error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => {
    const fixTypes = (obj: any) => {
      if (!obj || typeof obj !== "object") return obj;
      if (obj.id) obj.id = Number(obj.id);
      if (obj.preco) obj.preco = Number(obj.preco);
      if (obj.restauranteId) obj.restauranteId = Number(obj.restauranteId);
      if (obj.categoriaId) obj.categoriaId = Number(obj.categoriaId);
      return obj;
    };

    if (Array.isArray(response.data)) {
      response.data = response.data.map(fixTypes);
    } else if (response.data && typeof response.data === "object") {
      response.data = fixTypes(response.data);
    }
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 403) {
      console.error("🛑 ERRO 403 (FORBIDDEN):");
      console.error("- Rota:", error.config.url);
      console.error(
        "- Token enviado:",
        error.config.headers.Authorization ? "Sim" : "Não",
      );
      console.error("- Resposta da API:", error.response.data);
    }
    return Promise.reject(error);
  },
);

export default api;
