import { useEffect, useState } from "react";
import { Bell, LogIn, LogOut, Mail, Search, X } from "lucide-react";

function getInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "GU";
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default function Header({
  loading,
  onReload,
  activePage,
  adminDisplayName = "Guest User",
  loggedIn = false,
  authError = "",
  onSendVerification,
  onLogout,
}) {
  const [showLoginCard, setShowLoginCard] = useState(false);
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  useEffect(() => {
    if (authError) {
      setError(authError);
    }
  }, [authError]);

  const pageLabel = {
    dashboard: "Dashboard",
    staff: "Staff & Workload",
    patients: "Patient Flow",
    ops: "Operations",
    reports: "Reports",
    settings: "Settings",
  }[activePage];

  const initials = getInitials(adminDisplayName);

  const sendVerification = async () => {
    if (!onSendVerification) {
      return;
    }

    const normalizedEmail = email.trim();
    if (!normalizedEmail) {
      setError("Please enter your admin email.");
      return;
    }

    setError("");
    setSending(true);
    try {
      const result = await onSendVerification({ email: normalizedEmail });
      setInfo(result?.message || `Verification link sent to ${normalizedEmail}.`);
    } catch (requestError) {
      setError(requestError?.message || "Unable to send verification link.");
    } finally {
      setSending(false);
    }
  };

  return (
    <header className="h-[88px] bg-white border-b border-gray-100 flex items-center justify-between px-3 sm:px-5 gap-3 sm:gap-4 flex-shrink-0 relative">
      <div className="flex-1 min-w-0 flex items-center gap-3">
        <div className="hidden md:block">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Section</p>
          <p className="text-lg font-bold text-gray-800">{pageLabel}</p>
        </div>
        <div className="relative flex-1 max-w-xs sm:max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search patient ID or ticket..."
            className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-4 py-1.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-3 border-l border-gray-100 min-w-0">
        <button
          onClick={onReload}
          className="hidden sm:inline-flex text-xs font-semibold text-orange-600 bg-orange-50 border border-orange-100 px-3 py-1.5 rounded-lg hover:bg-orange-100 transition"
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>

        <button className="relative text-slate-400 hover:text-orange-500 p-1 transition">
          <Bell size={22} />
          <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
        </button>

        <div className="flex items-center gap-2 min-w-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white text-base sm:text-lg font-black ring-2 sm:ring-4 ring-orange-200 transition">
            {initials}
          </div>
          <span className="text-sm sm:text-base text-slate-700 font-semibold truncate max-w-[88px] sm:max-w-[180px]">
            {adminDisplayName}
          </span>
        </div>

        {loggedIn ? (
          <button
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 bg-gray-100 border border-gray-200 px-2.5 py-1.5 rounded-lg hover:bg-gray-200 transition"
          >
            <LogOut size={14} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        ) : (
          <button
            onClick={() => {
              setShowLoginCard((previous) => !previous);
              setError("");
              setInfo("");
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-700 bg-orange-100 border border-orange-200 px-2.5 py-1.5 rounded-lg hover:bg-orange-200 transition"
          >
            <LogIn size={14} />
            <span>Login</span>
          </button>
        )}
      </div>

      {!loggedIn && showLoginCard && (
        <div className="absolute top-[96px] right-3 sm:right-5 w-[min(24rem,calc(100vw-1.5rem))] bg-white border border-gray-200 rounded-2xl shadow-xl p-4 z-40">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <p className="text-sm font-bold text-gray-800">Admin Login</p>
              <p className="text-xs text-gray-500">Get email verification link</p>
            </div>
            <button
              onClick={() => setShowLoginCard(false)}
              className="text-gray-400 hover:text-gray-700 p-1 rounded-lg hover:bg-gray-100 transition"
            >
              <X size={14} />
            </button>
          </div>

          <div className="relative">
            <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
              onKeyDown={(event) => event.key === "Enter" && sendVerification()}
              placeholder="admin@hospital.com"
              className="w-full border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 text-sm text-gray-800 bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
            />
          </div>

          {error && <p className="text-xs text-red-500 bg-red-50 border border-red-100 px-3 py-2 rounded-xl mt-2">{error}</p>}
          {info && <p className="text-xs text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-xl mt-2">{info}</p>}

          <button
            onClick={sendVerification}
            disabled={sending}
            className="mt-3 w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold py-2.5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-orange-200"
          >
            {sending ? <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <Mail size={14} />}
            {sending ? "Sending..." : "Send Verification Link"}
          </button>
        </div>
      )}
    </header>
  );
}
