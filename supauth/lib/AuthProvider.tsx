import { Session } from "@supabase/supabase-js";
import { createContext, ReactNode, useEffect, useState } from "react";
import { supabase } from "@/../lib/supabase";

const ADMIN_EMAILS = "admin@employportal.com";

interface AuthContextValue {
  session: Session | null;
  loading: boolean;
  admin: boolean;
}

export const AuthContext = createContext<AuthContextValue>({
  session: null,
  loading: true,
  admin: false,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  const admin = session?.user.email?.toLowerCase() === ADMIN_EMAILS

  useEffect(() => {
    // Pick up a session that already exists when the app starts.
    supabase.auth
      .getSession()
      .then(({ data }) => setSession(data.session))
      .catch(() => setSession(null))
      .finally(() => setLoading(false));

   

    // Keep the session in sync on sign in, sign out and token refresh.
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <AuthContext value={{ session, loading, admin }}>{children}</AuthContext>
  );
}
