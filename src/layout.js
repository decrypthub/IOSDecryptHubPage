// Shared Paper chrome (nav + footer + theme + copy) aligned with decrypthub.com.
import { t, getLang, setLang, initI18n } from './i18n.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
};

const THEME_KEY = 'idh-theme';
const MAIN_SITE_URL = 'https://decrypthub.com/';
const OPEN_PLATFORM_URL = 'https://decrypthub.com/developer/skill';
const JAILBREAK_REPO = 'https://github.com/decrypthub/IOSDecryptHub';
const CLI_REPO = 'https://github.com/decrypthub/IOSDecryptHub/tree/main/cli';
const ADH_REPO = 'https://github.com/decrypthub/AndroidDecryptHub';
const WDH_REPO = 'https://github.com/decrypthub/WebDecryptHub';

const NAV_LINKS = [
  { href: '/', label: 'nav.home', key: 'home' },
  { href: '/docs.html', label: 'nav.docs', key: 'docs' },
  { href: '/news.html', label: 'nav.news', key: 'news' },
];

export const BRAND_SVG = `<svg viewBox="0 0 281 251" width="24" height="22" fill="currentColor" aria-hidden="true">
  <g fill-rule="evenodd">
    <path d="M8,36L4,46L19,45L33,48L41,48L50,50L50,52L53,51L55,53L54,56L58,57L57,65L59,66L58,72L54,78L56,77L60,78L56,90L54,93L49,97L53,97L57,95L60,92L60,95L58,98L55,107L55,112L54,114L56,110L60,109L58,115L58,129L61,138L62,127L64,121L66,119L68,121L68,132L70,141L77,158L82,165L80,156L81,137L84,147L90,158L92,160L100,177L101,181L101,188L103,182L103,169L101,163L102,159L106,164L110,172L109,166L111,165L124,178L127,184L127,189L110,205L106,207L96,206L90,207L86,211L86,215L89,212L95,213L125,212L128,211L154,211L165,212L169,214L168,210L165,207L146,204L156,196L163,189L164,194L167,186L169,188L171,180L175,180L184,183L191,187L205,202L223,227L232,236L238,240L247,244L257,246L266,246L268,245L268,242L264,237L267,236L276,237L276,233L263,220L236,189L239,189L247,193L249,193L256,197L265,200L273,201L258,185L228,157L231,156L234,158L239,159L239,156L237,151L224,134L207,115L196,95L188,84L176,73L160,64L158,62L155,61L150,56L145,46L147,46L139,37L142,36L146,38L129,21L127,20L130,19L128,17L122,14L120,12L106,6L95,4L79,5L69,8L61,15L50,17L44,17L27,22L16,28Z"/>
    <path d="M151,180L153,184L153,189L138,204L135,206L123,207L118,205L125,198L131,194L140,186L143,179L147,176Z"/>
    <path d="M97,114L104,135L98,129L96,125L95,116Z"/>
    <path d="M125,68L140,68L147,71L130,72L126,73L122,75L119,78L115,86L115,99L117,108L122,118L128,127L133,133L148,147L146,148L135,140L123,128L114,114L114,113L111,108L108,98L108,88L110,81L113,76L117,72Z"/>
    <path d="M88,53L100,60L104,66L103,70L99,64L101,77L99,80L97,76L97,72L95,68L95,79L90,94L89,101L87,98L87,83L82,93L81,98L82,113L81,116L76,107L75,102L76,86L70,96L69,92L71,88L71,84L68,85L68,83L73,79L74,73L76,69L78,72L78,78L80,71L79,67L80,64L84,70L84,77L84,64L83,59L86,62L89,68L89,71L89,67L87,62L92,62L87,55Z"/>
    <path d="M28,38L34,38L42,36L59,36L66,37L69,41Z"/>
    <path d="M10,40L16,33L24,27L40,22L47,23L43,26L47,26L50,28L49,30L57,30L65,32L71,35L73,37L70,38L65,36L57,35L43,35L21,38L13,41Z"/>
    <path d="M89,20L92,23L92,28L89,31L84,32L80,29L79,27L87,28L89,25L85,24L85,22L87,20Z"/>
  </g>
</svg>`;

const ICON_EXT = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>`;
const ICON_SUN = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`;
const ICON_MOON = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
const ICON_TELEGRAM = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 4 2.5 12.1l6.2 2.1L17 8.2l-6.8 7.6 8.6 2.7L21 4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const ICON_X = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.4 3h3.3L13.9 11 22 21h-6.1l-4.8-6.3L5.5 21H2.2l7.2-8.2L2 3h6.2l4.3 5.7L17.4 3Zm-1.1 16.2h1.8L7.8 4.7H5.8l10.5 14.5Z"/></svg>`;

function resolvedTheme() {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function applyTheme(mode, persist = true) {
  const isDark = mode === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', isDark ? '#111315' : '#ffffff');
  if (persist) {
    try { localStorage.setItem(THEME_KEY, mode); } catch { /* ignore */ }
  }
  const btn = $('#theme-btn');
  if (btn) {
    btn.innerHTML = isDark ? ICON_SUN : ICON_MOON;
    btn.setAttribute('aria-label', isDark ? t('theme.toLight') : t('theme.toDark'));
    btn.title = isDark ? t('theme.toLight') : t('theme.toDark');
  }
}

export async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const input = el('textarea');
  input.value = text;
  input.setAttribute('readonly', '');
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.appendChild(input);
  input.select();
  const copied = document.execCommand('copy');
  input.remove();
  if (!copied) throw new Error('copy failed');
}

/**
 * Render shared Paper header & footer into #nav / #foot.
 * @param {'home'|'docs'|'news'} active
 */
export function renderChrome(active) {
  const nav = $('#nav');
  if (nav) {
    const renderNav = () => {
      const dark = resolvedTheme() === 'dark';
      nav.innerHTML = `
        <div class="site-header-bar">
          <div class="nav__brand-group">
            <a class="nav__brand" href="/" aria-label="IOSDecryptHub">
              <span class="nav__mark" aria-hidden="true">${BRAND_SVG}</span>
              <span class="nav__word">IOSDecrypt<b>Hub</b></span>
            </a>
          </div>

          <nav class="nav__links" aria-label="navigation">
            ${NAV_LINKS.map((l) => `
              <a class="site-nav-link" href="${l.href}"${l.key === active ? ' aria-current="page"' : ''}>
                <span>${t(l.label)}</span>
                <span class="nav-underline" aria-hidden="true"></span>
              </a>`).join('')}
            <a class="site-nav-link site-nav-link--ext" href="${MAIN_SITE_URL}" target="_blank" rel="noopener noreferrer">
              <span>${t('nav.community')}</span>${ICON_EXT}
            </a>
          </nav>

          <div class="nav__actions">
            <button type="button" class="nav__icon-btn" id="theme-btn" aria-label="${dark ? t('theme.toLight') : t('theme.toDark')}" title="${dark ? t('theme.toLight') : t('theme.toDark')}">
              ${dark ? ICON_SUN : ICON_MOON}
            </button>
            <button type="button" class="nav__lang" id="lang-btn" aria-label="${t('lang.label')}">${t('lang.switch')}</button>
            <button class="nav__burger" id="burger" aria-label="menu" aria-expanded="false" type="button">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>`;

      $('#theme-btn')?.addEventListener('click', () => {
        applyTheme(resolvedTheme() === 'dark' ? 'light' : 'dark');
      });
      $('#lang-btn')?.addEventListener('click', () => {
        setLang(getLang() === 'zh' ? 'en' : 'zh');
      });
      $('#burger')?.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        $('#burger')?.setAttribute('aria-expanded', String(open));
      });
      $$('.nav__links a', nav).forEach((a) => a.addEventListener('click', () => {
        nav.classList.remove('open');
        $('#burger')?.setAttribute('aria-expanded', 'false');
      }));
    };

    renderNav();
    const syncTitle = () => {
      if (active === 'home') document.title = t('title.home');
      else if (active === 'docs') document.title = t('title.docs');
      else if (active === 'news' && !location.hash.replace(/^#\//, '')) document.title = t('title.news');
    };
    syncTitle();
    document.addEventListener('idh:langchange', () => {
      renderNav();
      syncTitle();
    });
  }

  const foot = $('#foot');
  if (foot) {
    const renderFoot = () => {
      foot.innerHTML = `
        <div class="wrap foot__grid">
          <div class="foot__left">
            <div class="foot__brand">
              <div class="foot__brand-row">
                <span class="nav__mark" aria-hidden="true">${BRAND_SVG}</span>
                <span class="nav__word">IOSDecrypt<b>Hub</b></span>
              </div>
              <p>${t('foot.desc')}</p>
            </div>
            <div class="foot__links">
              <a href="${MAIN_SITE_URL}" target="_blank" rel="noopener noreferrer">${t('nav.community')} ↗</a>
              <a href="${OPEN_PLATFORM_URL}" target="_blank" rel="noopener noreferrer">${t('foot.openPlatform')} ↗</a>
              <a href="/docs.html">${t('nav.docs')}</a>
              <a href="/news.html">${t('nav.news')}</a>
              <a href="${JAILBREAK_REPO}" target="_blank" rel="noopener noreferrer">${t('repo.jailbreak')}</a>
              <a href="${CLI_REPO}" target="_blank" rel="noopener noreferrer">idh CLI</a>
              <a href="${ADH_REPO}" target="_blank" rel="noopener noreferrer">AndroidDecryptHub</a>
              <a href="${WDH_REPO}" target="_blank" rel="noopener noreferrer">WebDecryptHub</a>
            </div>
          </div>
          <div class="foot__social">
            <button type="button" class="foot__channel foot__channel--oa" data-copy="DecryptHub" title="${t('foot.wechat')}">
              <span class="foot__follow-qr">
                <img
                  src="/wechat-qr.png"
                  alt="${t('foot.wechat')}"
                  width="360"
                  height="360"
                  decoding="async"
                  loading="lazy"
                />
                <span class="foot__follow-mark" aria-hidden="true">${BRAND_SVG}</span>
              </span>
              <span class="foot__channel-meta">
                <span class="foot__channel-net">${t('foot.wechat.net')}</span>
                <span class="foot__channel-name">DecryptHub</span>
              </span>
            </button>
            <a class="foot__channel" href="https://t.me/decrypthubteam" target="_blank" rel="noopener noreferrer">
              <span class="foot__channel-ico">${ICON_TELEGRAM}</span>
              <span class="foot__channel-meta">
                <span class="foot__channel-net">Telegram</span>
                <span class="foot__channel-name">@decrypthubteam</span>
              </span>
            </a>
            <a class="foot__channel" href="https://x.com/decrypthub_" target="_blank" rel="noopener noreferrer">
              <span class="foot__channel-ico">${ICON_X}</span>
              <span class="foot__channel-meta">
                <span class="foot__channel-net">X</span>
                <span class="foot__channel-name">@decrypthub_</span>
              </span>
            </a>
          </div>
        </div>
        <div class="wrap foot__base">
          <span>${t('foot.copy')}</span>
          <span>${t('foot.built')}</span>
        </div>`;
    };

    const bindFollowCopy = () => {
      $$('.foot__channel[data-copy]', foot).forEach((button) => {
        button.addEventListener('click', async () => {
          const name = button.dataset.copy;
          const net = $('.foot__channel-net', button);
          const original = net?.textContent;
          try {
            await copyToClipboard(name);
            button.classList.add('copied');
            if (net) net.textContent = t('foot.copied');
          } catch { /* keep original label */ }
          setTimeout(() => {
            button.classList.remove('copied');
            if (net && original) net.textContent = original;
          }, 1400);
        });
      });
    };

    renderFoot();
    bindFollowCopy();
    document.addEventListener('idh:langchange', () => {
      renderFoot();
      bindFollowCopy();
    });
  }

  initI18n();
}

export function initCopyButtons() {
  $$('.install-copy[data-copy]').forEach((button) => {
    if (button.dataset.boundCopy) return;
    button.dataset.boundCopy = '1';
    button.addEventListener('click', async () => {
      const originalLabel = button.getAttribute('aria-label');
      const status = $('.sr-only', button);
      try {
        await copyToClipboard(button.dataset.copy);
        button.classList.add('copied');
        button.setAttribute('aria-label', t('foot.copied'));
        if (status) status.textContent = t('foot.copied');
      } catch {
        button.classList.add('copy-failed');
      }
      setTimeout(() => {
        button.classList.remove('copied', 'copy-failed');
        if (originalLabel) button.setAttribute('aria-label', originalLabel);
        if (status) status.textContent = '';
      }, 1400);
    });
  });
}
