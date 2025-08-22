import React, {
  createContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface AuthProp {
  isAuthenticated?: boolean;
  user?: {
    id?: string;
    email?: string;
    name?: string;
  };
  isLoading?: boolean;
}

interface AuthContextType {
  auth: AuthProp;
  setAuth: React.Dispatch<React.SetStateAction<AuthProp>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [auth, setAuth] = useState<AuthProp>({
    isAuthenticated: false,
    isLoading: true,
  });

  // Check authentication status on mount
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const response = await fetch("/api/auth/verify", {
          credentials: "include",
        });

        if (response.ok) {
          const userData = await response.json();
          setAuth({
            isAuthenticated: true,
            user: userData.user,
            isLoading: false,
          });
        } else {
          setAuth({
            isAuthenticated: false,
            isLoading: false,
          });
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        setAuth({
          isAuthenticated: false,
          isLoading: false,
        });
      }
    };

    checkAuthStatus();
  }, []);

  useEffect(() => {
    console.log("Auth state updated:", auth);
  }, [auth]);

  return (
    <AuthContext.Provider value={{ auth, setAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
