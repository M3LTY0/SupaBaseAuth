// Temporary sign-in state shared across the app.
// Nothing is checked against a server yet: signIn() just marks the user as
// signed in. When Supabase auth is added, replace the bodies of signIn and
// signOut with Supabase calls; the screens using useAuth() won't need to change.

import { createContext, ReactNode, useContext, useState } from 'react';

type AuthContextValue = {
  userEmail: string | null;
  signIn: (email: string) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const value: AuthContextValue = {
    userEmail,
    signIn: (email) => setUserEmail(email),
    signOut: () => setUserEmail(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return context;
}
