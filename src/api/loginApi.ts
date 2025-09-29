import axios from "axios";
import * as SecureStore from "expo-secure-store";

// 자동 로그인 저장 키
const AUTO_LOGIN_KEY_ID = "autoLoginId";
const AUTO_LOGIN_KEY_PW = "autoLoginPw";

// 백엔드 기본 URL (실제 URL로 변경하세요)
const BASE_URL = "https://whiteclinic-test-page-develop.up.railway.app";
const LOGIN_ENDPOINT = "/auth/login";

// 로그인 요청에 사용할 데이터의 타입을 정의합니다.
type LoginData = {
  adminID: string;
  adminPW: string;
};

// 로그인 성공 시 백엔드에서 받을 응답 데이터의 타입을 정의합니다.
type LoginResponse = {
  access_token: string;
  refresh_token: string;
  sessionId: string;
};

/**
 * 일반 로그인 및 자동 로그인 로직을 통합하여 처리합니다.
 * @param {object} params - 로그인 정보와 콜백 함수를 포함하는 객체
 * @param {string} [params.adminID] - 관리자 ID (자동 로그인 시에는 생략 가능)
 * @param {string} [params.adminPW] - 비밀번호 (자동 로그인 시에는 생략 가능)
 * @param {boolean} [params.isAutoLogin=false] - 자동 로그인 여부
 * @param {() => void} params.onLoginSuccess - 로그인 성공 시 호출될 콜백 함수
 * @returns {Promise<boolean>} - 로그인 성공 여부
 */
export const handleLoginWithAutoLogin = async ({
  adminID,
  adminPW,
  isAutoLogin = false,
  onLoginSuccess,
}: {
  adminID?: string;
  adminPW?: string;
  isAutoLogin?: boolean;
  onLoginSuccess: () => void;
}): Promise<boolean> => {
  let loginId = adminID;
  let loginPw = adminPW;

  // 자동 로그인 시도
  if (!loginId || !loginPw) {
    loginId = (await SecureStore.getItemAsync(AUTO_LOGIN_KEY_ID)) || "";
    loginPw = (await SecureStore.getItemAsync(AUTO_LOGIN_KEY_PW)) || "";
  }

  if (!loginId || !loginPw) {
    // 정보가 없으면 실패
    return false;
  }

  try {
    const response = await axios.post<LoginResponse>(
      `${BASE_URL}${LOGIN_ENDPOINT}`,
      { adminID: loginId, adminPW: loginPw }
    );

    if (response.data) {
      await SecureStore.setItemAsync("accessToken", response.data.access_token);
      await SecureStore.setItemAsync(
        "refreshToken",
        response.data.refresh_token
      );
      await SecureStore.setItemAsync("sessionId", response.data.sessionId);

      if (isAutoLogin) {
        await SecureStore.setItemAsync(AUTO_LOGIN_KEY_ID, loginId);
        await SecureStore.setItemAsync(AUTO_LOGIN_KEY_PW, loginPw);
      } else {
        await SecureStore.deleteItemAsync(AUTO_LOGIN_KEY_ID);
        await SecureStore.deleteItemAsync(AUTO_LOGIN_KEY_PW);
      }
      onLoginSuccess();
      return true;
    }
    return false;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("로그인 실패:", error.response?.data || error.message);
    } else {
      console.error("예상치 못한 에러:", error);
    }
    // 로그인 실패 시 SecureStore 정보 삭제 (필요에 따라)
    await SecureStore.deleteItemAsync(AUTO_LOGIN_KEY_ID);
    await SecureStore.deleteItemAsync(AUTO_LOGIN_KEY_PW);
    return false;
  }
};
