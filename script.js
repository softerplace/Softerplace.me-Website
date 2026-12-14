// Softer Place. Nothing on this site is sent anywhere.
// The only thing stored is your light or dark choice, kept in your own browser if you pick one.

// Light and dark mode
(function () {
  var btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  var root = document.documentElement;
  function current() {
    var set = root.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function label() { btn.textContent = current() === 'dark' ? 'Light mode' : 'Dark mode'; }
  label();
  btn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('sp-theme', next); } catch (e) {}
    label();
  });
})();

// Breathing circle (home page)
(function () {
  var orb = document.getElementById('orb');
  if (!orb) return;
  var cue = document.getElementById('cue');
  var btn = document.getElementById('go');
  var hold = document.getElementById('hold');
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timer = null, tick = null, i = 0;
  function steps() {
    var s = [['Breathe in', 4, 1]];
    if (hold && hold.checked) s.push(['Hold', 4, 1]);
    s.push(['Breathe out', 6, 0.55]);
    return s;
  }
  function run() {
    var s = steps();
    if (i >= s.length) i = 0;
    var label = s[i][0], secs = s[i][1], size = s[i][2], left = secs;
    cue.textContent = label + '… ' + left;
    clearInterval(tick);
    tick = setInterval(function () {
      left -= 1;
      if (left > 0) cue.textContent = label + '… ' + left;
    }, 1000);
    if (!still) {
      orb.style.transitionDuration = secs + 's';
      orb.style.transform = 'scale(' + size + ')';
    }
    timer = setTimeout(function () { i += 1; run(); }, secs * 1000);
  }
  function stop() {
    clearTimeout(timer); clearInterval(tick); timer = null; i = 0;
    orb.style.transitionDuration = '1s';
    orb.style.transform = 'scale(0.55)';
    cue.textContent = 'Ready when you are.';
    btn.textContent = 'Start breathing';
  }
  btn.addEventListener('click', function () {
    if (timer) { stop(); } else { btn.textContent = 'Stop'; run(); }
  });
})();

// Find your next step (survey page). Your answers stay on this page.
(function () {
  var form = document.getElementById('survey');
  if (!form) return;
  var out = document.getElementById('result');
  var pages = {
    overwhelmed: ['steps-overwhelmed.html', 'When it’s all too much'],
    low: ['steps-low.html', 'When everything feels heavy'],
    alone: ['steps-alone.html', 'When you feel alone with it'],
    pleasing: ['steps-pleasing.html', 'When you always put everyone else first'],
    unheard: ['steps-unheard.html', 'When you spoke up and got brushed off'],
    family: ['steps-family.html', 'When your family still hurts you']
  };
  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }
  form.addEventListener('change', function () {
    var e = out.querySelector('.error');
    if (e) e.remove();
  });
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var d = new FormData(form);
    var hardest = d.get('hardest'), long = d.get('long'), help = d.get('help');
    out.textContent = '';
    if (!hardest || !long || !help) {
      out.appendChild(el('p', { 'class': 'error' }, 'Please answer all three questions. Pick whichever is closest.'));
      out.focus();
      return;
    }
    var page = pages[hardest];
    out.appendChild(el('h2', {}, 'A good place to start'));
    var row = el('div', { 'class': 'btn-row' });
    if (help === 'calm') {
      row.appendChild(el('a', { 'class': 'btn', href: 'index.html#breathe' }, 'Breathe with the circle first'));
      row.appendChild(el('a', { 'class': 'btn quiet', href: page[0] }, 'Then: ' + page[1]));
    } else if (help === 'talk') {
      row.appendChild(el('a', { 'class': 'btn', href: 'help.html' }, 'Find someone to talk to'));
      row.appendChild(el('a', { 'class': 'btn quiet', href: page[0] }, page[1]));
    } else {
      row.appendChild(el('a', { 'class': 'btn', href: page[0] }, page[1]));
      row.appendChild(el('a', { 'class': 'btn quiet', href: 'calm.html' }, 'Settle for a minute'));
    }
    out.appendChild(row);
    if (long === 'months' || help === 'talk') {
      var note = el('div', { 'class': 'note' });
      var p = el('p', {}, 'When something has lasted a while, talking to someone can help a lot. A family doctor or a therapist is a good place to start. ');
      p.appendChild(el('a', { href: 'help.html' }, 'Ways to find help'));
      note.appendChild(p);
      note.appendChild(el('p', {}, 'If you’re in crisis, call or text 9-8-8 any time.'));
      out.appendChild(note);
    }
    out.focus();
  });
})();

// Copy and clear buttons
(function () {
  function copy(text, done) {
    function fallback() {
      try {
        var a = document.createElement('textarea');
        a.value = text; a.setAttribute('readonly', ''); a.style.position = 'fixed'; a.style.opacity = '0';
        document.body.appendChild(a); a.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(a); done(ok);
      } catch (e) { done(false); }
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
      else fallback();
    } catch (e) { fallback(); }
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (b) {
    var label = b.textContent;
    b.addEventListener('click', function () {
      var t = document.getElementById(b.getAttribute('data-copy'));
      var text = t.tagName === 'TEXTAREA' ? t.value : t.textContent;
      if (!text.trim()) return;
      copy(text.trim(), function (ok) {
        b.textContent = ok ? 'Copied' : 'Select the text to copy it';
        setTimeout(function () { b.textContent = label; }, 1800);
      });
    });
  });
  var clear = document.getElementById('clear');
  if (clear) clear.addEventListener('click', function () {
    var n = document.getElementById('note-text'); n.value = ''; n.focus();
  });
})();
