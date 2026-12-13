import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/fonts.css';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/overlays.css';
import '@/styles/layout.css';
import '@/styles/pages.css';
import '@/styles/garden.css';
import '@/styles/cards.css';
import '@/styles/profile.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
