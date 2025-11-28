import { fetchProfile } from "@/services/profileService";
import { useQuery } from "@tanstack/react-query";

import useAxiosPrivate from "../useAxiosPrivate";

const useProfileQuery = () => {
  const axiosprivate = useAxiosPrivate();
  return useQuery({
    queryKey: ["profile", "currentUser"],
    queryFn: () => fetchProfile(axiosprivate),
    staleTime: 1000 * 5 * 60,
  });
};

export default useProfileQuery;
