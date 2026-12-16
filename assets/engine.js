/* q_check_sys 通用检索引擎：任意品类数据驱动渲染 */
(function () {
  'use strict';

  // 以 assets/engine.js 的位置反推站点根目录，页面放在任意子目录都能正确取数与跳转
  const BASE = (function () {
    try {
      const s = document.currentScript;
      if (s && s.src) return new URL('../', s.src).href;
    } catch (e) {}
    return '';
  })();
  function resolve(p) { return BASE ? new URL(p, BASE).href : p; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  const tagClass = {
    'RISC-V': 'g', 'A53': 'p', 'A55': 'p', 'A72': 'p', 'A76': 'p',
    'Neoverse': 'p', 'A7/A53': 'p', 'A73': 'p', 'A78': 'p'
  };

  function cell(item, key) {
    const v = item[key];
    if (v == null || v === '' || (Array.isArray(v) && !v.length)) return '';
    if (Array.isArray(v)) {
      // 协议/标签类数组用彩色标签，其余用普通标签
      return v.map(x => `<span class="tag ${tagClass[x] || ''}">${esc(x)}</span>`).join('');
    }
    return esc(v);
  }

  function defaultColumns(cfg) {
    // 从数据项推断默认列（兼容旧表字段结构）
    const sample = cfg.items[0] || {};
    const cols = [
      { key: 'v', label: '厂商', width: '130px', kind: 'vendor' },
      { key: 'region', label: '地区', width: '64px' },
      { key: 't', label: '类型', width: '86px' },
      { key: 'm', label: '代表型号', width: '280px', kind: 'models', series: 's' },
      { key: 'c', label: '内核', width: '160px' },
      { key: 'r', label: '射频', width: '112px' },
      { key: 'f', label: '特点 / 备注', kind: 'feature', warn: 'w' },
      { key: 'u', label: '官网', width: '80px', kind: 'site' }
    ];
    return cols.filter(c => c.kind === 'site' || Object.prototype.hasOwnProperty.call(sample, c.key));
  }

  function renderCell(col, item) {
    switch (col.kind) {
      case 'vendor':
        if (!item.u) return `<span style="color:var(--muted)">${esc(item.v)}<span class="en">${esc(item.e || '')}</span></span>`;
        return `<a href="${esc(item.u)}" target="_blank" rel="noopener">${esc(item.v)}<span class="en">${esc(item.e || '')}</span></a>`;
      case 'site':
        if (!item.u) return `<span style="color:var(--muted);font-size:12px">${esc(col.emptyText || '待核实')}</span>`;
        return `<a href="${esc(item.u)}" target="_blank" rel="noopener">官网 ↗</a>`;
      case 'models':
        return `<b>${esc(item[col.series] || '')}</b><br>${cell(item, col.key)}`;
      case 'feature':
        return cell(item, col.key) + (item[col.warn] ? `<span class="warn">${esc(item[col.warn])}</span>` : '');
      default:
        return cell(item, col.key);
    }
  }

  window.QEngine = {
    /* 加载数据源：优先 fetch JSON（数据/前端分离），file:// 被 CORS 拦截时降级到 bundle.js */
    load: async function () {
      try {
        const r = await fetch(resolve('data/catalog.json'), { cache: 'no-store' });
        if (!r.ok) throw new Error('catalog ' + r.status);
        const meta = await r.json();
        const data = {};
        await Promise.all(meta.map(async c => {
          const res = await fetch(resolve('data/' + c.id + '.json'), { cache: 'no-store' });
          if (!res.ok) throw new Error(c.id + ' ' + res.status);
          data[c.id] = await res.json();
        }));
        return { meta, data, source: 'json' };
      } catch (e) {
        if (!window.QCATALOG || !window.QDATA) throw e;
        return { meta: window.QCATALOG, data: window.QDATA, source: 'bundle' };
      }
    },

    mount: function (cfg) {
      const cols = cfg.columns || defaultColumns(cfg);
      const facets = cfg.facets || [];
      const groups = cfg.groups || [];
      const state = { q: '', f: {}, group: null };
      facets.forEach(f => state.f[f.key] = new Set());
      const chipRefs = [];
      const groupRefs = [];

      // 标题区
      document.getElementById('ttl').textContent = cfg.title;
      document.getElementById('desc').textContent = cfg.desc;

      // 表头
      document.getElementById('thead').innerHTML =
        '<tr>' + cols.map(c => `<th style="width:${c.width || 'auto'}">${esc(c.label)}</th>`).join('') + '</tr>';

      // 集团卡片（可选：带 groups 的品类走“集团卡 + 明细表”双层视图）
      const groupsBox = document.getElementById('groups');
      const groupTitle = document.getElementById('groupTitle');
      const listTitle = document.getElementById('listTitle');
      if (groupsBox && groups.length) {
        groupsBox.style.display = '';
        if (groupTitle) groupTitle.style.display = '';
        if (listTitle) { listTitle.style.display = ''; listTitle.textContent = cfg.listTitle || '品牌检索'; }
      }

      function syncChips() {
        chipRefs.forEach(c => c.el.classList.toggle('on', state.f[c.key].has(c.val)));
        groupRefs.forEach(x => x.el.classList.toggle('active', state.group === x.g));
      }

      function buildGroups() {
        if (!groupsBox) return;
        groups.forEach(g => {
          const card = document.createElement('div');
          card.className = 'gcard';
          const top = document.createElement('div');
          top.className = 'gcard-top';
          const nm = document.createElement('b'); nm.textContent = g.name; top.appendChild(nm);
          if (g.tag) { const tag = document.createElement('span'); tag.className = 'gtag'; tag.textContent = g.tag; top.appendChild(tag); }
          if (g.hq) { const hq = document.createElement('span'); hq.className = 'ghq'; hq.textContent = g.hq; top.appendChild(hq); }
          card.appendChild(top);

          const bwrap = document.createElement('div');
          bwrap.className = 'gbrands';
          (g.brands || []).forEach(b => {
            const c = document.createElement('span');
            c.className = 'gbrand'; c.textContent = b;
            c.onclick = ev => {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              state.group = g; state.q = b;
              const qi = document.getElementById('q'); if (qi) qi.value = b;
              syncChips(); render();
            };
            bwrap.appendChild(c);
          });
          card.appendChild(bwrap);

          if (g.listed) { const r = document.createElement('div'); r.className = 'gmeta'; r.innerHTML = `<b>上市平台：</b>${esc(g.listed)}`; card.appendChild(r); }
          if (g.jvs) { const r = document.createElement('div'); r.className = 'gmeta'; r.innerHTML = `<b>合资 / 生态：</b>${esc(g.jvs)}`; card.appendChild(r); }
          if (g.note) { const r = document.createElement('div'); r.className = 'gnote'; r.textContent = g.note; card.appendChild(r); }
          if (g.w) { const r = document.createElement('div'); r.className = 'gwarn'; r.textContent = '注意：' + g.w; card.appendChild(r); }

          const foot = document.createElement('div');
          foot.className = 'gfoot';
          if (g.u) {
            foot.innerHTML = `<a href="${esc(g.u)}" target="_blank" rel="noopener">官网 ↗</a>`;
            const la = foot.querySelector ? foot.querySelector('a') : null;
            if (la) la.onclick = ev => { if (ev && ev.stopPropagation) ev.stopPropagation(); };
          } else {
            foot.innerHTML = '<span class="gmuted">官网待核实</span>';
          }
          card.appendChild(foot);

          card.onclick = () => { state.group = (state.group === g ? null : g); syncChips(); render(); };
          groupsBox.appendChild(card);
          groupRefs.push({ g, el: card });
        });
      }
      buildGroups();

      // 筛选按钮
      facets.forEach(facet => {
        const box = document.createElement('div');
        box.className = 'frow';
        const label = document.createElement('div');
        label.className = 'flabel';
        label.textContent = facet.label;
        box.appendChild(label);
        const chips = document.createElement('div');
        chips.className = 'chips';
        facet.values.forEach(v => {
          const b = document.createElement('span');
          b.className = 'chip'; b.textContent = v;
          b.onclick = () => {
            const s = state.f[facet.key];
            s.has(v) ? s.delete(v) : s.add(v);
            syncChips();
            render();
          };
          chips.appendChild(b);
          chipRefs.push({ key: facet.key, val: v, el: b });
        });
        box.appendChild(chips);
        document.getElementById('filters').appendChild(box);
      });

      function match(set, arr) {
        if (!set.size) return true;
        const list = Array.isArray(arr) ? arr : [arr];
        return list.some(x => set.has(x));
      }

      function render() {
        const q = state.q.trim().toLowerCase();
        const keys = cfg.searchKeys || ['v', 'e', 's', 'm', 'f'];
        const groupSet = state.group ? new Set(state.group.brands || []) : null;
        const rows = cfg.items.filter(item => {
          if (groupSet && !groupSet.has(item.v)) return false;
          if (q) {
            const hay = keys.map(k => Array.isArray(item[k]) ? item[k].join(' ') : (item[k] || '')).join(' ').toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return facets.every(f => match(state.f[f.key], item[f.key]));
        });
        document.getElementById('tb').innerHTML = rows.map(item =>
          '<tr>' + cols.map(c =>
            `<td class="${c.kind || ''}" data-l="${esc(c.label)}">${renderCell(c, item)}</td>`
          ).join('') + '</tr>'
        ).join('');
        document.getElementById('empty').style.display = rows.length ? 'none' : 'block';
        document.getElementById('count').textContent =
          `显示 ${rows.length} / ${cfg.items.length} 条记录` + (state.group ? ` · 集团：${state.group.name}` : '');
      }

      document.getElementById('q').addEventListener('input', e => { state.q = e.target.value; render(); });
      document.getElementById('reset').onclick = () => {
        state.q = '';
        state.group = null;
        Object.values(state.f).forEach(s => s.clear());
        document.getElementById('q').value = '';
        syncChips();
        render();
      };
      render();
    },

    /* 首页：根据目录生成品类卡片 */
    mountIndex: function (catalog, dataMap) {
      const box = document.getElementById('cats');
      let total = 0;
      catalog.forEach(c => {
        const a = document.createElement('a');
        a.className = 'cat';
        a.href = resolve('pages/view.html?cat=' + encodeURIComponent(c.id));
        const count = (dataMap[c.id] || {}).items?.length || 0;
        total += count;
        a.innerHTML = `<div class="cat-top"><span class="cat-icon">${c.icon || '📦'}</span>
          <span class="cat-name">${esc(c.title)}</span>
          <span class="cat-count">${count} 条</span></div>
          <div class="cat-desc">${esc(c.desc)}</div>
          <div class="cat-facets">筛选维度：${(c.facets || []).map(f => esc(f)).join(' · ') || '关键词'}</div>`;
        box.appendChild(a);
      });
      document.getElementById('total').textContent = `${catalog.length} 个品类 · ${total} 条记录`;
    }
  };
})();
