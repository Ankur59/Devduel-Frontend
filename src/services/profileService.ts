
export const fetchProfile = async(apiClient) => {
  try {
    const response = await apiClient.get("/profile/getFullProfile");
  } catch (error) {
    console.log(error);
  }
};
