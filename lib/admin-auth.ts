import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from "firebase/auth";
import { auth } from "./firebase";

const AUTHORIZED_ADMIN_EMAIL =
  (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@boitumelobproductions.com").toLowerCase();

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

  try {
    const cred = await signInWithEmailAndPassword(auth, normalizedEmail, normalizedPass);
    const tokenResult = await cred.user.getIdTokenResult();
    const isAuthorized =
      tokenResult.claims.admin === true ||
      cred.user.email?.toLowerCase() === AUTHORIZED_ADMIN_EMAIL;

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
  } catch (firebaseErr: unknown) {
    const code = (firebaseErr as { code?: string })?.code;
    let errorMessage = "Invalid admin credentials. Please verify your email and password.";
    if (
      code === "auth/user-not-found" ||
      code === "auth/wrong-password" ||
      code === "auth/invalid-credential"
    ) {
      errorMessage = "Invalid email or password.";
    } else if (code === "auth/too-many-requests") {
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

export function subscribeAdminAuthState(callback: (user: AdminUser | null) => void) {
  if (typeof window === "undefined") return () => {};

  return onAuthStateChanged(auth, async (fbUser: User | null) => {
    if (fbUser) {
      try {
        const tokenResult = await fbUser.getIdTokenResult();
        const isAuthorized =
          tokenResult.claims.admin === true ||
          fbUser.email?.toLowerCase() === AUTHORIZED_ADMIN_EMAIL;

        if (isAuthorized) {
          const user: AdminUser = {
            email: fbUser.email || AUTHORIZED_ADMIN_EMAIL,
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

    callback(null);
  });
}
