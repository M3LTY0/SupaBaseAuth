// Temporary sign-in state shared across the app.
// Nothing is checked against a server yet: signIn() just marks the user as
// signed in. When Supabase auth is added, replace the bodies of signIn and
// signOut with Supabase calls; the screens using useAuth() won't need to change.

import { createContext, ReactNode, useContext, useState } from 'react';

// Temporary: anyone who signs in with one of these emails is treated as an admin.
// With Supabase, store the role on the user (e.g. app_metadata.role = 'admin')
// and enforce it on the server with row level security, not just in the app.
const ADMIN_EMAILS = ['admin@employportal.com'];

type AuthContextValue = {
  userEmail: string | null;
  isAdmin: boolean;
  signIn: (email: string) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const value: AuthContextValue = {
    userEmail,
    isAdmin: userEmail !== null && ADMIN_EMAILS.includes(userEmail.toLowerCase()),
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
