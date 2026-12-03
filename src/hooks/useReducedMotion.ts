import { createContext, useContext, useSyncExternalStore } from 'react';

const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
const getSnapshot = () => preference.matches;
const subscribe = (notify: () => void) => {
  preference.addEventListener('change', notify);
  return () => preference.removeEventListener('change', notify);
};

export const MotionPreference = createContext(false);

export function useSystemMotionPreference() {
  return useSyncExternalStore(subscribe, getSnapshot);
}

export function useReducedMotion() {
  return useContext(MotionPreference);
}
