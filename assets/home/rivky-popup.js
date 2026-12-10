/* Small, dismissible promo for a client (Rivky Rothenberg's free series).
   Shows once after a short delay, never after the series closes, and stays away
   for 7 days once closed (30 days once clicked). Remove this file's <script> tag to switch it off. */
(function () {
  var KEY = 'pvs_rivky_popup', END = new Date('2027-01-01T00:00:00+02:00'), DELAY = 8000;
  var URL = 'https://rivkyrothenberg.com/post-sem';
  if (new Date() >= END) return;
  function get() { try { return parseInt(localStorage.getItem(KEY) || '0', 10) || 0; } catch (e) { return 0; } }
  function set(days) { try { localStorage.setItem(KEY, String(Date.now() + days * 864e5)); } catch (e) {} }
  if (get() > Date.now()) return;

  var css = '.rv-pop{position:fixed;right:96px;bottom:20px;z-index:2147483000;width:340px;max-width:calc(100vw - 40px);display:flex;gap:14px;align-items:center;background:#fff;border:1px solid #E7E1D6;border-radius:14px;padding:14px;box-shadow:0 18px 50px rgba(20,32,74,.22);font-family:"DM Sans","Source Sans 3",system-ui,sans-serif;color:#2b3648;opacity:0;transform:translateY(14px);transition:opacity .35s ease,transform .35s ease}'
    + '.rv-pop.rv-in{opacity:1;transform:none}'
    + '.rv-pop img{width:78px;height:auto;border-radius:8px;flex:none;display:block;border:1px solid #E7E1D6}'
    + '.rv-pop .rv-k{margin:0 0 4px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#1A8B86;font-weight:700}'
    + '.rv-pop .rv-t{margin:0 0 4px;font-size:15px;line-height:1.3;font-weight:700;color:#1B2A5E}'
    + '.rv-pop .rv-s{margin:0 0 10px;font-size:13px;line-height:1.4;color:#5d6a82}'
    + '.rv-pop .rv-b{display:inline-block;background:#1A8B86;color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:9px 16px;border-radius:999px}'
    + '.rv-pop .rv-b:hover,.rv-pop .rv-b:focus-visible{background:#15726e}'
    + '.rv-pop .rv-x{position:absolute;top:2px;right:2px;width:44px;height:44px;border:0;background:none;color:#5d6a82;font-size:24px;line-height:1;cursor:pointer;border-radius:50%}'
    + '.rv-pop .rv-x:hover,.rv-pop .rv-x:focus-visible{color:#1B2A5E}'
    + '@media(max-width:600px){.rv-pop{left:12px;right:12px;width:auto;max-width:none;bottom:88px}}'
    + '@media(prefers-reduced-motion:reduce){.rv-pop{transition:none}}';

  function show() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var el = document.createElement('aside');
    el.className = 'rv-pop'; el.setAttribute('aria-label', 'Featured client: free online series');
    el.innerHTML = '<img src="/assets/flyers/life-after-seminary-flyer.webp" alt="" width="78" height="104">'
      + '<div><p class="rv-k">Featured client &middot; Free series</p>'
      + '<p class="rv-t">Life After Seminary, with Rivky Rothenberg, CPA</p>'
      + '<p class="rv-s">Dec 21&ndash;24, free. Watch anytime through Dec 31.</p>'
      + '<a class="rv-b" href="' + URL + '" target="_blank" rel="noopener">Save my spot</a></div>'
      + '<button type="button" class="rv-x" aria-label="Close">&times;</button>';
    document.body.appendChild(el);
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('rv-in'); }); });
    function close(days) { set(days); el.classList.remove('rv-in'); setTimeout(function () { el.remove(); }, 400); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(7); }
    el.querySelector('.rv-x').addEventListener('click', function () { close(7); });
    el.querySelector('.rv-b').addEventListener('click', function () {
      set(30);
      try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'click-rivky-popup', title: location.pathname, event: true }); } catch (e) {}
    });
    document.addEventListener('keydown', esc);
  }
  setTimeout(show, DELAY);
})();
