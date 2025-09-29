import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createDrawerNavigator } from "@react-navigation/drawer";
import MainScreen from "./src/screens/MainScreen";
import LoginScreen from "./src/screens/LoginScreen";
import SettingsScreen from "./src/screens/SettingScreen";
import EngineerList from "./src/screens/EngineerList";
import Test from "./src/screens/Test";
import { DefaultTheme, Provider as PaperProvider } from "react-native-paper";

// 네비게이션 스택의 파라미터 타입 정의
type AuthStackParamList = {
  Login: undefined;
};

type AppDrawerParamList = {
  Main: undefined;
  Settings: undefined;
  Engineer: undefined;
  Test: undefined;
};

// 각 네비게이터 인스턴스 생성
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const AppDrawer = createDrawerNavigator<AppDrawerParamList>();

// 앱의 메인 콘텐츠를 담당하는 사이드바 네비게이터
const AppDrawerNavigator = () => {
  return (
    <AppDrawer.Navigator initialRouteName="Main">
      <AppDrawer.Screen
        name="Main"
        component={MainScreen}
        options={{ title: "일정 관리" }}
      />
      <AppDrawer.Screen
        name="Engineer"
        component={EngineerList}
        options={{ title: "기사 리스트" }}
      />
      <AppDrawer.Screen
        name="Test"
        component={Test}
        options={{ title: "테스트 페이지" }}
      />
      <AppDrawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: "설정" }}
      />
    </AppDrawer.Navigator>
  );
};
const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: "#4a90e2", // 화사한 파란색
    accent: "#5dade2", // 보조색
    background: "#f5f5f5", // 배경색
    surface: "#ffffff", // 표면색
  },
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean>(false);

  // 이 함수는 로그인 성공 시 호출되어 상태를 true로 변경합니다.
  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        {isAuthenticated ? (
          <AppDrawerNavigator />
        ) : (
          <AuthStack.Navigator>
            <AuthStack.Screen name="Login" options={{ headerShown: false }}>
              {(props) => (
                <LoginScreen {...props} onLoginSuccess={handleLoginSuccess} />
              )}
            </AuthStack.Screen>
          </AuthStack.Navigator>
        )}
      </NavigationContainer>
    </PaperProvider>
  );
}
