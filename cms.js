/* Shared by the website and the admin panel */
window.CMS = {
  // Every editable text, link, placeholder and image in the static HTML
  fields(doc) {
    const out = [], seen = {};
    const skip = 'script,style,#toast,#cart-count,#eq-count,#sum-qty,#sum-sub,#sum-total,#try-price,#custom-price,#stage-fibre-status,#custom-live-caption,#fitting-caption,#tryon-model-img,#custom-model-img,#fitting-model-img';
    const add = (el, type, value, set) => {
      if (el.closest(skip)) return;
      const box = el.closest('section.view,header,footer');
      const group = box ? (box.id || box.tagName).toLowerCase().replace('view-', '') : 'page';
      const base = group + '|' + type + '|' + value;
      seen[base] = (seen[base] || 0) + 1;
      out.push({ key: base + '|' + seen[base], group, type, value, set });
    };
    add(doc.querySelector('title'), 'browser title', doc.title, v => doc.title = v);
    const walk = doc.createTreeWalker(doc.body, 4);
    for (let n; (n = walk.nextNode());) {
      const text = n.nodeValue.trim(), node = n;
      if (!/[\p{L}\p{N}]/u.test(text)) continue;
      const raw = n.nodeValue;
      add(n.parentElement, 'text', text, v => node.nodeValue = raw.replace(text, () => v));
    }
    doc.body.querySelectorAll('*').forEach(el => {
      ['placeholder', 'title', 'alt', 'href', 'src', 'value'].forEach(a => {
        const v = el.getAttribute(a);
        if (!v || (a === 'value' && el.tagName !== 'INPUT')) return;
        add(el, a === 'href' ? 'link' : a === 'src' ? 'image' : a, v, nv => {
          el.setAttribute(a, nv);
          if (a === 'href' && nv !== v && el.getAttribute('onclick')?.startsWith('showToast')) el.removeAttribute('onclick');
        });
      });
      const m = (el.getAttribute('onclick') || '').match(/showToast\('([^'$]*)'\)/);
      if (m) add(el, 'popup message', m[1], v => {
        const cur = el.getAttribute('onclick');
        if (cur) el.setAttribute('onclick', cur.replace(m[1], () => v.replace(/['\\]/g, '’')));
      });
    });
    return out;
  },
  // Makes admin-typed text safe to place inside the site's HTML templates
  clean(x) {
    if (typeof x === 'string') return x.replace(/'/g, '’').replace(/"/g, '”').replace(/</g, '‹').replace(/>/g, '›').replace(/\\/g, '');
    if (Array.isArray(x)) return x.map(CMS.clean);
    if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, CMS.clean(v)]));
    return x;
  }
};
