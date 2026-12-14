"use client";

import React from "react";
import { TeacherApplicationForm } from "@/components/TeacherApplicationForm";
import { SessionSelector } from "@/components/SessionSelector";
import { conf } from "@/config/env"; // o "@/lib/config/env" según corresponda

export const TeacherEntry: React.FC<{ isAuthenticated: boolean }> = ({ isAuthenticated }) => {
  const handleLogout = () => {
    // 1. Limpiamos el frontend público
    localStorage.clear();
    sessionStorage.clear();
    document.cookie = "token=; Max-Age=0; path=/;";

    // 2. Redirigimos al login del panel privado usando la URL configurada y el origen actual como callback
    const privateBase = (conf.frontendPrivateUrl || "http://localhost:4200").replace(/\/+$/, "");
    const publicBase =
      typeof window !== "undefined"
        ? window.location.origin
        : (process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3002").replace(/\/+$/, "");
    const callbackUrl = encodeURIComponent(`${publicBase}/ser-profesor`);

    window.location.href = `${privateBase}/login?forceLogout=true&callbackUrl=${callbackUrl}`;
  };

  if (!isAuthenticated) {
    return <SessionSelector />;
  }

  return (
    <div>
      <div className="max-w-xl mx-auto mb-3 flex justify-end">
        <button
          type="button"
          onClick={handleLogout}
          className="text-sm font-medium text-red-600 underline hover:text-red-800 cursor-pointer"
        >
          Cerrar sesión / Cambiar de cuenta
        </button>
      </div>
      <TeacherApplicationForm />
    </div>
  );
};