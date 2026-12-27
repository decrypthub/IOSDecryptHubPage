import './style.css';
import { renderChrome, initCopyButtons } from './layout.js';
import { initJailbreakDownloads } from './downloads.js';

function boot() {
  renderChrome('home');
  initCopyButtons();
  initJailbreakDownloads();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
