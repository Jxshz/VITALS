import { onAuthStateChanged, sendSignInLinkToEmail, signInWithEmailLink, isSignInWithEmailLink, signOut } from "firebase/auth";
import { collection, getDocs, limit, query, where } from "firebase/firestore";
import { auth, db, firebaseMissingKeys } from "./firebase";

const EMAIL_STORAGE_KEY = "vitals_email_link_target";
const ADMIN_COLLECTION = "admin_profiles";
const REQUIRE_ADMIN_PROFILE = import.meta.env.VITE_REQUIRE_ADMIN_PROFILE === "true";

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function ensureFirebaseConfigured() {
  if (auth && db) {
    return;
  }

  const detail = firebaseMissingKeys.length > 0
    ? ` Missing: ${firebaseMissingKeys.join(", ")}`
    : "";
  throw new Error(`Firebase is not configured.${detail}`);
}

export async function sendAdminEmailLink(email) {
  ensureFirebaseConfigured();
  const normalizedEmail = normalizeEmail(email);
  if (!isValidEmail(normalizedEmail)) {
    throw new Error("Enter a valid admin email.");
  }

  const redirectUrl = import.meta.env.VITE_AUTH_REDIRECT_URL || window.location.origin;

  await sendSignInLinkToEmail(auth, normalizedEmail, {
    url: redirectUrl,
    handleCodeInApp: true,
  });

  window.localStorage.setItem(EMAIL_STORAGE_KEY, normalizedEmail);

  return {
    message: `Verification link sent to ${normalizedEmail}. Check your inbox.`,
  };
}

export async function completeEmailLinkSignInIfPresent() {
  ensureFirebaseConfigured();

  if (!isSignInWithEmailLink(auth, window.location.href)) {
    return null;
  }

  const email = window.localStorage.getItem(EMAIL_STORAGE_KEY);
  if (!email) {
    throw new Error("Email not found on this device. Request a new verification link and open it here.");
  }

  const userCredential = await signInWithEmailLink(auth, email, window.location.href);
  window.localStorage.removeItem(EMAIL_STORAGE_KEY);

  const cleanUrl = new URL(window.location.href);
  cleanUrl.search = "";
  cleanUrl.hash = "";
  window.history.replaceState({}, document.title, cleanUrl.pathname);

  return userCredential.user;
}

async function getAdminProfile(email) {
  const adminQuery = query(
    collection(db, ADMIN_COLLECTION),
    where("email", "==", email),
    limit(1),
  );

  const snapshot = await getDocs(adminQuery);
  if (snapshot.empty) {
    return null;
  }

  return snapshot.docs[0].data();
}

export async function assertAdminAccess(user) {
  ensureFirebaseConfigured();

  const email = normalizeEmail(user?.email);
  if (!email) {
    throw new Error("Signed-in account does not have an email address.");
  }

  const adminProfile = await getAdminProfile(email);

  if (!adminProfile) {
    if (REQUIRE_ADMIN_PROFILE) {
      throw new Error("Admin profile not found for this email.");
    }

    return {
      displayName: user.displayName || "Admin User",
      role: "admin",
    };
  }

  if (adminProfile.is_active === false) {
    throw new Error("Admin account is disabled.");
  }

  if (adminProfile.role && adminProfile.role !== "admin") {
    throw new Error("Only admin users can access this dashboard.");
  }

  return {
    displayName: adminProfile.display_name || user.displayName || "Admin User",
    role: adminProfile.role || "admin",
  };
}

export function subscribeToAuthState(callback) {
  if (!auth) {
    return () => {};
  }

  return onAuthStateChanged(auth, callback);
}

export async function signOutAdmin() {
  if (!auth) {
    return;
  }

  await signOut(auth);
}
