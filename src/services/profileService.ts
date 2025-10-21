import type { AxiosInstance } from "axios";

export const fetchProfile = async (apiClient: AxiosInstance) => {
  try {
    const response = await apiClient.get("/profile/getFullProfile");
    return response.data.message;
  } catch (error) {
    console.log("error while fetching profile data", error);
    throw new Error("Could not retrieve profile information.");
  }
};
