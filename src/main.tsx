import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import App from './App';
import { MotionPreference, useSystemMotionPreference } from './hooks/useReducedMotion';

function Catalog() {
  const reducedMotion = useSystemMotionPreference();
  return (
    <MotionPreference.Provider value={reducedMotion}>
      <App />
    </MotionPreference.Provider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Catalog />
  </StrictMode>
);
