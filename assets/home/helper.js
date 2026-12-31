/* Homepage helper: matches typed words to parts of the site. No AI, nothing stored or sent. */
(function () {
  var WA = 'https://wa.me/972548481728?text=';
  var CAL = 'https://calendly.com/contact-personalvirtualsupport';
  var FACE = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="32" fill="#9FE3DF"/>'
    + '<path d="M12 64c1-13 9-19 20-19s19 6 20 19z" fill="#1B2A5E"/><rect x="27" y="37" width="10" height="11" rx="4" fill="#E9B997"/>'
    + '<ellipse cx="32" cy="29" rx="13" ry="14" fill="#F3C9A8"/>'
    + '<path d="M16 46C14 20 19 8 32 8s18 12 16 38c-3-2-5-5-5-9 2-4 2-8 2-11-4-3-8-4-13-4s-9 1-13 4c0 3 0 7 2 11 0 4-2 7-5 9z" fill="#177270"/>'
    + '<path d="M19 22q13-10 26 0" fill="none" stroke="#FAF7F2" stroke-width="2.5" stroke-linecap="round"/>'
    + '<circle cx="26.5" cy="29" r="1.8" fill="#1B2A5E"/><circle cx="37.5" cy="29" r="1.8" fill="#1B2A5E"/>'
    + '<path d="M26 35.5q6 5 12 0" fill="none" stroke="#A4503F" stroke-width="2" stroke-linecap="round"/></svg>';

  /* [label, target, reply, weight, pattern] */
  var T = {
    admin: ['Admin', '#admin', 'Here is how I help with admin.', 2, /\b(admin|inbox|email|calendar|schedul|diary|assistant|va\b|virtual|invoic|spreadsheet|data entry|follow.?up|paperwork|busy|overwhelm)/g],
    web: ['Website', '#websites', 'Here is what I do with websites.', 2, /\b(web ?site|web ?page|web design|site\b|redesign|landing page|wordpress|elementor|woocommerce|online (shop|store))/g],
    tech: ['Tech help', '#tech-help', 'Here is my one-to-one tech help session.', 3, /\b(tech|fix|broken|not (work|send|load|open|receiv)|(isn|aren|won|can|doesn|don)['’]?t (work|send|load|open|log|get|receiv)|error|problem|stuck|password|log ?in|zoom|spam|bounc|help with my (computer|email))/g],
    auto: ['Automations', '#solutions', 'Here is how I automate repeat jobs.', 3, /\b(automat|make\.com|zapier|mailerlite|mailchimp|newsletter|by hand|every week|sign ?up form)/g],
    price: ['Prices', '#packages', 'Here are the ways to work together.', 5, /\b(price|pricing|cost|how much|fee|charg|rates?\b|quote|budget|package|expensive)/g],
    work: ['Portfolio', '#work', 'Here are some projects I have done.', 3, /\b(portfolio|example|your work|past work|projects?\b|samples?\b)/g],
    reviews: ['Testimonials', '#testimonials', 'Here is what clients say.', 3, /\b(review|testimonial|reference|feedback)/g],
    about: ['About me', '#about', 'A little about me.', 3, /\b(about you|who are you|who is soroh|your experience|where are you)/g],
    tips: ['Free AI tips', '#ai-tips', 'Here are my free weekly AI tips.', 4, /\b(ai\b|tips|chatgpt|claude)/g],
    book: ['Book a call', CAL, 'You can pick a time here.', 4, /\b(book|call\b|meet|appointment|speak|talk|consult)/g]
  };
  var CHIPS = ['admin', 'web', 'tech', 'price', 'work', 'book'];

  var box = document.createElement('div');
  box.className = 'helper';
  box.innerHTML =
    '<div class="helper-panel" id="helper-panel" role="dialog" aria-label="Site helper" hidden>'
    + '<div class="helper-head">' + FACE + '<p>Hi, I’m Soroh Dina. How can I help you?</p><button type="button" class="helper-close" aria-label="Close">×</button></div>'
    + '<form class="helper-form"><input type="text" aria-label="Type your question" placeholder="Type your question" maxlength="200" autocomplete="off"><button type="submit">Go</button></form>'
    + '<div class="helper-chips"></div><div class="helper-reply" aria-live="polite"></div></div>'
    + '<button type="button" class="helper-hello">Hi, I’m Soroh Dina. How can I help you?</button>'
    + '<button type="button" class="helper-open" aria-controls="helper-panel" aria-expanded="false" aria-label="Open the site helper">' + FACE + '</button>';
  document.body.appendChild(box);

  var panel = box.querySelector('.helper-panel'), opener = box.querySelector('.helper-open'),
      hello = box.querySelector('.helper-hello'), input = box.querySelector('input'),
      reply = box.querySelector('.helper-reply'), chips = box.querySelector('.helper-chips');

  function show(open) {
    panel.hidden = !open;
    opener.setAttribute('aria-expanded', String(open));
    hello.hidden = true;
    box.classList.toggle('is-open', open);
  }
  function link(text, href, cls) {
    var a = document.createElement('a');
    a.textContent = text; a.href = href; a.className = cls || '';
    if (href.indexOf('http') === 0) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }
  function say(text, extra) {
    reply.textContent = '';
    var p = document.createElement('p'); p.textContent = text; reply.appendChild(p);
    if (extra) reply.appendChild(extra);
  }
  function go(key, question) {
    var t = T[key], wa = link('Ask me on WhatsApp', WA + encodeURIComponent(question || 'Hi Soroh Dina, I have a question about ' + t[0].toLowerCase() + '.'));
    if (key === 'book') return say(t[2], link('Book a free call', CAL, 'js-calendly'));
    say(t[2], wa);
    var el = document.querySelector(t[1]);
    if (el) {
      el.scrollIntoView({ block: 'start' });
      /* second pass: images above can load and push the target down during the first scroll */
      setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 1200);
      if (window.innerWidth < 700) show(false);
    }
  }
  function match(q) {
    var best = null, top = 0;
    Object.keys(T).forEach(function (k) {
      var m = q.toLowerCase().match(T[k][4]), score = m ? m.length * T[k][3] : 0;
      if (score > top) { top = score; best = k; }
    });
    return best;
  }

  CHIPS.forEach(function (k) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = T[k][0];
    b.addEventListener('click', function () { go(k); });
    chips.appendChild(b);
  });
  box.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q) return;
    var k = match(q);
    if (k) go(k, q);
    else say('I’m not sure where to point you. Send me your question and I’ll answer it myself.', link('Ask me on WhatsApp', WA + encodeURIComponent(q)));
  });
  opener.addEventListener('click', function () { show(panel.hidden); if (!panel.hidden && window.innerWidth >= 700) input.focus(); });
  hello.addEventListener('click', function () { show(true); });
  box.querySelector('.helper-close').addEventListener('click', function () { show(false); opener.focus(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { show(false); opener.focus(); } });
  /* on phones the greeting covers text, so it goes away by itself */
  if (window.innerWidth < 700) setTimeout(function () { hello.hidden = true; }, 5000);
  window.addEventListener('scroll', function () { if (window.pageYOffset > 300) hello.hidden = true; }, { passive: true });
})();
