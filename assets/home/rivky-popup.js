/* Small, dismissible promo for a client (Rivky Rothenberg's free series).
   Shows once after a short delay, never after the series closes, and stays away
   for 7 days once closed (30 days once clicked). Remove this file's <script> tag to switch it off. */
(function () {
  var KEY = 'pvs_rivky_popup', END = new Date('2027-01-01T00:00:00+02:00'), DELAY = 30000;
  var URL = 'https://rivkyrothenberg.com/post-sem';
  if (new Date() >= END) return;
  function get() { try { return parseInt(localStorage.getItem(KEY) || '0', 10) || 0; } catch (e) { return 0; } }
  function set(days) { try { localStorage.setItem(KEY, String(Date.now() + days * 864e5)); } catch (e) {} }
  if (get() > Date.now()) return;

  var css = '.rv-pop{position:fixed;right:96px;bottom:20px;z-index:2147483000;width:min(400px,calc(100vw - 40px));background:#fff;border:1px solid #E7E1D6;border-radius:16px;padding:10px 10px 14px;box-shadow:0 22px 60px rgba(20,32,74,.32);font-family:"DM Sans","Source Sans 3",system-ui,sans-serif;color:#2b3648;text-align:center;opacity:0;transform:translateY(14px);transition:opacity .35s ease,transform .35s ease}'
    + '.rv-pop.rv-in{opacity:1;transform:none}'
    + '.rv-pop .rv-img{display:block;line-height:0}'
    + '.rv-pop img{width:auto;max-width:100%;height:auto;max-height:calc(100vh - 190px);border-radius:10px;display:block;margin:0 auto;border:1px solid #E7E1D6}'
    + '.rv-pop .rv-k{margin:10px 0 8px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#1A8B86;font-weight:700}'
    + '.rv-pop .rv-b{display:inline-block;background:#1A8B86;color:#fff;text-decoration:none;font-weight:700;font-size:15px;padding:11px 26px;border-radius:999px}'
    + '.rv-pop .rv-b:hover,.rv-pop .rv-b:focus-visible{background:#15726e}'
    + '.rv-pop .rv-x{position:absolute;top:-14px;right:-10px;width:44px;height:44px;border:0;border-radius:50%;background:#1B2A5E;color:#fff;font-size:24px;line-height:1;cursor:pointer;box-shadow:0 4px 14px rgba(20,32,74,.35)}'
    + '.rv-pop .rv-x:hover,.rv-pop .rv-x:focus-visible{background:#14204a}'
    + '@media(max-width:600px){.rv-pop{left:12px;right:12px;width:auto;bottom:84px;padding:8px 8px 12px}.rv-pop img{max-height:calc(100vh - 330px)}.rv-pop .rv-x{right:-4px}}'
    + '@media(prefers-reduced-motion:reduce){.rv-pop{transition:none}}';

  function show() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var el = document.createElement('aside');
    el.className = 'rv-pop'; el.setAttribute('aria-label', 'Featured client: free online series');
    el.innerHTML = '<a class="rv-img" href="' + URL + '" target="_blank" rel="noopener"><img src="/assets/flyers/life-after-seminary-flyer.webp" alt="Flyer: The Stuff Nobody Teaches You About Life After Seminary, a free online series hosted by Rivky Rothenberg, CPA, Dec 21 to 24" width="900" height="1200"></a>'
      + '<p class="rv-k">Featured client &middot; Free series</p>'
      + '<a class="rv-b" href="' + URL + '" target="_blank" rel="noopener">Save my spot</a>'
      + '<button type="button" class="rv-x" aria-label="Close">&times;</button>';
    document.body.appendChild(el);
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('rv-in'); }); });
    function close(days) { set(days); el.classList.remove('rv-in'); setTimeout(function () { el.remove(); }, 400); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(7); }
    el.querySelector('.rv-x').addEventListener('click', function () { close(7); });
    el.querySelectorAll('a').forEach(function (l) { l.addEventListener('click', function () {
      set(30);
      try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'click-rivky-popup', title: location.pathname, event: true }); } catch (e) {}
    }); });
    document.addEventListener('keydown', esc);
  }
  setTimeout(show, DELAY);
})();
