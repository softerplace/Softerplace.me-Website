// Breathing circle (landing page)
const orb = document.getElementById('orb');
if (orb) {
  const cue = document.getElementById('cue');
  const btn = document.getElementById('go');
  // [label, seconds, circle size]
  const steps = [['Breathe in', 4, 1.4], ['Hold', 4, 1.4], ['Breathe out', 6, 0.6]];
  let timer = null, i = 0;
  function run() {
    const [label, secs, size] = steps[i];
    cue.textContent = label;
    orb.style.transitionDuration = secs + 's';
    orb.style.transform = 'scale(' + size + ')';
    timer = setTimeout(() => { i = (i + 1) % steps.length; run(); }, secs * 1000);
  }
  btn.onclick = () => {
    if (timer) {
      clearTimeout(timer); timer = null; i = 0;
      orb.style.transitionDuration = '1s';
      orb.style.transform = 'scale(0.6)';
      cue.textContent = 'Ready when you’re ready.';
      btn.textContent = 'Start breathing';
    } else {
      btn.textContent = 'Stop';
      run();
    }
  };
}

// Survey (survey page). Answers stay in the browser; nothing is sent anywhere.
const form = document.getElementById('survey');
if (form) {
  const out = document.getElementById('result');
  const pages = {
    overwhelmed: ['steps-overwhelmed.html', 'too much at once'],
    low: ['steps-low.html', 'feeling flat or heavy'],
    alone: ['steps-alone.html', 'feeling alone']
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const hardest = d.get('hardest'), long = d.get('long'), help = d.get('help');
    if (!hardest || !long || !help) { out.textContent = 'Please answer all three questions.'; return; }
    const [url, label] = pages[hardest];
    let html = '<h2>A good place to start</h2><p><a class="btn" href="' + url + '">Steps for ' + label + '</a></p>';
    if (long === 'months' || help === 'talk') {
      html += '<p class="note">It sounds like talking to someone could help. A family doctor or a therapist is a good place to begin, and in Canada you can call or text 9-8-8 any time.</p>';
    }
    out.innerHTML = html;
    out.focus();
  };
}
