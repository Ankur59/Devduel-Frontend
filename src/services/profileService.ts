import type { AxiosInstance } from "axios";

export const fetchProfile = async (apiClient: AxiosInstance) => {
    const response = await apiClient.get("/profile/getFullProfile");
    return response.data.message;
};
