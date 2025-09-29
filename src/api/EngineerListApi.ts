import { Engineer } from "../type/Engineer";
import api from "./api";

export const fetchEngineer = async (): Promise<Engineer[]> => {
  try {
    const response = await api.get(`/engineer-management/engineers`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch engineer:", error);
    return [];
  }
};
