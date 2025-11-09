import React, { createContext, useState, type ReactNode } from "react";

interface AuthProp {
  accessToken?: string;
  user?: {
    id?: string;
    email?: string;
    name?: string;
  };
  roleCode?: string;
}

interface AuthContextType {
  auth: AuthProp;
  setAuth: React.Dispatch<React.SetStateAction<AuthProp>>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [auth, setAuth] = useState<AuthProp>({});

  return (
    <AuthContext.Provider value={{ auth, setAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
