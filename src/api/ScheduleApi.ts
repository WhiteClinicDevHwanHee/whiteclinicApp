import { Schedule } from "../type/Schedule";
import api from "./api";

// 스케줄 데이터 타입 정의 (요청하신 형식에 맞춤)

/**
 * 특정 날짜의 스케줄 데이터를 불러오는 함수
 * @returns {Promise<Schedule[]>} - 스케줄 데이터 배열
 */
export const fetchSchedules = async (): Promise<Schedule[]> => {
  try {
    const response = await api.get(`/engineer-management/schedules`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch schedules:", error);
    return [];
  }
};
