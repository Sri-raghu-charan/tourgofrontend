/**
 * src/context/AuthContext.tsx
 *
 * Provides the authenticated Firebase user to the entire component tree.
 *
 * Usage:
 *   Wrap <App /> with <AuthProvider> in main.tsx.
 *   Then consume via `useAuth()` hook in any component.
 *
 * Behaviour:
 *   - `loading` is true while onAuthStateChanged is resolving the
 *     initial session on first render (avoids flash redirects).
 *   - `user` is null when signed out, FirebaseUser when signed in.
 */

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { auth } from "../firebase/firebase";

/* ── Types ── */

interface AuthContextValue {
  /** The currently signed-in Firebase user, or null when signed out. */
  user: User | null;
  /**
   * True only during the initial auth-state resolution.
   * Use this to render a splash/skeleton instead of bouncing to /login.
   */
  loading: boolean;
  /** Signs the current user out and clears the session. */
  logout: () => Promise<void>;
}

/* ── Context ── */

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/* ── Provider ── */

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    /**
     * onAuthStateChanged fires once immediately with the persisted
     * session (or null), then on every subsequent sign-in / sign-out.
     * The returned unsubscribe function is called on component unmount
     * to prevent memory leaks.
     */
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const logout = async (): Promise<void> => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

/* ── Hook ── */

/**
 * useAuthContext
 * Must be called inside a component that is a descendant of <AuthProvider>.
 */
export const useAuthContext = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (ctx === undefined) {
    throw new Error("useAuthContext must be used inside <AuthProvider>");
  }
  return ctx;
};
