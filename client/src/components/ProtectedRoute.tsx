import { useEffect } from "react";
import { useLocation } from "wouter";
import { getAdminAuth } from "@/lib/auth-storage";
import Admin from "@/pages/Admin";
import Report from "@/pages/Report";

export function ProtectedRoute() {
  const [location, setLocation] = useLocation();
  const { isAuthenticated } = getAdminAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/login");
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated) {
    return null;
  }

  if (location === "/hisobot") {
    return <Report />;
  }

  return <Admin />;
}
