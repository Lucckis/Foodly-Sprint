import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

interface InputFieldProps extends TextInputProps {
  icon?: keyof typeof Ionicons.glyphMap;
  error?: string;
}

export default function InputField({ icon, error, ...props }: InputFieldProps) {
  return (
    <View style={styles.container}>
      <View style={[styles.inputContainer, error ? styles.inputError : {}]}>
        {icon && (
          <Ionicons name={icon} size={20} color="#4CC9A6" style={styles.icon} />
        )}
        <TextInput
          style={[styles.input, icon ? { paddingLeft: 38 } : {}]}
          placeholderTextColor="#aaa"
          {...props}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginVertical: 4,
  },
  inputContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    position: "relative",
    justifyContent: "center",
  },
  input: {
    padding: 12,
    fontSize: 16,
    color: "#333",
    minHeight: 52,
  },
  icon: {
    position: "absolute",
    left: 12,
    zIndex: 1,
  },
  inputError: {
    borderWidth: 1,
    borderColor: "#ff6b6b",
  },
  errorText: {
    color: "#ff6b6b",
    fontSize: 11,
    marginTop: 2,
    marginLeft: 8,
  },
});
