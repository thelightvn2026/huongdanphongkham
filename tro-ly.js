/*!
 * Trợ lý hướng dẫn TL CLINIC – nút hỏi đáp nổi.
 * Nhúng vào phần mềm: <script src="https://huongdanphongkham.tlgo.vn/tro-ly.js" defer></script>
 * Tùy chọn: data-position="left" để đặt nút bên trái; data-bottom="80" để đẩy nút lên cao (px).
 */
(function () {
  'use strict';
  if (window.__tlclinicHelpLoaded) return;
  window.__tlclinicHelpLoaded = true;

  var me = document.currentScript;
  var ORIGIN = me && me.src ? me.src.replace(/[^/]*$/, '') : 'https://huongdanphongkham.tlgo.vn/';
  var LEFT = me && me.getAttribute('data-position') === 'left';
  var BOTTOM = (me && parseInt(me.getAttribute('data-bottom'), 10)) || 20;
  var side = LEFT ? 'left' : 'right';

  var css = ''
    + '.tlh-btn{position:fixed;' + side + ':20px;bottom:' + BOTTOM + 'px;z-index:2147483000;display:flex;align-items:center;gap:8px;height:48px;padding:0 18px 0 14px;border:0;border-radius:24px;background:#30419b;color:#fff;font:600 14px/1 Roboto,"Segoe UI",Arial,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(48,65,155,.35)}'
    + '.tlh-btn:hover{background:#26357f}'
    + '.tlh-btn svg{flex-shrink:0}'
    + '.tlh-panel{position:fixed;' + side + ':20px;bottom:' + (BOTTOM + 60) + 'px;z-index:2147483001;width:400px;height:620px;max-height:calc(100vh - ' + (BOTTOM + 80) + 'px);border-radius:14px;overflow:hidden;box-shadow:0 18px 50px rgba(15,23,42,.28);background:#fff;display:none}'
    + '.tlh-panel.on{display:block}'
    + '.tlh-panel iframe{width:100%;height:100%;border:0;display:block}'
    + '@media (max-width:520px){.tlh-panel{left:0;right:0;bottom:0;width:auto;height:100%;max-height:none;border-radius:0}.tlh-btn.open{display:none}}'
    + '@media print{.tlh-btn,.tlh-panel{display:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'tlh-btn'; btn.setAttribute('aria-label', 'Mở trợ lý hướng dẫn');
  btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg><span>Hướng dẫn</span>';

  var panel = document.createElement('div'); panel.className = 'tlh-panel';
  var frame = null;

  function route() { return (location.hash || location.pathname || '').slice(0, 80); }
  function open() {
    if (!frame) {
      frame = document.createElement('iframe');
      frame.title = 'Trợ lý hướng dẫn TL CLINIC';
      frame.src = ORIGIN + 'chat.html?embed=1&ctx=' + encodeURIComponent(route());
      panel.appendChild(frame);
    } else {
      try { frame.contentWindow.postMessage({ tlclinicHelp: 'ctx', ctx: route() }, '*'); } catch (e) {}
    }
    panel.classList.add('on'); btn.classList.add('open'); btn.setAttribute('aria-expanded', 'true');
  }
  function close() { panel.classList.remove('on'); btn.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }

  btn.addEventListener('click', function () { panel.classList.contains('on') ? close() : open(); });
  window.addEventListener('message', function (e) {
    if (e.data && e.data.tlclinicHelp === 'close' && frame && e.source === frame.contentWindow) close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  function mount() { document.body.appendChild(panel); document.body.appendChild(btn); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
