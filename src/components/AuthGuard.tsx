"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/auth";
import { LoginScreen } from "./LoginScreen";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((state) => state.user);
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by waiting for mount
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-neon-blue border-t-transparent rounded-full animate-spin"></div>
    </div>;
  }

  if (!user) {
    return <LoginScreen />;
  }

  return <>{children}</>;
}
