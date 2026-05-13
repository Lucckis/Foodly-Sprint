import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "./api";


export const loginWithEmail = async (email: string, senha: string) => {
  const response = await api.post("/auth/login", { email, senha });

  if (response.data.token) {
    const { token, role, nome } = response.data;

    await AsyncStorage.setItem("@Foodly:token", token);

    await AsyncStorage.setItem("@Foodly:role", role);
    await AsyncStorage.setItem("@Foodly:name", nome);

    await AsyncStorage.setItem("@Foodly:user", JSON.stringify(response.data));

    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }

  return response.data;
};

export const registerUser = async (userData: any) => {
  const payload = {
    nome: userData.nome,
    email: userData.email,
    senha: userData.senha,
    cep: userData.cep.replace(/\D/g, ""),
    role: userData.role,
  };

  const response = await api.post("/auth/register", payload);
  return response.data;
};

export const logout = async () => {
  await AsyncStorage.multiRemove([
    "@Foodly:token",
    "@Foodly:user",
    "@Foodly:role",
    "@Foodly:name",
  ]);

  delete api.defaults.headers.common["Authorization"];
};
