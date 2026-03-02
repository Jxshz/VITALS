import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import PulseLogo from "../common/PulseLogo";

export default function LoginPage({ onSendVerification, authError = "" }) {
  const [email, setEmail] = useState("");
  const [info, setInfo] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (authError) {
      setErr(authError);
    }
  }, [authError]);

  const sendVerificationLink = async () => {
    if (!email) {
      setErr("Please enter your admin email.");
      return;
    }

    setErr("");
    setLoading(true);
    try {
      const result = await onSendVerification({ email });
      setInfo(result?.message || `Verification link sent to ${email}`);
      setErr("");
    } catch (error) {
      setErr(error?.message || "Unable to send verification link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-100 relative overflow-hidden">
      <div className="absolute top-16 left-16 w-80 h-80 bg-orange-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-16 right-16 w-96 h-96 bg-orange-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md mx-4">
        <div className="bg-white rounded-3xl shadow-2xl shadow-orange-100/80 border border-orange-100 p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-20 h-20 mb-3 flex items-center justify-center">
              <PulseLogo className="w-16 h-16" />
            </div>
            <p className="text-3xl font-black text-gray-800 tracking-[0.12em]">VITALS</p>
            <p className="text-xs text-gray-400 mt-1">Hospital Administrative Analytics</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-widest">Admin Email</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErr("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && sendVerificationLink()}
                  placeholder="admin@hospital.com"
                  className="w-full border border-gray-200 rounded-xl pl-9 pr-4 py-3 text-sm text-gray-800 bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
                />
              </div>
            </div>

            {info && <p className="text-xs text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-xl">{info}</p>}

            {err && <p className="text-xs text-red-500 bg-red-50 border border-red-100 px-3 py-2 rounded-xl">{err}</p>}

            <button
              onClick={sendVerificationLink}
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-orange-200"
            >
              {loading ? <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <Mail size={15} />}
              {loading ? "Sending Link..." : "Send Verification Link"}
            </button>

          </div>

          <p className="text-center text-xs text-gray-400 mt-5">
            Password login removed. Open the email link on this device to sign in.
          </p>
        </div>
      </div>
    </div>
  );
}
