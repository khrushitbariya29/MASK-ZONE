import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import App from './App';
import './styles.css';

// Remove initial-load transition blocker once hydrated
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    document.documentElement.classList.remove('theme-preload');
  });
});

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </React.StrictMode>
);
