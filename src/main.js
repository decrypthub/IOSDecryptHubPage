import './style.css';
import { $, $$, el, renderChrome, initCopyButtons } from './layout.js';
import { tpl, getLang } from './i18n.js';
import { initAgentTerminal } from './agent-terminal.js';
import { DYLIB_DOWNLOAD, CAPABILITIES } from './data.js';
import { initJailbreakDownloads } from './downloads.js';

function initDownload() {
  const card = $('.hero-command--download');
  if (!card) return;
  const link = $('.install-copy--download', card);
  const fileEl = $('.cmd-inline code', card);
  const titleEl = $('.areaCell__title', card);
  if (!link || !fileEl || !titleEl) return;
  const renderTitle = () => { titleEl.textContent = tpl('hero.dl.title', { ver: DYLIB_DOWNLOAD.version }); };
  link.href = DYLIB_DOWNLOAD.url;
  link.setAttribute('download', DYLIB_DOWNLOAD.filename);
  link.setAttribute('aria-label', tpl('hero.dl.title', { ver: DYLIB_DOWNLOAD.version }));
  link.title = `SHA-256: ${DYLIB_DOWNLOAD.sha256}`;
  fileEl.textContent = DYLIB_DOWNLOAD.filename;
  renderTitle();
  document.addEventListener('idh:langchange', renderTitle);
}

function initHomeCaps() {
  const root = $('#caps-grid');
  if (!root) return;
  const build = () => {
    const en = getLang() === 'en';
    root.innerHTML = '';
    CAPABILITIES.forEach((c, i) => {
      const d = en ? c.en : c;
      const card = el('article', 'cap-card');
      card.innerHTML = `
        <div class="cap-card__meta">
          <span>${String(i + 1).padStart(2, '0')}</span>
          <svg class="cap-card__ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">${c.icon}</svg>
        </div>
        <h3>${d.title}</h3>
        <p>${d.desc}</p>
        <div class="cap-card__tags">${d.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>`;
      root.appendChild(card);
    });
  };
  build();
  document.addEventListener('idh:langchange', build);
}

function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach((n) => io.observe(n));
}

function boot() {
  renderChrome('home');
  initCopyButtons();
  initDownload();
  initJailbreakDownloads();
  initAgentTerminal();
  initHomeCaps();
  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
