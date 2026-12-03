import { Session } from '@supabase/supabase-js';
import { createContext, ReactNode, useEffect, useState } from 'react';
import { supabase } from "@/../lib/supabase"

interface AuthContextValue  {
  session: Session|null;
};

export const AuthContext = createContext<AuthContextValue>({
  session: null,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session|null>(null);

  useEffect(() => {
    // Pick up a session that already exists when the app starts.
    supabase.auth.getSession().then(({ data }) => setSession(data.session));

    // Keep the session in sync on sign in, sign out and token refresh.
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  return <AuthContext value={{ session }}>{children}</AuthContext>;
}

