import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authApi, clearStoredPatientToken, getStoredPatientToken } from "../api/apiClient";

const AuthContext = createContext(null);

function persistPatientSession(token) {
  window.localStorage.setItem("token", token);
  window.localStorage.setItem("patientToken", token);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const token = getStoredPatientToken();

      if (!token) {
        setCurrentUser(null);
        setIsAuthLoading(false);
        return;
      }

      try {
        const patient = await authApi.getPatientProfile();
        setCurrentUser(patient);
      } catch (error) {
        clearStoredPatientToken();
        setCurrentUser(null);
      } finally {
        setIsAuthLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = ({ token, user }) => {
    persistPatientSession(token);
    setCurrentUser(user);
  };

  const logout = () => {
    clearStoredPatientToken();
    setCurrentUser(null);
  };

  const value = useMemo(
    () => ({
      currentUser,
      isAuthenticated: Boolean(currentUser),
      isAuthLoading,
      login,
      logout,
      setCurrentUser,
    }),
    [currentUser, isAuthLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
