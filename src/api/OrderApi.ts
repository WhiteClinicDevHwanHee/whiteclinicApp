// export const OrderApi = async (
//   data: LoginData
// ): Promise<LoginResponse | null> => {
//   try {
//     const response = await api.post<LoginResponse>("/auth/login", data);

//     // ⭐️ 로그인 성공 시 세 가지 값을 모두 안전하게 저장
//     await SecureStore.setItemAsync("accessToken", response.data.access_token);
//     await SecureStore.setItemAsync("refreshToken", response.data.refresh_token);
//     await SecureStore.setItemAsync("sessionId", response.data.sessionId);

//     console.log("로그인 성공:", response.data);
//     return response.data;
//   } catch (error) {
//     if (axios.isAxiosError(error)) {
//       console.error("로그인 실패:", error.response?.data || error.message);
//     } else {
//       console.error("예상치 못한 에러:", error);
//     }
//     return null;
//   }
// };
