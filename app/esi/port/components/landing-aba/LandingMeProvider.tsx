"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";

type LandingMeState = { me: null; ready: boolean };

const LandingMeContext = createContext<LandingMeState>({ me: null, ready: true });

/** Preview stays signed out. The live site session check is not available here. */
export function LandingMeProvider({ children }: { children: ReactNode }) {
  const value = useMemo(() => ({ me: null, ready: true }), []);
  return <LandingMeContext.Provider value={value}>{children}</LandingMeContext.Provider>;
}

export function useLandingMe() {
  return useContext(LandingMeContext);
}
