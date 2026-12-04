import { useContext } from "react";
import { AuthContext } from "./AuthProvider";

export function useAuth() {
  const { session, loading } = useContext(AuthContext);

  const userEmail = session?.user.email ?? null;
  const isAdmin = session?.user.app_metadata?.role === "admin";

  return {
    userEmail,
    isAdmin,
    loading,
  };
}
