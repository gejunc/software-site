'use strict';

/* ============================================================
   DSH 软件工坊 —— 页面渲染
   数据全部来自 assets/data/softwares.js（window.SITE_DATA）
   加新软件只需要在数据里加一条，不用改这个文件
   ============================================================ */

const DATA = window.SITE_DATA || { site: {}, softwares: [] };
const app = document.getElementById('app');

const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** 下载地址是不是还没配（占位） */
function isPlaceholder(url) {
  return !url || url === '#' || String(url).indexOf('#/download/') === 0;
}

/* ---------------------------------------------------------- 首页 */
function renderHome() {
  const site = DATA.site;
  const list = DATA.softwares || [];

  // 统计数字按数据自动算，别写死——加软件时不用改这里
  const winCount = list.filter((s) => (s.platforms || []).includes('Windows')).length;
  const macCount = list.filter((s) => (s.platforms || []).includes('macOS')).length;
  const stats = [
    { n: String(list.length), label: '款软件' },
    { n: String(winCount), label: '款支持 Windows' },
    { n: String(macCount), label: '款支持 macOS' },
    { n: '100%', label: '离线可用 · 不收集数据' },
  ];

  const cards = list.map((sw) => `
    <a class="card" href="#/${esc(sw.id)}">
      <div class="card-icon">
        <img src="${esc(sw.icon)}" alt="${esc(sw.name)}" loading="lazy" />
      </div>
      <div class="card-body">
        <h3>${esc(sw.name)}<span class="en">${esc(sw.englishName || '')}</span></h3>
        <p>${esc(sw.subtitle)}</p>
        <div class="badges">
          <span class="badge ok">${esc(sw.statusText || '已发布')}</span>
          ${(sw.platforms || []).map((p) => `<span class="badge win">${esc(p)}</span>`).join('')}
          ${(sw.tags || []).map((t) => `<span class="badge">${esc(t)}</span>`).join('')}
        </div>
      </div>
      <div class="card-side">
        <div class="card-ver">v${esc(sw.version)}</div>
        <div class="card-arrow">→</div>
      </div>
    </a>`).join('');

  app.innerHTML = `
    <section class="hero">
      <div class="hero-eyebrow">INDEPENDENT SOFTWARE</div>
      <h1>${esc(site.tagline || '自己写的工具')}</h1>
      <p>${esc(site.intro || '')}</p>
      <div class="hero-stats">
        ${stats.map((s) => `
          <div class="hero-stat"><b>${esc(s.n)}</b><span>${esc(s.label)}</span></div>`).join('')}
      </div>
    </section>

    <div class="section-title">全部软件</div>
    <div class="cards">${cards || '<p style="color:var(--faint)">还没有软件。</p>'}</div>
  `;
}

/* ---------------------------------------------------------- 详情页 */
function renderDetail(sw) {
  const shots = (sw.screenshots || []).map((s) => `
    <figure class="shot">
      <img src="${esc(s.src)}" alt="${esc(s.caption)}" loading="lazy" />
      <figcaption>${esc(s.caption)}</figcaption>
    </figure>`).join('');

  const features = (sw.features || []).map((f) => `
    <div class="feature">
      <h4>${esc(f.title)}</h4>
      <p>${esc(f.desc)}</p>
    </div>`).join('');

  const highlights = (sw.highlights || []).map((h) => `
    <div class="hl"><b>${esc(h.value)}</b><span>${esc(h.label)}</span></div>`).join('');

  const downloads = (sw.downloads || []).map((d, i) => {
    // 三种状态：可下载 / 未配置链接 / 明确禁用（构建中）
    if (d.disabled) {
      return `
        <div class="dl-block">
          <span class="dl-btn secondary disabled" aria-disabled="true">
            ${esc(d.label)} <span class="dl-size">${esc(d.size || '')}</span>
          </span>
          <p class="dl-note">${esc(d.disabledText || '暂未提供')}</p>
          ${d.note ? `<p class="dl-note">${esc(d.note)}</p>` : ''}
        </div>`;
    }
    const ph = isPlaceholder(d.url);
    const cls = i === 0 ? 'dl-btn' : 'dl-btn secondary';
    return `
      <div class="dl-block">
        <a class="${cls}" href="${ph ? 'javascript:void(0)' : esc(d.url)}"
           ${ph ? 'data-placeholder="1"' : 'target="_blank" rel="noopener"'}
           ${ph ? 'data-label="' + esc(d.label) + '"' : ''}>
          ${esc(d.label)} <span class="dl-size">${esc(d.size || '')}</span>
        </a>
        ${d.note ? `<p class="dl-note">${esc(d.note)}</p>` : ''}
      </div>`;
  }).join('');

  const reqs = (sw.requirements || []).map((r) => `
    <div class="kv-row"><dt>${esc(r.label)}</dt><dd>${esc(r.value)}</dd></div>`).join('');

  const changelog = (sw.changelog || []).map((c) => `
    <div class="cl-item">
      <div class="cl-head">
        <span class="cl-ver">v${esc(c.version)}</span>
        <span class="cl-date">${esc(c.date)}</span>
      </div>
      <ul>${(c.items || []).map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
    </div>`).join('');

  const known = (sw.known || []).map((k) => `<li>${esc(k)}</li>`).join('');

  app.innerHTML = `
    <a class="back" href="#/">← 返回全部软件</a>

    <div class="detail-head">
      <div class="detail-icon">
        <img src="${esc(sw.icon)}" alt="${esc(sw.name)}" />
      </div>
      <div>
        <h1>${esc(sw.name)}</h1>
        <p class="detail-sub">${esc(sw.subtitle)}</p>
        <div class="meta-row">
          <span class="meta-chip">v${esc(sw.version)}</span>
          <span class="meta-chip">更新于 ${esc(sw.updated)}</span>
          ${(sw.platforms || []).map((p) => `<span class="meta-chip">${esc(p)}</span>`).join('')}
        </div>
      </div>
    </div>

    ${highlights ? `<div class="highlights">${highlights}</div>` : ''}

    <div class="detail-body">
      <div>
        <div class="block">
          <h2>这是什么</h2>
          <p style="color:var(--dim);margin:0">${esc(sw.intro)}</p>
        </div>

        ${features ? `<div class="block"><h2>关键特性</h2><div class="feature-list">${features}</div></div>` : ''}

        ${shots ? `<div class="block"><h2>截图</h2><div class="shots">${shots}</div></div>` : ''}

        ${changelog ? `<div class="block"><h2>更新日志</h2><div class="changelog">${changelog}</div></div>` : ''}
      </div>

      <aside class="side">
        <div class="side-card">
          <h3>下载</h3>
          ${downloads || '<p class="dl-note">暂未提供下载。</p>'}
          ${sw.downloadNote ? `<p class="dl-note" style="margin-top:12px;color:var(--warn)">${esc(sw.downloadNote)}</p>` : ''}
        </div>

        ${reqs ? `<div class="side-card"><h3>系统要求</h3><div class="kv">${reqs}</div></div>` : ''}

        ${known ? `<div class="side-card"><h3>已知问题</h3><ul class="note-list">${known}</ul></div>` : ''}

        ${sw.platformNote ? `<div class="side-card"><h3>平台说明</h3><p class="dl-note">${esc(sw.platformNote)}</p></div>` : ''}
      </aside>
    </div>
  `;

  document.title = `${sw.name} · ${DATA.site.name || '软件工坊'}`;
}

/* ---------------------------------------------------------- 关于 */
function renderAbout() {
  const site = DATA.site || {};
  app.innerHTML = `
    <div class="about">
      <h1>关于</h1>
      <p>${esc(site.intro || '')}</p>
      <p>这里不会有广告、不会有"下载需要关注公众号"，也不会有捆绑安装。
         每个软件都是先解决我自己的问题，再打磨到能给别人用。</p>
      <div class="kv">
        <div class="kv-row"><dt>作者</dt><dd>${esc(site.author || '—')}</dd></div>
        <div class="kv-row"><dt>开始于</dt><dd>${esc(site.since || '—')}</dd></div>
        <div class="kv-row"><dt>软件数量</dt><dd>${(DATA.softwares || []).length} 款</dd></div>
        ${site.contact && site.contact.email
          ? `<div class="kv-row"><dt>联系邮箱</dt><dd>${esc(site.contact.email)}</dd></div>` : ''}
        ${site.contact && site.contact.github
          ? `<div class="kv-row"><dt>GitHub</dt><dd><a href="${esc(site.contact.github)}" target="_blank" rel="noopener">${esc(site.contact.github)}</a></dd></div>` : ''}
      </div>
    </div>
  `;
  document.title = `关于 · ${site.name || '软件工坊'}`;
}

/* ---------------------------------------------------------- 路由 */
function route() {
  const hash = location.hash || '#/';

  if (hash === '#/' || hash === '' || hash === '#') {
    renderHome();
    document.title = DATA.site.name || '软件工坊';
    return;
  }
  if (hash === '#about') {
    renderAbout();
    return;
  }
  const m = hash.match(/^#\/([^/?#]+)/);
  if (m) {
    const sw = (DATA.softwares || []).find((x) => x.id === m[1]);
    if (sw) { renderDetail(sw); return; }
  }
  // 未知路由
  app.innerHTML = `
    <div class="about">
      <h1>找不到这个页面</h1>
      <p>可能链接写错了，或者这个软件还没发布。</p>
      <p><a href="#/">← 回到全部软件</a></p>
    </div>`;
}

/* ---------------------------------------------------------- 启动 */
window.addEventListener('hashchange', route);

document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-placeholder]');
  if (a) {
    e.preventDefault();
    alert(`「${a.dataset.label}」的下载地址还没配置。\n\n把 assets/data/softwares.js 里 downloads 的 url 换成真实地址即可（网盘、GitHub Releases、对象存储都行）。`);
  }
});

document.getElementById('brandName').textContent = DATA.site.name || '软件工坊';
document.getElementById('footLeft').textContent =
  `© ${DATA.site.since || new Date().getFullYear()} ${DATA.site.author || ''} · ${DATA.site.name || ''}`;

route();
