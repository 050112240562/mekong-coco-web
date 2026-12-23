/**
 * View: Trang chủ — Mekong Coco Chips
 */
(function () {
  const DATA = window.MEKONG_DATA;
  const { escapeHTML: e, sectionHeading, pick } = window.MekongUI;
  const t = (lang, key) => window.MekongI18n.t(lang, key);

  function hero(lang) {
    return `
      <section class="bg-botanical text-white relative overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div class="lg:col-span-6 space-y-6">
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-amber-200">
                <i data-lucide="factory" class="w-3.5 h-3.5 text-amber-400"></i>
                <span>${t(lang, 'hero_badge')}</span>
              </div>

              <h1 class="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.16] tracking-tight">
                ${t(lang, 'hero_title')}
              </h1>

              <p class="text-base sm:text-lg text-emerald-100/90 leading-relaxed max-w-xl">
                ${t(lang, 'hero_desc')}
              </p>

              <div class="flex flex-wrap items-center gap-3 pt-2">
                <button type="button" onclick="MekongApp.navigate('products')"
                  class="px-5 py-3.5 rounded-xl bg-terracotta hover:bg-terracotta-dark text-white font-semibold text-sm shadow-lg shadow-black/15 transition inline-flex items-center gap-2">
                  <span>${t(lang, 'hero_cta_products')}</span>
                  <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </button>
                <button type="button" onclick="MekongApp.navigate('contact')"
                  class="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm transition inline-flex items-center gap-2">
                  <i data-lucide="file-text" class="w-4 h-4 text-amber-300"></i>
                  <span>${t(lang, 'hero_cta_contact')}</span>
                </button>
                <a href="${DATA.factory3dUrl}" target="_blank" rel="noopener"
                  class="px-4 py-3.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-100 border border-emerald-300/30 font-semibold text-sm transition inline-flex items-center gap-2">
                  <i data-lucide="box" class="w-4 h-4 text-amber-300"></i>
                  <span>${t(lang, 'hero_cta_3d')}</span>
                </a>
              </div>

              <div class="grid grid-cols-3 gap-4 pt-6 border-t border-white/15">
                ${[
                  [t(lang, 'hero_stat1_big'), t(lang, 'hero_stat1_small')],
                  [t(lang, 'hero_stat2_big'), t(lang, 'hero_stat2_small')],
                  [t(lang, 'hero_stat3_big'), t(lang, 'hero_stat3_small')]
                ].map(([big, small]) => `
                  <div>
                    <div class="font-display text-xl sm:text-2xl font-bold text-amber-300">${big}</div>
                    <div class="text-xs text-emerald-100/80 mt-0.5">${small}</div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="lg:col-span-6">
              <div class="relative rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-forest-dark/60">
                <img src="${DATA.assets.hero}" alt="Mekong Coco Chips — Coco Chips Sạch EC" class="w-full h-auto object-cover" />
                <div class="absolute bottom-4 left-4 right-4 sm:right-auto bg-cream/95 backdrop-blur-md text-forest px-4 py-3 rounded-2xl shadow-lg border border-[#E5E0D5] flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-leaf-pale text-forest flex items-center justify-center shrink-0">
                    <i data-lucide="shield-check" class="w-5 h-5"></i>
                  </div>
                  <div>
                    <div class="text-xs font-bold text-forest">${t(lang, 'hero_coa_title')}</div>
                    <div class="text-[11px] text-[#526158]">${t(lang, 'hero_coa_sub')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function coreValues(lang) {
    return `
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="mb-10">
          ${sectionHeading({ eyebrow: t(lang, 'values_eyebrow'), title: t(lang, 'values_title') })}
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          ${DATA.coreValues.map((v, i) => `
            <div class="eco-card bg-white rounded-2xl p-6 border border-[#E5E0D5]">
              <div class="w-12 h-12 rounded-2xl ${i % 2 === 0 ? 'bg-leaf-pale text-forest' : 'bg-terracotta-soft text-terracotta-dark'} flex items-center justify-center mb-5">
                <i data-lucide="${v.icon}" class="w-6 h-6"></i>
              </div>
              <h3 class="font-bold text-base text-forest mb-2">${e(pick(v, 'title', lang))}</h3>
              <p class="text-sm text-[#526158] leading-relaxed">${e(pick(v, 'desc', lang))}</p>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  function applicationGroups(lang) {
    return `
      <section class="bg-cream-warm/70 border-y border-[#E5E0D5] py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            ${sectionHeading({ eyebrow: t(lang, 'apps_eyebrow'), title: t(lang, 'apps_title') })}
            <button type="button" onclick="MekongApp.navigate('products')"
              class="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition shrink-0">
              <span>${t(lang, 'apps_more')}</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${DATA.applicationGroups.map((g) => `
              <div onclick="MekongApp.navigate('products', { category: '${g.id}' })"
                class="eco-card cursor-pointer group bg-white rounded-2xl overflow-hidden border border-[#E5E0D5] grid grid-cols-1 sm:grid-cols-12">
                <div class="sm:col-span-5 bg-white flex items-center justify-center p-4 overflow-hidden border-b sm:border-b-0 sm:border-r border-[#F0ECE3]">
                  <img src="${g.image}" alt="${e(pick(g, 'title', lang))}" class="w-full h-44 sm:h-48 object-contain group-hover:scale-105 transition duration-500" />
                </div>
                <div class="sm:col-span-7 p-6 flex flex-col justify-between">
                  <div>
                    <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-leaf-pale text-forest mb-3">
                      <i data-lucide="${g.icon}" class="w-3.5 h-3.5"></i>${e(pick(g, 'badge', lang))}
                    </span>
                    <h3 class="font-display font-bold text-xl text-forest group-hover:text-leaf transition">${e(pick(g, 'title', lang))}</h3>
                    <p class="text-xs font-semibold text-terracotta-dark mt-1">${e(pick(g, 'subtitle', lang))}</p>
                    <p class="text-sm text-[#526158] mt-3 leading-relaxed">${e(pick(g, 'desc', lang))}</p>
                  </div>
                  <div class="mt-4 pt-3 border-t border-[#F0ECE3] inline-flex items-center gap-1.5 text-xs font-bold text-forest group-hover:text-terracotta">
                    <span>${t(lang, 'apps_pick')}</span>
                    <i data-lucide="chevron-right" class="w-4 h-4"></i>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function testimonials(lang) {
    return `
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="mb-12">
          ${sectionHeading({ eyebrow: t(lang, 'testi_eyebrow'), title: t(lang, 'testi_title'), center: true })}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${DATA.testimonials.map((item) => `
            <div class="bg-white rounded-2xl p-6 border border-[#E5E0D5] flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-4">
                  <div class="flex items-center gap-0.5 text-terracotta">
                    ${'<i data-lucide="star" class="w-4 h-4 fill-current"></i>'.repeat(5)}
                  </div>
                  <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-cream-warm text-[#526158]">${e(pick(item, 'segment', lang))}</span>
                </div>
                <p class="text-sm text-[#303E36] leading-relaxed">“${e(pick(item, 'quote', lang))}”</p>
              </div>
              <div class="mt-6 pt-4 border-t border-[#F0ECE3] flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-forest text-amber-300 font-bold text-sm flex items-center justify-center shrink-0">
                  ${e(pick(item, 'author', lang).split(' ').pop().charAt(0))}
                </div>
                <div>
                  <div class="text-sm font-bold text-forest">${e(pick(item, 'author', lang))}</div>
                  <div class="text-xs text-[#526158]">${e(pick(item, 'role', lang))}</div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  function ctaBanner(lang) {
    return `
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div class="bg-botanical rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
          <div class="max-w-2xl">
            <div class="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5">${t(lang, 'cta_eyebrow')}</div>
            <h3 class="font-display text-2xl sm:text-3xl font-bold">${t(lang, 'cta_title')}</h3>
            <p class="text-sm text-emerald-100/85 mt-2 leading-relaxed">
              ${t(lang, 'cta_desc')}
            </p>
          </div>
          <div class="flex flex-wrap gap-3 shrink-0">
            <button type="button" onclick="MekongApp.navigate('products')"
              class="px-5 py-3 rounded-xl bg-terracotta hover:bg-terracotta-dark text-white font-semibold text-sm transition">${t(lang, 'cta_btn1')}</button>
            <button type="button" onclick="MekongApp.navigate('quality')"
              class="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm transition">${t(lang, 'cta_btn2')}</button>
          </div>
        </div>
      </section>
    `;
  }

  window.MekongViews.home = function (ui) {
    const lang = (ui && ui.customerLang) || 'vi';
    return `<div class="view-animate">${hero(lang)}${coreValues(lang)}${applicationGroups(lang)}${testimonials(lang)}${ctaBanner(lang)}</div>`;
  };
})();
