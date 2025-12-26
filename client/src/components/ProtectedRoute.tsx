import { useEffect } from "react";
import { useLocation } from "wouter";
import { getAdminAuth } from "@/lib/auth-storage";
import Admin from "@/pages/Admin";

export function ProtectedRoute() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = getAdminAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/login");
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated) {
    return null;
  }

  return <Admin />;
}
