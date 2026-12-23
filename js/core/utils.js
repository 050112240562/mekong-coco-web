/**
 * Mekong Coco Chips — Tiện ích giao diện dùng chung
 */

window.MekongUI = (function () {
  let activeLang = 'vi';

  function setActiveLang(lang) {
    activeLang = lang === 'en' ? 'en' : 'vi';
  }

  function getActiveLang() {
    return activeLang;
  }

  function formatVND(amount, lang) {
    const useLang = lang || activeLang || 'vi';
    const rounded = Math.round(amount || 0);
    if (useLang === 'en') {
      return new Intl.NumberFormat('en-US').format(rounded) + ' VND';
    }
    return new Intl.NumberFormat('vi-VN').format(rounded) + '₫';
  }

  function formatNum(value, lang, options) {
    const useLang = lang || activeLang || 'vi';
    return new Intl.NumberFormat(useLang === 'en' ? 'en-US' : 'vi-VN', options).format(Number(value) || 0);
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  const TOAST_STYLES = {
    success: { cls: 'bg-forest text-white border-leaf-soft', icon: 'check-circle-2' },
    warning: { cls: 'bg-amber-700 text-white border-amber-500', icon: 'info' },
    error: { cls: 'bg-red-700 text-white border-red-500', icon: 'alert-circle' },
    info: { cls: 'bg-[#1F2937] text-white border-slate-600', icon: 'info' }
  };

  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const style = TOAST_STYLES[type] || TOAST_STYLES.success;

    const el = document.createElement('div');
    el.className = `toast-item pointer-events-auto flex items-start gap-3 px-4 py-3.5 rounded-xl shadow-xl border text-sm font-medium ${style.cls}`;
    el.innerHTML = `
      <i data-lucide="${style.icon}" class="w-4 h-4 mt-0.5 shrink-0 text-amber-300"></i>
      <span class="leading-snug">${escapeHTML(message)}</span>
    `;
    container.appendChild(el);
    refreshIcons();

    setTimeout(() => {
      el.style.transition = 'all 0.25s ease';
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 260);
    }, 3600);
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[data-loaded-src="${src}"]`)) return resolve();

      const el = document.createElement('script');
      el.dataset.loadedSrc = src;
      const inline = document.querySelector(`script[type="text/x-deferred"][data-src="${src}"]`);
      if (inline) {
        el.textContent = inline.textContent;
        document.body.appendChild(el);
        resolve();
        return;
      }
      el.src = src;
      el.onload = () => resolve();
      el.onerror = () => {
        el.remove();
        reject(new Error(`Không tải được ${src}`));
      };
      document.body.appendChild(el);
    });
  }

  function sectionHeading({ eyebrow, title, desc = '', center = false, h1 = false }) {
    const tag = h1 ? 'h1' : 'h2';
    const size = h1 ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl';
    return `
      <div class="${center ? 'text-center mx-auto' : ''} max-w-3xl">
        <span class="text-xs font-bold uppercase tracking-widest text-terracotta">${escapeHTML(eyebrow)}</span>
        <${tag} class="font-display ${size} font-bold text-forest mt-1.5">${title}</${tag}>
        ${desc ? `<p class="text-sm sm:text-base text-[#526158] mt-2 leading-relaxed">${desc}</p>` : ''}
      </div>
    `;
  }

  function specRows(rows) {
    return rows
      .filter(([, value]) => value)
      .map(([label, value, accent]) => `
        <div class="px-3.5 py-2.5 flex justify-between gap-4">
          <span class="text-[#526158]">${escapeHTML(label)}</span>
          <strong class="${accent ? 'text-terracotta-dark' : 'text-forest'} text-right">${escapeHTML(value)}</strong>
        </div>
      `).join('');
  }

  function langToggle(activeLang, onClickExpr) {
    const isEn = activeLang === 'en';
    return `
      <div class="inline-flex items-center rounded-lg border border-white/20 bg-white/10 p-0.5 text-[11px] font-bold shrink-0" role="group" aria-label="Language switch">
        <button type="button" onclick="${onClickExpr.replace('{lang}', 'vi')}"
          class="px-2 py-0.5 rounded-md transition ${!isEn ? 'bg-amber-400 text-forest-dark shadow-xs' : 'text-white/80 hover:text-white'}">VI</button>
        <button type="button" onclick="${onClickExpr.replace('{lang}', 'en')}"
          class="px-2 py-0.5 rounded-md transition ${isEn ? 'bg-amber-400 text-forest-dark shadow-xs' : 'text-white/80 hover:text-white'}">EN</button>
      </div>
    `;
  }

  function printWithMode(modeClass) {
    document.body.classList.remove('printing-label', 'printing-coa', 'printing-quote');
    document.body.classList.add(modeClass);
    const cleanup = () => {
      document.body.classList.remove(modeClass);
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    setTimeout(cleanup, 1200);
  }

  function L(lang, vi, en) {
    return lang === 'en' && en !== undefined ? en : vi;
  }

  function pick(obj, field, lang) {
    if (!obj) return '';
    if (lang === 'en' && obj[field + 'En'] !== undefined) return obj[field + 'En'];
    return obj[field];
  }

  const inputClass = 'w-full px-3.5 py-2.5 rounded-xl border border-[#D8D1C4] bg-cream text-sm focus:outline-none focus:border-forest';

  return { setActiveLang, getActiveLang, formatVND, formatNum, escapeHTML, refreshIcons, showToast, loadScript, sectionHeading, specRows, langToggle, printWithMode, L, pick, inputClass };
})();

window.MekongViews = window.MekongViews || {};
