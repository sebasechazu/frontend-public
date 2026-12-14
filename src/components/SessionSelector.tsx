"use client";

import React, { useMemo } from "react";
import { conf } from "@config/env";

export const SessionSelector: React.FC = () => {
  const { privateBase, callbackUrl } = useMemo(() => {
    const resolvedPrivateBase = (conf.frontendPrivateUrl || "http://localhost:4200").replace(/\/+$/, "");
    const resolvedPublicBase =
      typeof window !== "undefined"
        ? window.location.origin
        : (process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3002").replace(/\/+$/, "");

    return {
      privateBase: resolvedPrivateBase,
      callbackUrl: encodeURIComponent(`${resolvedPublicBase}/ser-profesor`),
    };
  }, []);

  return (
    <div className="max-w-md mx-auto rounded-lg bg-white p-6 shadow-2xl shadow-brand-primary-dark/40 text-center">
      <h2 className="mb-2 text-2xl font-bold text-brand-primary">Postulate como docente</h2>
      <p className="mb-6 text-sm text-brand-tertiary">Para continuar, ingresá a tu cuenta o creá una nueva.</p>
      <div className="flex flex-col gap-3">
        <a
          href={`${privateBase}/login?callbackUrl=${callbackUrl}`}
          className="rounded-full bg-brand-secondary text-brand-tertiary px-6 py-3 font-semibold hover:opacity-90 inline-block">
          Ya tengo cuenta en Cursala
        </a>
        <a
          href={`${privateBase}/registro?callbackUrl=${callbackUrl}`}
          className="rounded-full border border-brand-primary text-brand-primary px-6 py-3 font-semibold hover:bg-brand-primary/5 inline-block">
          Soy nuevo en Cursala
        </a>
      </div>
    </div>
  );
};