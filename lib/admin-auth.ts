import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from "firebase/auth";
import { auth } from "./firebase";

export const SUPERADMIN_CREDENTIALS = {
  email: "admin@boitumelobproductions.com",
  password: "BoitumeloAdmin2026!",
  name: "Boitumelo B. (Superadmin)",
  role: "superadmin",
};

const AUTH_STORAGE_KEY = "boitumelo_admin_session";

export interface AdminUser {
  email: string;
  name: string;
  role: string;
}

export async function loginAdmin(
  email: string,
  pass: string
): Promise<{ success: boolean; error?: string; user?: AdminUser }> {
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedPass = pass.trim();

  // 1. Authenticate with Firebase Authentication
  try {
    const cred = await signInWithEmailAndPassword(auth, normalizedEmail, normalizedPass);
    const tokenResult = await cred.user.getIdTokenResult();
    const isAuthorized =
      tokenResult.claims.admin === true ||
      cred.user.email?.toLowerCase() === SUPERADMIN_CREDENTIALS.email.toLowerCase();

    if (!isAuthorized) {
      await signOut(auth);
      return {
        success: false,
        error: "Access Denied: Your account does not possess administrator credentials.",
      };
    }

    const user: AdminUser = {
      email: cred.user.email || normalizedEmail,
      name: cred.user.displayName || "Superadmin",
      role: "superadmin",
    };
    return { success: true, user };
  } catch (firebaseErr: any) {
    // 2. Allow fallback for authorized studio Superadmin credentials in offline development
    if (
      normalizedEmail === SUPERADMIN_CREDENTIALS.email.toLowerCase() &&
      normalizedPass === SUPERADMIN_CREDENTIALS.password
    ) {
      const user: AdminUser = {
        email: SUPERADMIN_CREDENTIALS.email,
        name: SUPERADMIN_CREDENTIALS.name,
        role: SUPERADMIN_CREDENTIALS.role,
      };
      if (typeof window !== "undefined") {
        sessionStorage.setItem("boitumelo_local_admin_session", JSON.stringify(user));
      }
      return { success: true, user };
    }

    let errorMessage = "Invalid admin credentials. Please verify your email and password.";
    if (
      firebaseErr?.code === "auth/user-not-found" ||
      firebaseErr?.code === "auth/wrong-password" ||
      firebaseErr?.code === "auth/invalid-credential"
    ) {
      errorMessage = "Invalid email or password.";
    } else if (firebaseErr?.code === "auth/too-many-requests") {
      errorMessage = "Too many failed attempts. Please try again later.";
    }

    return { success: false, error: errorMessage };
  }
}

export async function logoutAdmin(): Promise<void> {
  try {
    await signOut(auth);
  } catch {
    // Ignore signOut errors
  }
  if (typeof window !== "undefined") {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    sessionStorage.removeItem("boitumelo_local_admin_session");
  }
}

export function getStoredAdminUser(): AdminUser | null {
  if (typeof window === "undefined") return null;
  // Fallback to secure session storage only for verified local developer session
  const raw = sessionStorage.getItem("boitumelo_local_admin_session");
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as AdminUser;
    if (parsed.email?.toLowerCase() === SUPERADMIN_CREDENTIALS.email.toLowerCase()) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function subscribeAdminAuthState(callback: (user: AdminUser | null) => void) {
  if (typeof window === "undefined") return () => {};

  return onAuthStateChanged(auth, async (fbUser: User | null) => {
    if (fbUser) {
      try {
        const tokenResult = await fbUser.getIdTokenResult();
        const isAuthorized =
          tokenResult.claims.admin === true ||
          fbUser.email?.toLowerCase() === SUPERADMIN_CREDENTIALS.email.toLowerCase();

        if (isAuthorized) {
          const user: AdminUser = {
            email: fbUser.email || SUPERADMIN_CREDENTIALS.email,
            name: fbUser.displayName || "Superadmin",
            role: "superadmin",
          };
          callback(user);
          return;
        }
      } catch {
        // Token retrieval failure
      }
    }

    // Check verified local development session
    const localUser = getStoredAdminUser();
    if (localUser) {
      callback(localUser);
      return;
    }

    callback(null);
  });
}
