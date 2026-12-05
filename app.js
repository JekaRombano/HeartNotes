'use strict';
const moods = [
  "Happy", "Sad", "Excited", "Relaxed", "Anxious",
  "Peaceful", "Energetic", "Moody", "Cheerful", "Melancholic",
  "Romantic", "Dreamy", "Nostalgic", "Adventurous", "Playful",
  "Lazy", "Sleepy", "Productive", "Unmotivated", "Focused",
  "Confident", "Insecure", "Hopeful", "Pessimistic", "Optimistic",
  "Lonely", "Social", "Introverted", "Extroverted", "Withdrawn",
  "Overwhelmed", "Stressed", "Burned Out", "Refreshed", "Exhausted",
  "Motivated", "Inspired", "Ambitious", "Determined", "Passionate",
  "Confused", "Lost", "Uncertain", "Curious", "Grateful",
  "Content", "Satisfied", "Unfulfilled", "Disappointed", "Heartbroken",
  "Emotional", "Sensitive", "Indifferent", "Numb", "Calm",
  "Serene", "Tranquil", "Restless", "Agitated", "Irritable",
  "Frustrated", "Angry", "Bitter", "Resentful", "Affectionate",
  "Loving", "Caring", "Attached", "Yearning", "Homesick",
  "Sentimental", "Reflective", "Contemplative", "Thoughtful", "Mysterious",
  "Quiet", "Unbothered", "Carefree", "Fearful", "Nervous",
  "Uneasy", "Vulnerable", "Empowered", "Fearless", "Courageous",
  "Victorious", "Accomplished", "Regretful", "Guilty", "Ashamed",
  "Embarrassed", "Bittersweet", "Overstimulated", "Disconnected",
  "Rejuvenated", "Wandering", "Chill", "Cozy", "Gloomy",
  "Whimsical", "Euphoric", "Yearning", "Unsettled", "Serious"
];
const emotions = [
  "Joy", "Happiness", "Sadness", "Anger", "Fear",
  "Love", "Disgust", "Surprise", "Excitement", "Anxiety",
  "Gratitude", "Jealousy", "Envy", "Guilt", "Shame",
  "Pride", "Hope", "Despair", "Loneliness", "Affection",
  "Compassion", "Empathy", "Sympathy", "Admiration", "Adoration",
  "Heartbreak", "Grief", "Sorrow", "Melancholy", "Regret",
  "Frustration", "Irritation", "Rage", "Resentment", "Bitterness",
  "Confusion", "Curiosity", "Wonder", "Amazement", "Awe",
  "Relief", "Contentment", "Satisfaction", "Fulfillment", "Bliss",
  "Euphoria", "Serenity", "Peace", "Tranquility", "Comfort",
  "Nostalgia", "Longing", "Yearning", "Desire", "Passion",
  "Attraction", "Devotion", "Trust", "Respect", "Appreciation",
  "Insecurity", "Embarrassment", "Humiliation", "Disappointment", "Hopelessness",
  "Helplessness", "Vulnerability", "Fearfulness", "Worry", "Panic",
  "Dread", "Tension", "Stress", "Overwhelm", "Exhaustion",
  "Determination", "Courage", "Confidence", "Empowerment", "Inspiration",
  "Motivation", "Enthusiasm", "Optimism", "Anticipation", "Eagerness",
  "Resignation", "Acceptance", "Forgiveness", "Understanding", "Reassurance",
  "Disconnection", "Alienation", "Abandonment", "Emptiness", "Numbness",
  "Bittersweetness", "Ambivalence", "Reluctance", "Impatience", "Discontent",
  "Tenderness", "Warmth", "Devastation", "Enchantment"
];

const KEY = 'heartnotes.v1', MAX = 5, COLORS = ['#c8f52f', '#ff3399', '#b69cff', '#1a4fff', '#ff8a3d'];
const def = { img: '', ig: '', msg: '', who: '', clips: [], active: null, moods: [], custom: [] };
let S;
try { S = { ...def, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { S = { ...def }; }
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => s.trim().replace(/\s+/g, ' ');
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('Storage is full. Try a smaller image or delete a saved clip.'); } }
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2800); }

/* ---------- Card ---------- */
function render() {
  $('#avatar').innerHTML = S.img ? `<img src="${S.img}" alt="Profile photo">` : '+';
  $('#cIg').textContent = S.ig ? '@' + S.ig : '';
  const c = S.clips.find(x => x.id === S.active);
  if (c) {
    const txt = c.lines.join(' '), fs = txt.length > 170 ? 15 : txt.length > 110 ? 18 : 22;
    let h = 0; for (const ch of txt) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const bars = Array.from({ length: 12 }, (_, i) => 30 + ((h >> i) & 7) * 10 + (i * 7 % 13)).map(v => `<i style="height:${Math.min(v, 100)}%"></i>`).join('');
    $('#cClip').innerHTML = `<h4>${esc(c.title)}</h4><small>${esc(c.artist)}</small><div class="lyr" style="font-size:${fs}px">${c.lines.map(esc).join('<br>')}</div><div class="wave">${bars}</div>`;
  } else $('#cClip').innerHTML = `<h4>Song</h4><p class="mute">Search a song and highlight the lines that say it for you.</p>`;
  const m = S.moods, bf = m[0] ? (m[0].length > 11 ? 24 : m[0].length > 8 ? 30 : 36) : 22;
$('#cMood').innerHTML = `<span class="lab">WHAT I AM FEELING?</span><div class="big" style="font-size:26px">${m[0] ? esc(m[0]) : '—'}</div><div class="ex">${esc(m.slice(1).join(' · '))}</div><div class="segs">${[0, 1, 2, 3, 4].map(i => `<i class="${i < m.length ? 'f' : ''}"></i>`).join('')}</div>`;  $('#cWho').innerHTML = `<span class="lab">FOR WHOM?</span><div class="big" style="font-size:${(S.who || "Anonymous").length > 14 ? 20 : (S.who || "Anonymous").length > 8 ? 26 : 32}px;text-transform:none">${esc(S.who || 'Anonymous')}</div>`;
  $('#cMsg').innerHTML = `<h4>Notes</h4>${S.msg ? `<p>${esc(S.msg)}</p>` : `<p style="opacity:.6">Write a short message to yourself or someone else.</p>`}<div class="ct"></div>`;
  const e = S.moods;
  const percentage = e.length ? 100 / e.length : 0;

  $('#cBar').innerHTML = e.map((n, i) =>
    `<i style="flex:1;background:${COLORS[i]}" title="${esc(n)} ${percentage.toFixed(1)}%"></i>`
  ).join('');

  $('#cLegend').innerHTML = e.length
    ? e.map((n, i) =>
        `<b style="--c:${COLORS[i]}">${esc(n)} ${percentage.toFixed(0)}%</b>`
      ).join('')
    : '<span class="mute">Pick up to 5 moods to see your breakdown.</span>';
  }
function fit() { const w = $('#stage'), c = $('#card'), s = Math.min(1, w.clientWidth / 524); c.style.transform = `scale(${s})`; w.style.height = c.offsetHeight * s + 'px'; }
addEventListener('resize', fit);

/* ---------- Mood / emotion pickers ---------- */
function picker(root, key, label, list, custom) {
  root.innerHTML = `<input class="in" type="search" placeholder="Search for ${label}" aria-label="Search ${label}"><div class="sel"></div><div class="count"></div><div class="chips" role="group" aria-label="${label} list"></div>` +
    (custom ? `<label class="hint" for="cu">Create your own mood</label><div class="row" style="margin-top:4px"><input id="cu" class="in" maxlength="24" placeholder="e.g. Hopeful but tired"><button class="btn">Add Mood</button></div>` : '');
  const [search, sel, count, chips] = ['input', '.sel', '.count', '.chips'].map(s => root.querySelector(s));
  function draw() {
    const q = search.value.trim().toLowerCase();
    const all = [...new Set(list)].map(n => ({ n })).concat(custom ? S.custom.map(n => ({ n, c: 1 })) : []);
    chips.innerHTML = all.filter(x => x.n.toLowerCase().includes(q)).map(x => `<span class="chip${S[key].includes(x.n) ? ' on' : ''}"><button data-n="${esc(x.n)}" aria-pressed="${S[key].includes(x.n)}">${esc(x.n)}</button>${x.c ? `<button class="rm" data-rm="${esc(x.n)}" aria-label="Remove custom mood ${esc(x.n)}">×</button>` : ''}</span>`).join('') || '<p class="empty">No matches. Try another word.</p>';
    sel.innerHTML = S[key].map(n => `<button class="tag" data-un="${esc(n)}" aria-label="Remove ${esc(n)}">${esc(n)} ×</button>`).join('') || '<span class="empty">Nothing selected yet.</span>';
    count.textContent = `${S[key].length}/${MAX} selected`;
  }
  const upd = () => { save(); draw(); render(); };
  search.oninput = draw;
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const { n, un, rm } = b.dataset;
    if (n) {
      if (S[key].includes(n)) S[key] = S[key].filter(x => x !== n);
      else if (S[key].length >= MAX) return toast(`You can pick up to ${MAX}. Remove one first.`);
      else S[key].push(n);
      upd();
    } else if (un) { S[key] = S[key].filter(x => x !== un); upd(); }
    else if (rm) { S.custom = S.custom.filter(x => x !== rm); S.moods = S.moods.filter(x => x !== rm); upd(); }
    else if (custom && b.classList.contains('btn')) addCustom();
  });
  function addCustom() {
    const inp = root.querySelector('#cu'), v = norm(inp.value);
    if (!v) return toast('Type a mood first.');
    const k = v.toLowerCase();
    if (list.some(x => x.toLowerCase() === k) || S.custom.some(x => x.toLowerCase() === k)) return toast(`"${v}" already exists.`);
    S.custom.push(v); inp.value = ''; upd(); toast(`Added "${v}". Tap it to select.`);
  }
  if (custom) root.querySelector('#cu').onkeydown = e => { if (e.key === 'Enter') addCustom(); };
  draw();
}

/* ---------- Profile ---------- */
$('#upBtn').onclick = () => $('#file').click();
$('#file').onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  if (!f.type.startsWith('image/')) return toast('Please choose an image file.');
  const r = new FileReader();
  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const cv = document.createElement('canvas'); cv.width = cv.height = 95;
      const s = Math.min(im.width, im.height), x = (im.width - s) / 2, y = (im.height - s) / 2;
      cv.getContext('2d').drawImage(im, x, y, s, s, 0, 0, 95, 95);
      S.img = cv.toDataURL('image/png'); save(); syncImg(); render();
    };
    im.onerror = () => toast('That image could not be read.');
    im.src = r.result;
  };
  r.readAsDataURL(f); e.target.value = '';
};
$('#upRm').onclick = () => { S.img = ''; save(); syncImg(); render(); };
function syncImg() { $('#upBtn').textContent = S.img ? 'replace image' : 'upload image'; $('#upRm').hidden = !S.img; }

$('#ig').oninput = e => {
  const v = e.target.value.replace(/^@/, '').trim(), m = $('#igMsg');
  if (!v) { S.ig = ''; m.textContent = ''; }
  else if (/^[A-Za-z0-9._]{1,30}$/.test(v) && !v.endsWith('.')) { S.ig = v; m.className = 'hint'; m.innerHTML = `<a href="https://instagram.com/${encodeURIComponent(v)}" target="_blank" rel="noopener" style="color:#c8f52f">Open @${esc(v)} on Instagram</a>`; }
  else { m.className = 'hint err'; m.textContent = 'Use letters, numbers, periods and underscores only (max 30).'; return; }
  save(); render();
};
$('#who').oninput = e => { S.who = e.target.value; save(); render(); };
$('#msg').oninput = e => { S.msg = e.target.value.slice(0, 250); $('#msgCt').textContent = `${S.msg.length}/250`; save(); render(); };
$('#msgClr').onclick = () => { S.msg = ''; $('#msg').value = ''; $('#msgCt').textContent = '0/250'; save(); render(); };

/* ---------- Lyrics search & clipping ---------- */
let st, rid = 0, songs = [], cur = null, lines = [], sel = new Set(), anchor = null;
$('#q').oninput = e => { clearTimeout(st); st = setTimeout(() => search(e.target.value.trim()), 400); };
async function search(q) {
  const box = $('#results'), id = ++rid;
  if (q.length < 2) { box.innerHTML = ''; return; }
  box.innerHTML = '<p class="empty">Searching…</p>';
  try {
    const r = await fetch('https://api.lyrics.ovh/suggest/' + encodeURIComponent(q));
    if (!r.ok) throw 0;
    const d = ((await r.json()).data || []).slice(0, 8);
    if (id !== rid) return;
    songs = d;
    box.innerHTML = d.length ? d.map((s, i) => `<button class="res" data-i="${i}">${esc(s.title)}<small>${esc(s.artist.name)}</small></button>`).join('') : '<p class="empty">No songs found. Try a different title or artist.</p>';
  } catch { if (id === rid) box.innerHTML = '<p class="empty err">Could not reach the lyrics service. Check your connection and try again.</p>'; }
}
$('#results').onclick = async e => {
  const b = e.target.closest('.res'); if (!b) return;
  const s = songs[b.dataset.i]; cur = { title: s.title, artist: s.artist.name };
  const box = $('#lyricsBox'); box.hidden = false; sel.clear(); anchor = null; lines = [];
  $('#lyHead').innerHTML = `${esc(cur.title)}<small>${esc(cur.artist)}</small>`;
  $('#lyLines').innerHTML = '<p class="empty">Loading lyrics…</p>'; syncSel();
  try {
    const r = await fetch(`https://api.lyrics.ovh/v1/${encodeURIComponent(cur.artist)}/${encodeURIComponent(cur.title)}`);
    const d = await r.json();
    if (!r.ok || !d.lyrics) throw 0;
    lines = d.lyrics.split(/\r?\n/).map(norm).filter(Boolean);
    if (/^paroles de/i.test(lines[0])) lines.shift();
    $('#lyLines').innerHTML = lines.map((l, i) => `<button class="line" data-i="${i}" aria-pressed="false">${esc(l)}</button>`).join('');
  } catch { $('#lyLines').innerHTML = '<p class="empty err">Lyrics for this song are not available. Pick another result.</p>'; }
};
$('#lyLines').onclick = e => {
  const b = e.target.closest('.line'); if (!b) return;
  const i = +b.dataset.i;
  if (e.shiftKey && anchor !== null) { const [a, z] = [Math.min(anchor, i), Math.max(anchor, i)]; for (let k = a; k <= z; k++) sel.add(k); }
  else { sel.has(i) ? sel.delete(i) : sel.add(i); anchor = i; }
  syncSel();
};
function syncSel() {
  document.querySelectorAll('.line').forEach(b => { const on = sel.has(+b.dataset.i); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  $('#clipSave').disabled = !sel.size;
}
$('#clipClear').onclick = () => { sel.clear(); anchor = null; syncSel(); };
$('#clipSave').onclick = () => {
  const id = Date.now().toString(36);
  S.clips.push({ id, ...cur, lines: [...sel].sort((a, b) => a - b).map(i => lines[i]) });
  S.active = id; save(); sel.clear(); syncSel(); drawClips(); render(); toast('Lyrics saved to your card.');
};
let editing = null;
function drawClips() {
  $('#clips').innerHTML = S.clips.map(c => `<div class="clip${c.id === S.active ? ' act' : ''}" data-id="${c.id}"><b>${esc(c.title)}</b> · ${esc(c.artist)}` +
    (editing === c.id ? `<textarea class="in" rows="4">${esc(c.lines.join('\n'))}</textarea><div class="row"><button class="btn solid" data-a="ok">Save</button><button class="btn" data-a="no">Cancel</button></div>`
      : `<pre>${esc(c.lines.join('\n'))}</pre><div class="row"><button class="btn" data-a="use" ${c.id === S.active ? 'disabled' : ''}>${c.id === S.active ? 'On card' : 'Use on card'}</button><button class="btn" data-a="edit">Edit</button><button class="btn" data-a="del">Delete</button></div>`) + '</div>').join('');
}
$('#clips').onclick = e => {
  const b = e.target.closest('button'), p = e.target.closest('.clip'); if (!b || !p) return;
  const c = S.clips.find(x => x.id === p.dataset.id), a = b.dataset.a;
  if (a === 'use') S.active = c.id;
  else if (a === 'edit') editing = c.id;
  else if (a === 'no') editing = null;
  else if (a === 'ok') { const l = p.querySelector('textarea').value.split('\n').map(norm).filter(Boolean); if (!l.length) return toast('Add at least one line, or delete the clip.'); c.lines = l; editing = null; }
  else if (a === 'del') { S.clips = S.clips.filter(x => x !== c); if (S.active === c.id) S.active = S.clips.length ? S.clips[S.clips.length - 1].id : null; }
  save(); drawClips(); render();
};

/* ---------- Export ---------- */
$('#dl').onclick = async () => {
  if (!window.html2canvas) return toast('Export library did not load. Check your internet connection and reload.');
  const b = $('#dl'), c = $('#card'), old = c.style.transform, label = b.querySelector('span');
  b.disabled = true; b.classList.add('busy'); label.textContent = 'Preparing…'; c.style.transform = 'none';
  try {
    await document.fonts.ready;
    const cv = await html2canvas(c, { scale: 3, backgroundColor: '#000', useCORS: true, logging: false });
    const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
    if (!blob) throw 0;
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'heartnotes-wrapper.png';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    toast('Your HeartNotes image is ready.');
  } catch { toast('Export failed. Serve the folder over http://localhost and try again.'); }
  finally { c.style.transform = old; b.disabled = false; b.classList.remove('busy'); label.textContent = 'Download PNG'; }
};

/* ---------- Init ---------- */
$('#ig').value = S.ig ? '@' + S.ig : ''; $('#who').value = S.who; $('#msg').value = S.msg; $('#msgCt').textContent = `${S.msg.length}/250`;
picker($('#moodPick'), 'moods', 'mood', moods, true);
syncImg(); drawClips(); render();
document.fonts && document.fonts.ready.then(fit);
