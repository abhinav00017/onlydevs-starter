"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

type IntroState = { done: boolean; finish: () => void };

/** Outside a provider the intro counts as done, so a page without an intro plays its hero at once. */
const IntroContext = createContext<IntroState>({ done: true, finish: () => {} });

/**
 * Whether the opening intro has finished, so the first screen can start its own entrance after it.
 * Only for a site that has an intro (most do not). Put it round a page that renders <Intro />.
 * Without <Intro /> inside it, `done` never turns true.
 */
export function IntroProvider({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(false);
  const finish = useCallback(() => setDone(true), []);
  const value = useMemo(() => ({ done, finish }), [done, finish]);
  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
}

/** `done` is true once the intro has gone. Pass it as `play` to the hero's reveals. */
export const useIntro = () => useContext(IntroContext);
