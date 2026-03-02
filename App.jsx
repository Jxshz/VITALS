import { useCallback, useEffect, useState } from "react";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";
import { FALLBACK_DASHBOARD_DATA } from "./constants/dashboard";
import {
  assertAdminAccess,
  completeEmailLinkSignInIfPresent,
  sendAdminEmailLink,
  signOutAdmin,
  subscribeToAuthState,
} from "./lib/firebaseAuth";
import { loadDashboardDataFromFirestore } from "./lib/firebaseData";
import DashboardPage from "./pages/DashboardPage";
import OperationsPage from "./pages/OperationsPage";
import PatientFlowPage from "./pages/PatientFlowPage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";
import StaffWorkloadPage from "./pages/StaffWorkloadPage";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [authError, setAuthError] = useState("");
  const [collapsed, setCollapsed] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");
  const [dashboardData, setDashboardData] = useState(FALLBACK_DASHBOARD_DATA);
  const [loadingData, setLoadingData] = useState(false);
  const [loadingError, setLoadingError] = useState("");

  useEffect(() => {
    let active = true;

    completeEmailLinkSignInIfPresent().catch((error) => {
      if (active) {
        setAuthError(error?.message || "Unable to complete email verification.");
      }
    });

    const unsubscribe = subscribeToAuthState(async (user) => {
      if (!active) {
        return;
      }

      if (!user) {
        setLoggedIn(false);
        setAdminUser(null);
        return;
      }

      try {
        const profile = await assertAdminAccess(user);
        if (!active) {
          return;
        }

        setAdminUser({
          id: user.uid,
          email: user.email,
          displayName: profile.displayName,
          role: profile.role,
        });
        setAuthError("");
        setLoggedIn(true);
      } catch (error) {
        if (!active) {
          return;
        }

        setAuthError(error?.message || "Access denied for this account.");
        setLoggedIn(false);
        setAdminUser(null);
        await signOutAdmin();
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const loadDashboardData = useCallback(async () => {
    setLoadingData(true);

    try {
      const payload = await loadDashboardDataFromFirestore();
      setDashboardData(payload);
      setLoadingError("");
    } catch (error) {
      setLoadingError(error?.message || "Unable to load live data from Firestore. Showing fallback data.");
      console.error("Failed to fetch vitals dashboard data from Firestore", error);
    } finally {
      setLoadingData(false);
    }
  }, []);

  const handleSendVerification = useCallback(async ({ email }) => {
    const result = await sendAdminEmailLink(email);
    setAuthError("");
    return result;
  }, []);

  useEffect(() => {
    if (!loggedIn) {
      return undefined;
    }

    loadDashboardData();
    const intervalId = setInterval(loadDashboardData, 60_000);
    return () => clearInterval(intervalId);
  }, [loggedIn, loadDashboardData]);

  const pageContent = {
    dashboard: <DashboardPage data={dashboardData} loading={loadingData} error={loadingError} onReload={loadDashboardData} />,
    staff: <StaffWorkloadPage data={dashboardData} />,
    patients: <PatientFlowPage data={dashboardData} />,
    ops: <OperationsPage data={dashboardData} />,
    reports: <ReportsPage data={dashboardData} />,
    settings: <SettingsPage />,
  }[activePage];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden text-gray-800">
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((prev) => !prev)}
        activePage={activePage}
        onNav={setActivePage}
      />

      <div className="flex flex-col flex-1 overflow-hidden">
        <Header
          loading={loadingData}
          onReload={() => {
            if (loggedIn) {
              loadDashboardData();
            }
          }}
          activePage={activePage}
          adminDisplayName={adminUser?.displayName || "Guest User"}
          loggedIn={loggedIn}
          authError={authError}
          onSendVerification={handleSendVerification}
          onLogout={async () => {
            await signOutAdmin();
            setLoggedIn(false);
            setAdminUser(null);
            setAuthError("");
          }}
        />
        {pageContent}
        <Footer />
      </div>
    </div>
  );
}
