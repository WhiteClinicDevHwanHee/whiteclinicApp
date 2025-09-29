import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { toCamelCase, toSnakeCase } from "../utils/caseConverter";

const BASE_URL = "https://whiteclinic-test-page-develop.up.railway.app";
// const BASE_URL = "https://whiteclinic.up.railway.app";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000,
});

// 로그인 엔드포인트를 지정하여 변환 로직에서 제외합니다.
const LOGIN_ENDPOINT = "/auth/login";

// 요청 인터셉터: 클라이언트 -> 서버
api.interceptors.request.use(
  async (config) => {
    // ⭐️ 수정된 부분: 로그인 요청일 경우 토큰 로직을 건너뜁니다.
    if (config.url === LOGIN_ENDPOINT) {
      return config;
    }

    // 1. 토큰 추가 (기존 로직)
    const token = await SecureStore.getItemAsync("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // 2. 요청 데이터 변환: 로그인 요청이 아닐 때만 적용
    if (config.data) {
      config.data = toSnakeCase(config.data);
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 응답 인터셉터: 서버 -> 클라이언트
api.interceptors.response.use(
  (response) => {
    // 1. 응답 데이터 변환: 로그인 응답이 아닐 때만 적용
    if (response.data && response.config.url !== LOGIN_ENDPOINT) {
      response.data = toCamelCase(response.data);
    }
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
