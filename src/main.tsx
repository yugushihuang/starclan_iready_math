import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Ensure Safari / Home Screen PWA immediately refreshes when a newer build is available
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloaded) return;
    reloaded = true;
    window.location.reload();
  });
  navigator.serviceWorker
    .getRegistrations()
    .then((regs) => {
      regs.forEach((reg) => {
        reg.update().catch(() => {});
      });
    })
    .catch(() => {});
}

createRoot(document.getElementById('root')!).render(<App />);
