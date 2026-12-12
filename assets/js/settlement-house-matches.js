/* ED e M HUB · Settlement architecture examples powered by published house projects */
(() => {
  'use strict';
  const SETTLEMENT = document.getElementById('hubVillageContent');
  if (!SETTLEMENT) return;
  const SUPABASE_URL = 'https://vnkxhmvjsgaogxwpwgla.supabase.co';
  const PUBLISHABLE_KEY = 'sb_publishable_pHSDyJPe_fR83Jk6_c82JQ_J2o-rhhZ';
  let generation = 0;
  let cachePromise = null;
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
  function styleKey(value) {
    const k = String(value || '').toLocaleLowerCase('ru').replace(/ё/g, 'е').replace(/[\s_()\-—–]/g, '');
    if (k.includes('барн') || k.includes('barn')) return 'barn';
    if (k.includes('хайтек') || k.includes('hightech') || k.includes('hitech')) return 'hitech';
    if (k.includes('райт') || k.includes('wright') || k.includes('прерий')) return 'wright';
    return k;
  }
  function houseMatches(house, key) {
    return String(house.style || '').split(/[,;|]+/).some(x => styleKey(x) === key);
  }
  function getStyles() {
    const chips = [...SETTLEMENT.querySelectorAll('[data-hub-sp-panel="overview"] .hub-sp-style-chips span')];
    const seen = new Set();
    return chips.map(el => ({ name: el.textContent.trim(), key: styleKey(el.textContent) }))
      .filter(s => s.key && !seen.has(s.key) && seen.add(s.key));
  }
  function client() {
    if (!window.supabase || !window.hubSupabaseClient) return null;
    return window.hubSupabaseClient(SUPABASE_URL, PUBLISHABLE_KEY);
  }
  async function fetchProjects() {
    const sb = client();
    if (!sb) throw new Error('SDK Supabase недоступен');
    const { data: projects, error } = await sb.from('house_projects')
      .select('id,name,style,area').eq('is_published', true).limit(500);
    if (error) throw error;
    const named = (projects || []).filter(p => p.style && p.name);
    const ids = named.map(p => p.id);
    const firstPhotos = new Map();
    if (ids.length) {
      const { data: photos, error: imgError } = await sb.from('project_images')
        .select('project_id,storage_path,sort_order').eq('kind', 'photo')
        .in('project_id', ids).order('sort_order').limit(2000);
      if (imgError) throw imgError;
      for (const photo of photos || []) {
        if (!photo.storage_path || firstPhotos.has(photo.project_id)) continue;
        const publicUrl = sb.storage.from('house-images').getPublicUrl(photo.storage_path).data?.publicUrl;
        if (/^https:\/\//i.test(publicUrl || '')) firstPhotos.set(photo.project_id, publicUrl);
      }
    }
    return named.map(p => ({ ...p, photo: firstPhotos.get(p.id) || '' }));
  }
  function getProjects() {
    if (!cachePromise) cachePromise = fetchProjects().catch(err => {
      cachePromise = null;
      throw err;
    });
    return cachePromise;
  }
  function tile(p, compact) {
    const img = p.photo ? '<img src="' + escapeHTML(p.photo) + '" alt="Проект ' +
      escapeHTML(p.name) + '" loading="lazy">' : '<span class="hub-sp-style-no-photo">⌂</span>';
    return '<button type="button" class="hub-sp-style-house' + (compact ? ' compact' : '') +
      '" data-style-house-id="' + escapeHTML(p.id) + '" data-style-house-name="' + escapeHTML(p.name) +
      '" aria-label="Открыть проект ' + escapeHTML(p.name) + '">' +
      '<span class="hub-sp-style-image">' + img + '</span><span class="hub-sp-style-house-meta"><strong>' +
      escapeHTML(p.name) + '</strong><small>' + (p.area ? escapeHTML(Number(p.area).toLocaleString('ru-RU')) +
      ' м²' : 'Площадь уточняется') + '</small></span></button>';
  }
  function renderGroup(s, matches, compact) {
    const items = matches.slice(0, compact ? 1 : 3);
    const content = items.length ? items.map(p => tile(p, compact)).join('') :
      '<div class="hub-sp-style-house-empty">Пока нет опубликованных проектов</div>';
    return '<section class="hub-sp-style-group"><div class="hub-sp-style-group-head"><strong>' +
      escapeHTML(s.name) + '</strong><small>' + matches.length + ' проектов</small></div>' +
      '<div class="hub-sp-style-house-grid">' + content + '</div></section>';
  }
  async function mount() {
    const mainCard = SETTLEMENT.querySelector('[data-hub-sp-panel="overview"] .hub-sp-arch-summary');
    const fullCard = SETTLEMENT.querySelector('[data-hub-sp-panel="architecture"] .hub-sp-arch-details');
    if (!mainCard || !fullCard || SETTLEMENT.querySelector('[data-style-house-preview]')) return;
    const styles = getStyles();
    if (!styles.length) return;
    const quick = document.createElement('div');
    quick.className = 'hub-sp-style-preview';
    quick.setAttribute('data-style-house-preview', '');
    quick.innerHTML = '<p class="hub-sp-style-loading">Подбираем проекты домов…</p>';
    mainCard.insertAdjacentElement('afterend', quick);
    const full = document.createElement('div');
    full.className = 'hub-sp-style-full';
    full.setAttribute('data-style-house-full', '');
    full.innerHTML = '<p class="hub-sp-style-loading">Подбираем проекты домов…</p>';
    fullCard.insertAdjacentElement('afterend', full);
    const current = ++generation;
    try {
      const projects = await getProjects();
      if (current !== generation || !quick.isConnected || !full.isConnected) return;
      const groups = styles.map(s => ({ ...s, matches: projects.filter(p => houseMatches(p, s.key)) }));
      quick.innerHTML = '<div class="hub-sp-style-preview-title">Примеры домов по стилям</div>' +
        groups.map(g => renderGroup(g, g.matches, true)).join('') +
        '<p class="hub-sp-style-disclaimer">Примеры из каталога ХАБа, не согласованные проекты посёлка.</p>';
      full.innerHTML = '<h3>Проекты из каталога ХАБа</h3>' +
        '<p class="hub-sp-style-disclaimer">Совпадение архитектурного стиля не гарантирует соответствие всем требованиям или согласование с девелопером.</p>' +
        groups.map(g => renderGroup(g, g.matches, false)).join('');
    } catch (error) {
      if (current !== generation || !quick.isConnected) return;
      console.warn('HUB settlement house examples unavailable:', error);
      quick.innerHTML = '<p class="hub-sp-style-disclaimer">Примеры домов пока недоступны.</p>';
      full.innerHTML = quick.innerHTML;
    }
  }
  // Remember the exact village and active tab before opening a house project.
  // Restore only when that specific house detail is explicitly dismissed.
  let returnContext = null;
  window.addEventListener('hub:house-detail-closed', event => {
    const saved = returnContext;
    if (!saved || String(event.detail?.projectId) !== String(saved.projectId)) return;
    returnContext = null;
    const nav = document.querySelector('#hubTopnav [data-go="settlements"]');
    nav?.click();
    document.dispatchEvent(new CustomEvent('hub:open-settlement-detail', {
      detail: { name: saved.name }
    }));
    const currentTab = [...SETTLEMENT.querySelectorAll('[data-hub-sp-tab]')]
      .find(x => x.dataset.hubSpTab === saved.tab);
    currentTab?.click();
    const modalBody = document.querySelector('#hubVillageOverlay .hub-village-modal');
    const content = document.getElementById('hubVillageContent');
    if (modalBody) modalBody.scrollTop = saved.modalScroll;
    if (content) content.scrollTop = saved.contentScroll;
  });
  SETTLEMENT.addEventListener('click', event => {
    const tileButton = event.target.closest('[data-style-house-id]');
    if (!tileButton || !SETTLEMENT.contains(tileButton)) return;
    const name = tileButton.dataset.styleHouseName;
    const id = tileButton.dataset.styleHouseId;
    const activeTab = SETTLEMENT.querySelector('[data-hub-sp-tab][aria-selected="true"]');
    const modalBody = document.querySelector('#hubVillageOverlay .hub-village-modal');
    returnContext = {
      projectId: id,
      name: document.getElementById('hubVillageTitle')?.textContent?.trim() || '',
      tab: activeTab?.dataset.hubSpTab || 'overview',
      modalScroll: modalBody?.scrollTop || 0,
      contentScroll: SETTLEMENT.scrollTop
    };
    document.getElementById('hubVillageClose')?.click();
    document.querySelector('#hubTopnav [data-go="projects"]')?.click();
    document.getElementById('housesReset')?.click();
    const search = document.getElementById('housesSearch');
    if (search) {
      search.value = name;
      search.dispatchEvent(new Event('input', { bubbles: true }));
    }
    const card = [...document.querySelectorAll('#housesGrid [data-house-detail]')]
      .find(x => x.dataset.houseDetail === id);
    if (card) card.click();
    else returnContext = null;
  });
  const observer = new MutationObserver(records => {
    if (records.some(r => r.type === 'childList' && r.target === SETTLEMENT)) {
      generation++;
      void mount();
    }
  });
  observer.observe(SETTLEMENT, { childList: true });
  void mount();
})();
