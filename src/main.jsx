import { createRoot } from 'react-dom/client';
import './styles/fonts.css';
import './styles.css';
import App from './App.jsx';

function waitForFonts(timeoutMs = 1000) {
  if (typeof document === 'undefined' || !document.fonts?.ready) {
    return Promise.resolve();
  }
  return Promise.race([
    document.fonts.ready,
    new Promise((resolve) => window.setTimeout(resolve, timeoutMs)),
  ]);
}

waitForFonts(1000).then(() => {
  createRoot(document.getElementById('root')).render(<App />);
});
