import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { seedDatabase } from './seed.ts';

// Demo seeding is OFF unless explicitly enabled (VITE_ENABLE_DEMO_SEED=true).
// The Firebase project is shared with live data, so it must never seed by default.
if (import.meta.env.DEV && import.meta.env.VITE_ENABLE_DEMO_SEED === 'true') {
  seedDatabase().catch((error) => {
    console.warn('Skipping database seed:', error);
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
