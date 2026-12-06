const W = 1170, H = 1463;
const VC = 'Prof. Shadrach Olufemi Akindele';
const CREST_URL = 'assets/run-crest.png';
const $ = id => document.getElementById(id);
const c = $('c'), x = c.getContext('2d'), S = { photo: null, logo: null };
c.width = W; c.height = H;
const HELP = $('st').textContent;

const mw = (t, ls) => [...t].reduce((a, ch) => a + x.measureText(ch).width + ls, -ls);
function T(t, px, y, ls, al) {
  const w = mw(t, ls);
  let cx = al === 'c' ? px - w / 2 : px;
  x.textAlign = 'left';
  for (const ch of t) { x.fillText(ch, cx, y); cx += x.measureText(ch).width + ls; }
}

function draw() {
  c.style.touchAction = S.photo ? 'none' : 'auto';
  x.clearRect(0, 0, W, H);
  x.fillStyle = '#575757'; x.fillRect(0, 0, W, H);
  [[.2, .2, .7, '#7a7a7a'], [.8, .3, .6, '#444444'], [.5, .6, .8, '#666666'], [.1, .8, .6, '#4a4a4a'], [.9, .85, .7, '#707070'], [.45, .1, .5, '#808080']]
    .forEach(([a, b, r, k]) => {
      const g = x.createRadialGradient(a * W, b * H, 0, a * W, b * H, r * W);
      g.addColorStop(0, k + 'cc'); g.addColorStop(1, k + '00');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
    });
  const p = S.photo;
  if (p) {
    const s = Math.max(W / p.width, H / p.height) * $('zm').value / 100, dw = p.width * s, dh = p.height * s;
    x.drawImage(p, (W - dw) / 2 + $('ox').value * W / 100, (H - dh) / 2 + $('oy').value * H / 100, dw, dh);
  } else {
    x.fillStyle = 'rgba(255,255,255,.35)'; x.font = '700 34px Montserrat'; x.textAlign = 'center';
    x.fillText('Add your photo', W / 2, 560);
  }
  if ('filter' in x) {
    x.save(); x.beginPath(); x.rect(0, 1062, W, 360); x.clip(); x.filter = 'blur(16px)'; x.drawImage(c, 0, 0); x.restore();
  }
  x.fillStyle = 'rgba(196,200,205,.62)'; x.fillRect(0, 1062, W, 360);
  if (S.logo) { const l = S.logo, s = Math.min(84 / l.width, 78 / l.height); x.drawImage(l, 52, 60, l.width * s, l.height * s); }
  x.fillStyle = '#fff'; x.font = '700 17px Montserrat';
  T("REDEEMER'S", 147, 95, .6, 'l'); T('UNIVERSITY, EDE.', 147, 113, .6, 'l');
  const m = /^(\d+)\s*(.*)$/.exec($('cv').value.trim()) || ['', '18', 'th'];
  x.font = '500 58px "Playfair Display"'; const a = x.measureText(m[1]).width;
  x.font = '500 32px "Playfair Display"'; const b = x.measureText(m[2]).width;
  const sx = 1043 - (a + b) / 2; x.textAlign = 'left';
  x.font = '500 58px "Playfair Display"'; x.fillText(m[1], sx, 102);
  x.font = '500 32px "Playfair Display"'; x.fillText(m[2], sx + a, 82);
  x.font = '700 19px Montserrat'; T('CONVOCATION', 1043, 126, 1.2, 'c'); T('CEREMONY', 1043, 144, 1.2, 'c');
  const nm = ($('nm').value.trim() || ' ').toUpperCase(), co = ($('co').value.trim() || ' ').toUpperCase(), yr = $('yr').value.trim();
  x.fillStyle = '#111'; x.font = '700 47px Tinos';
  let fs = 47, w = mw(nm, 1.5); if (w > 1030) fs = 47 * 1030 / w;
  x.font = '700 ' + fs + 'px Tinos'; T(nm, W / 2, 1138, 1.5, 'c');
  x.font = '400 27px Tinos'; T(co, W / 2, 1178, 1.5, 'c');
  x.strokeStyle = '#222'; x.fillStyle = '#222'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(400, 1196); x.lineTo(770, 1196); x.stroke();
  [400, 770].forEach(d => { x.beginPath(); x.moveTo(d, 1191); x.lineTo(d + 5, 1196); x.lineTo(d, 1201); x.lineTo(d - 5, 1196); x.fill(); });
  x.fillStyle = '#111'; x.font = '400 31px Tinos'; T('CLASS OF ' + yr, W / 2, 1238, 1.5, 'c');
  const f = $('sig').value; x.font = '100px "' + f + '"'; x.textAlign = 'center';
  const sf = Math.min(100 * 545 / x.measureText(VC).width, 92);
  x.font = sf + 'px "' + f + '"'; x.fillText(VC, W / 2, 1292);
  x.font = '700 13px Tinos'; T('VICE-CHANCELLOR', W / 2, 1331, .4, 'c');
}

let tk = 0;
async function go() {
  const k = ++tk, tx = $('nm').value + $('co').value + $('cv').value + $('yr').value + VC + '0123456789';
  await Promise.all(['700 40px Tinos', '400 30px Tinos', '700 20px Montserrat', '500 60px "Playfair Display"', '80px "' + $('sig').value + '"']
    .map(s => document.fonts.load(s, tx).catch(() => 0)));
  if (k === tk) draw();
}

function setHelp(msg) { $('st').textContent = msg || HELP; }
function clearOk() { $('ok').hidden = true; }
const bad = () => {
  $('er').textContent = 'This image format isn’t supported by your browser. Please upload a JPG or PNG.';
  $('er').hidden = false; setHelp();
};

function up(id, k) {
  $(id).onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    $('er').hidden = true; clearOk(); setHelp('Reading ' + f.name + '…');
    const r = new FileReader();
    r.onerror = bad;
    r.onload = () => {
      const i = new Image();
      i.onerror = bad;
      i.onload = () => { S[k] = i; $('er').hidden = true; setHelp(); go(); };
      i.src = r.result;
    };
    r.readAsDataURL(f);
  };
}
up('ph', 'photo'); up('lg', 'logo');

const d0 = new Image();
d0.onload = () => { if (!S.logo) { S.logo = d0; go(); } };
d0.src = CREST_URL;

document.querySelectorAll('input:not([type=file]),select').forEach(e => e.addEventListener('input', () => { clearOk(); go(); }));

const P = new Map(), dist = () => { const [a, b] = [...P.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
c.addEventListener('pointerdown', e => { if (!S.photo) return; c.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); });
c.addEventListener('pointermove', e => {
  if (!P.has(e.pointerId)) return;
  const o = P.get(e.pointerId), r = c.getBoundingClientRect();
  if (P.size === 1) {
    $('ox').value = +$('ox').value + (e.clientX - o[0]) / r.width * 100;
    $('oy').value = +$('oy').value + (e.clientY - o[1]) / r.height * 100;
    P.set(e.pointerId, [e.clientX, e.clientY]); go();
  } else if (P.size === 2) {
    const d = dist(); P.set(e.pointerId, [e.clientX, e.clientY]); const d1 = dist();
    if (d) $('zm').value = +$('zm').value * d1 / d; go();
  }
});
const pu = e => P.delete(e.pointerId);
c.addEventListener('pointerup', pu); c.addEventListener('pointercancel', pu);
c.addEventListener('wheel', e => {
  if (!S.photo) return; e.preventDefault();
  $('zm').value = +$('zm').value * (e.deltaY < 0 ? 1.05 : .95); go();
}, { passive: false });

$('dl').onclick = () => {
  const btn = $('dl'), n = ($('nm').value || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'poster';
  const file = n + '-convocation-poster.png';
  clearOk(); btn.disabled = true; btn.classList.add('busy'); $('dlt').textContent = 'Preparing PNG…';
  setHelp('Rendering at ' + W + ' × ' + H + ' px. Controls are disabled until the file is ready.');
  const done = () => { btn.disabled = false; btn.classList.remove('busy'); $('dlt').textContent = 'Download PNG'; setHelp(); };
  c.toBlob(b => {
    if (!b) { done(); $('er').textContent = 'The poster could not be created. Try again.'; $('er').hidden = false; return; }
    const u = URL.createObjectURL(b), a = document.createElement('a');
    a.href = u; a.download = file; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1500);
    done(); $('ok').textContent = 'Poster downloaded: ' + file; $('ok').hidden = false;
  }, 'image/png');
};

go(); document.fonts.ready.then(go);
[...$('sig').options].forEach(o => document.fonts.load('80px "' + o.value + '"', VC).catch(() => 0));
