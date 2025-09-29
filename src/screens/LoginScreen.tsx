import React, { useState, useEffect } from "react";
import {
  View,
  TextInput,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from "react-native";
import CheckBox from "expo-checkbox";
import { handleLoginWithAutoLogin } from "../api/loginApi";
// import logo from "../../assets/logo.png"; // 로컬 이미지 경로

type LoginScreenProps = {
  onLoginSuccess: () => void;
};

const LoginScreen = ({ onLoginSuccess }: LoginScreenProps) => {
  const [adminID, setAdminID] = useState<string>("");
  const [adminPW, setAdminPW] = useState<string>("");
  const [isAutoLogin, setIsAutoLogin] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // 앱 시작 시 자동 로그인 시도
    const tryAutoLogin = async () => {
      try {
        const response = await handleLoginWithAutoLogin({ onLoginSuccess });
        if (response) {
          setIsAutoLogin(true);
        }
      } catch (error) {
        // 자동 로그인 실패 시 상태 초기화
        console.error("자동 로그인 실패:", error);
      } finally {
        setIsLoading(false);
      }
    };
    tryAutoLogin();
  }, []);

  const handleLogin = async () => {
    if (!adminID || !adminPW) {
      Alert.alert("오류", "ID와 비밀번호를 모두 입력해주세요.");
      return;
    }

    setIsLoading(true);
    const success = await handleLoginWithAutoLogin({
      adminID,
      adminPW,
      isAutoLogin,
      onLoginSuccess,
    });
    setIsLoading(false);

    if (!success) {
      Alert.alert("실패", "ID 또는 비밀번호가 올바르지 않습니다.");
    }
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4a90e2" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* <Image source={logo} style={styles.logo} resizeMode="contain" /> */}
      <TextInput
        style={styles.input}
        placeholder="관리자 ID"
        value={adminID}
        onChangeText={setAdminID}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="비밀번호"
        secureTextEntry
        value={adminPW}
        onChangeText={setAdminPW}
      />
      <View style={styles.checkboxContainer}>
        <CheckBox
          value={isAutoLogin}
          onValueChange={setIsAutoLogin}
          color={isAutoLogin ? "#4a90e2" : "#999"}
        />
        <Text style={styles.checkboxText}>자동 로그인</Text>
      </View>
      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>로그인</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  logo: {
    width: 200,
    height: 100,
    alignSelf: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
    color: "#333",
  },
  input: {
    height: 50,
    backgroundColor: "#fff",
    borderColor: "#e0e0e0",
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  checkboxText: {
    marginLeft: 8,
    color: "#555",
  },
  loginButton: {
    height: 50,
    backgroundColor: "#4a90e2",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default LoginScreen;
