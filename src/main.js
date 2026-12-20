import './style.css';
import { $, renderChrome, initCopyButtons } from './layout.js';
import { tpl } from './i18n.js';
import { DYLIB_DOWNLOAD } from './data.js';
import { initJailbreakDownloads } from './downloads.js';

function initDownload() {
  const card = $('.hero-command--download');
  if (!card) return;
  const link = $('.install-copy--download', card);
  const titleEl = $('.ts-title', card);
  if (!link || !titleEl) return;
  const renderTitle = () => { titleEl.textContent = tpl('hero.dl.title', { ver: DYLIB_DOWNLOAD.version }); };
  link.href = DYLIB_DOWNLOAD.url;
  link.setAttribute('download', DYLIB_DOWNLOAD.filename);
  link.title = `SHA-256: ${DYLIB_DOWNLOAD.sha256}`;
  renderTitle();
  document.addEventListener('idh:langchange', renderTitle);
}

function boot() {
  renderChrome('home');
  initCopyButtons();
  initDownload();
  initJailbreakDownloads();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
