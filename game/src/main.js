// The Ninth Bell — a one-room escape game. Click to search, zoom panels
// for the dials and keypad, inventory along the bottom, H for a hint.
import { drawRoom, drawKeyIcon, W, H } from './room-art.js';
import { freshState, give, hintFor, HOTSPOTS, DIAL_CODE, KEYPAD_CODE } from './puzzles.js';
import { wakeAudio, sfx } from './audio.js';

const canvas = document.getElementById('room');
const g = canvas.getContext('2d');
const status = document.getElementById('status');
let s = freshState();
let hover = null, mouse = { x: 0, y: 0 };
const shot = new URLSearchParams(location.search).get('shot');

function say(msg) { s.message = msg; status.textContent = msg; }
function progress(msg) { s.lastProgress = performance.now(); say(msg); }

function act(id) {
  if (s.escaped) return;
  s.moves++;
  switch (id) {
    case 'window': say('Rain, sea, and no causeway until dawn. The only way out is the chained door.'); break;
    case 'painting': s.panel = 'painting'; sfx.click(); break;
    case 'clock': case 'calendar': s.panel = 'clock'; sfx.click(); break;
    case 'desk': say('Tide log, cold tea, charts of a drowned road. Nothing that opens a chain.'); break;
    case 'rope':
      s.bells++; sfx.bell();
      say(s.bells >= 9 ? 'Nine. The whole harbour heard that. The chain, though, is unmoved.'
                       : `You haul the rope — bell ${s.bells} rolls over the water. It solves nothing, beautifully.`);
      break;
    case 'rug':
      if (!s.rugSearched) {
        s.rugSearched = true; s.hasScrewdriver = true;
        give(s, 'screwdriver', 'brass screwdriver'); sfx.pickup();
        progress('Under the rug: a brass screwdriver, hidden like a spare conscience.');
      } else say('Just floorboards and old salt now.');
      break;
    case 'vent':
      if (!s.ventOpen) {
        if (!s.hasScrewdriver) { say('Four brass screws. Fingernails will not do it.'); sfx.deny(); }
        else {
          s.ventOpen = true; sfx.unlock();
          progress('The screws turn sweetly. Inside the vent: a folded note.');
        }
      } else if (!s.hasNote) {
        s.hasNote = true; give(s, 'note', 'keeper’s note'); sfx.pickup(); s.panel = 'note';
        progress('You take the keeper’s note from the vent.');
      } else say('The vent is empty but for dust and a draught.');
      break;
    case 'drawer':
      if (!s.drawerOpen) { s.panel = 'dials'; sfx.click(); }
      else if (!s.hasOil) {
        s.hasOil = true; s.hasLog = true;
        give(s, 'oil', 'oil can'); give(s, 'log', 'torn log page'); sfx.pickup(); s.panel = 'log';
        progress('Inside: an oil can and a torn page of the keeper’s log.');
      } else say('The drawer is empty. The dials sit at ' + DIAL_CODE.join('-') + ', smug.');
      break;
    case 'safe':
      if (!s.safeOpen) { s.panel = 'keypad'; sfx.click(); }
      else if (!s.hasKey) {
        s.hasKey = true; give(s, 'key', 'iron door key'); sfx.pickup();
        progress('The iron door key, heavy as a promise.');
      } else say('An empty safe. It kept its secret well.');
      break;
    case 'door':
      if (!s.chainOiled) {
        if (s.hasOil) {
          s.chainOiled = true; sfx.creak();
          progress('Oil works into the rust. The padlock shackle sighs and moves — now the key.');
        } else { say('Rusted solid. Even with a key, this chain would laugh at you.'); sfx.deny(); }
      } else if (!s.hasKey) say('Oiled and ready, but you have no key for the padlock.');
      else {
        s.escaped = true; sfx.win();
        progress('The key turns. Cold dawn air, wet stone, and the ninth bell behind you. You are out!');
      }
      break;
  }
}

// ---------- zoom panels ----------
function panelBox(w = 560, h = 430) {
  g.fillStyle = 'rgba(5,8,13,.72)'; g.fillRect(0, 0, W, H);
  const x = (W - w) / 2, y = (H - h) / 2 - 20;
  g.fillStyle = '#1e2634'; g.strokeStyle = '#c9a24b'; g.lineWidth = 3;
  g.beginPath(); g.roundRect(x, y, w, h, 16); g.fill(); g.stroke();
  return { x, y, w, h };
}
function ptext(str, x, y, size, color = '#e8dcc0', align = 'center', bold = false) {
  g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle';
  g.font = `${bold ? 'bold ' : ''}${size}px Georgia, serif`; g.fillText(str, x, y);
}
const panelButtons = [];
function button(x, y, w, h, label, fn, fill = '#2c3a4e') {
  g.fillStyle = fill; g.strokeStyle = '#c9a24b'; g.lineWidth = 2;
  g.beginPath(); g.roundRect(x, y, w, h, 10); g.fill(); g.stroke();
  ptext(label, x + w / 2, y + h / 2 + 1, 22, '#f4ead2', 'center', true);
  panelButtons.push({ x, y, w, h, fn });
}

function drawPanel() {
  panelButtons.length = 0;
  if (!s.panel) return;
  if (s.panel === 'painting') {
    const b = panelBox(640, 470);
    ptext('The Three Bells', W / 2, b.y + 48, 34, '#ffd98a', 'center', true);
    // enlarged bells with their gulls, the clue in plain sight
    [[-190, 3], [0, 1], [190, 4]].forEach(([off, gulls]) => {
      const cx = W / 2 + off, cy = b.y + 240;
      g.fillStyle = '#c9a24b';
      g.beginPath();
      g.moveTo(cx - 62, cy + 62); g.quadraticCurveTo(cx - 54, cy - 62, cx, cy - 80);
      g.quadraticCurveTo(cx + 54, cy - 62, cx + 62, cy + 62);
      g.lineTo(cx + 76, cy + 84); g.lineTo(cx - 76, cy + 84); g.closePath(); g.fill();
      g.fillStyle = '#8f712c'; g.fillRect(cx - 76, cy + 68, 152, 14);
      g.strokeStyle = '#f2ecd8'; g.lineWidth = 5; g.lineCap = 'round';
      for (let i = 0; i < gulls; i++) {
        const gx = cx - (gulls - 1) * 26 + i * 52, gy = b.y + 122;
        g.beginPath(); g.moveTo(gx - 19, gy); g.quadraticCurveTo(gx - 7, gy - 14, gx, gy);
        g.quadraticCurveTo(gx + 7, gy - 14, gx + 19, gy); g.stroke();
      }
    });
    ptext('“count what flies over each bell”', W / 2, b.y + 372, 24);
    ptext('someone painted this for the next keeper', W / 2, b.y + 404, 18, '#9fb0c4');
  } else if (s.panel === 'note' || s.panel === 'log') {
    const b = panelBox(600, 400);
    g.fillStyle = '#e8dcc0'; g.beginPath(); g.roundRect(b.x + 40, b.y + 36, b.w - 80, b.h - 120, 6); g.fill();
    const lines = s.panel === 'note'
      ? ['Keeper — if the tide has you,', 'the drawer remembers the painting.', '', 'Count what flies over each bell,', 'left to right, and turn the dials.', '', '— M.']
      : ['…safe code is the hour the storm', 'stopped the clock, then the day', 'I circled red. Six digits, no mercy.', '', 'Oil the chain before the key,', 'or the rust will keep you. — M.'];
    lines.forEach((ln, i) => ptext(ln, W / 2, b.y + 92 + i * 38, 25, '#2b2b33'));
    ptext(s.panel === 'note' ? 'keeper’s note' : 'torn log page', W / 2, b.y + b.h - 44, 18, '#9fb0c4');
  } else if (s.panel === 'clock') {
    const b = panelBox(600, 400);
    ptext('The storm stopped everything', W / 2, b.y + 54, 30, '#ffd98a', 'center', true);
    ptext('11 : 58', W / 2 - 130, b.y + 170, 72, '#f4ead2', 'center', true);
    ptext('the clock', W / 2 - 130, b.y + 228, 20, '#9fb0c4');
    g.strokeStyle = '#b3402f'; g.lineWidth = 5;
    g.beginPath(); g.ellipse(W / 2 + 140, b.y + 170, 86, 72, -0.08, 0, 7); g.stroke();
    ptext('23', W / 2 + 140, b.y + 170, 72, '#f4ead2', 'center', true);
    ptext('circled on the calendar', W / 2 + 140, b.y + 268, 20, '#9fb0c4');
    ptext('the last ferry never came', W / 2, b.y + 330, 20, '#c8b98f');
  } else if (s.panel === 'dials') {
    const b = panelBox(600, 430);
    ptext('The dial drawer', W / 2, b.y + 52, 32, '#ffd98a', 'center', true);
    ptext('three brass dials — click + / − or press 1 2 3', W / 2, b.y + 88, 19, '#9fb0c4');
    s.dials.forEach((d, i) => {
      const cx = W / 2 - 150 + i * 150, cy = b.y + 222;
      g.fillStyle = '#141a23'; g.strokeStyle = '#c9a24b'; g.lineWidth = 4;
      g.beginPath(); g.arc(cx, cy, 56, 0, 7); g.fill(); g.stroke();
      ptext(String(d), cx, cy + 2, 58, '#ffd98a', 'center', true);
      button(cx - 34, cy - 118, 68, 44, '+', () => turnDial(i, 1));
      button(cx - 34, cy + 74, 68, 44, '−', () => turnDial(i, -1));
    });
    button(W / 2 - 110, b.y + b.h - 72, 220, 52, 'TRY THE DRAWER', tryDrawer, '#3d5a3a');
  } else if (s.panel === 'keypad') {
    const b = panelBox(520, 560);
    ptext('The keypad safe', W / 2, b.y + 48, 32, '#ffd98a', 'center', true);
    g.fillStyle = '#0e2a22'; g.strokeStyle = '#2e6f6a'; g.lineWidth = 3;
    g.beginPath(); g.roundRect(W / 2 - 150, b.y + 82, 300, 62, 10); g.fill(); g.stroke();
    g.fillStyle = '#7fe8b0'; g.textAlign = 'center'; g.font = 'bold 40px monospace';
    g.fillText(s.keypad.padEnd(6, '·'), W / 2, b.y + 116);
    '123456789C0⌫'.split('').forEach((k, i) => {
      const cx = W / 2 - 132 + (i % 3) * 132, cy = b.y + 172 + Math.floor(i / 3) * 82;
      button(cx - 52, cy, 104, 66, k, () => pressKey(k), k === 'C' ? '#5a3436' : '#2c3a4e');
    });
    ptext('six digits — or type them', W / 2, b.y + b.h - 30, 18, '#9fb0c4');
  }
  button(W - 92, 26, 64, 48, '✕', () => { s.panel = null; sfx.click(); }, '#5a3436');
}

function turnDial(i, d) {
  s.dials[i] = (s.dials[i] + d + 10) % 10; sfx.dial(); s.moves++;
}
function tryDrawer() {
  s.moves++;
  if (s.dials.join() === DIAL_CODE.join()) {
    s.drawerOpen = true; s.panel = null; sfx.unlock();
    progress('Click — the drawer slides open. An oil can, and a torn log page.');
  } else { sfx.deny(); say('The dials turn, the drawer does not. The painting knows.'); s.panel = null; }
}
function pressKey(k) {
  s.moves++;
  if (k === 'C') { s.keypad = ''; sfx.click(); return; }
  if (k === '⌫') { s.keypad = s.keypad.slice(0, -1); sfx.click(); return; }
  if (s.keypad.length >= 6) return;
  s.keypad += k; sfx.keypad();
  if (s.keypad.length === 6) {
    if (s.keypad === KEYPAD_CODE) {
      s.safeOpen = true; s.panel = null; sfx.unlock();
      progress('The safe swings open on the iron key.');
    } else {
      sfx.deny(); say('A flat buzz. Six wrong digits — clock and calendar, keeper.');
      s.keypad = ''; s.panel = null;
    }
  }
}

// ---------- HUD: title, message, inventory ----------
function drawHud(t) {
  g.fillStyle = 'rgba(10,14,20,.82)'; g.fillRect(0, 0, W, 54);
  ptext('THE NINTH BELL', 24, 28, 26, '#ffd98a', 'left', true);
  ptext('escape the bell keeper’s room before dawn', 252, 29, 17, '#9fb0c4', 'left');
  const secs = Math.floor((performance.now() - s.startedAt) / 1000);
  const clock = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
  ptext(`${clock}   ·   ${s.moves} moves   ·   H = hint`, W - 24, 28, 18, '#c8d4e4', 'right');
  // message ribbon
  g.fillStyle = 'rgba(10,14,20,.88)';
  g.beginPath(); g.roundRect(190, 656, 900, 46, 12); g.fill();
  g.strokeStyle = 'rgba(201,162,75,.6)'; g.lineWidth = 2; g.stroke();
  ptext(s.message, W / 2, 680, 20, '#f4ead2');
  // inventory bar
  g.fillStyle = 'rgba(10,14,20,.92)'; g.fillRect(0, 712, W, 88);
  g.strokeStyle = '#c9a24b'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(0, 712); g.lineTo(W, 712); g.stroke();
  ptext('INVENTORY', 24, 738, 16, '#c9a24b', 'left', true);
  if (!s.inventory.length) ptext('empty pockets — search the room', 24, 770, 18, '#7d8aa0', 'left');
  s.inventory.forEach((item, i) => {
    const x = 170 + i * 212, y = 726;
    g.fillStyle = '#232e3f'; g.strokeStyle = '#54657e'; g.lineWidth = 2;
    g.beginPath(); g.roundRect(x, y, 198, 60, 10); g.fill(); g.stroke();
    drawItemIcon(item.id, x + 34, y + 30);
    ptext(item.label, x + 64, y + 31, 17, '#f4ead2', 'left');
  });
  // stalled? offer the hint glow
  if (!s.escaped && performance.now() - s.lastProgress > 45000)
    ptext('stuck? press H for a hint', W - 24, 756, 18, `rgba(255,217,138,${0.55 + Math.sin(t / 300) * 0.35})`, 'right');
  if (s.escaped) {
    g.fillStyle = 'rgba(8,10,14,.55)'; g.fillRect(0, 54, W, 602);
    ptext('YOU ARE OUT', W / 2, 300, 84, '#ffe9b8', 'center', true);
    const secs2 = Math.floor((performance.now() - s.startedAt) / 1000);
    ptext(`escaped in ${Math.floor(secs2 / 60)}m ${secs2 % 60}s · ${s.moves} moves · ${s.hints} hints`, W / 2, 368, 26, '#f4ead2');
    ptext('click anywhere to play again', W / 2, 420, 20, '#c8d4e4');
  }
}
function drawItemIcon(id, x, y) {
  g.save(); g.translate(x, y);
  if (id === 'key') { g.translate(-4, 0); drawKeyIcon(g, 0, 0, 0.9); }
  else if (id === 'screwdriver') {
    g.strokeStyle = '#c9a24b'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(-18, 14); g.lineTo(8, -12); g.stroke();
    g.fillStyle = '#b3402f'; g.beginPath(); g.roundRect(-26, 8, 18, 12, 5); g.fill();
  } else if (id === 'oil') {
    g.fillStyle = '#2e6f6a'; g.beginPath(); g.roundRect(-13, -6, 26, 24, 5); g.fill();
    g.strokeStyle = '#c9a24b'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(4, -6); g.lineTo(20, -22); g.stroke();
  } else { // note / log paper
    g.fillStyle = '#e8dcc0'; g.beginPath(); g.roundRect(-14, -19, 28, 38, 3); g.fill();
    g.strokeStyle = '#8a7c5c'; g.lineWidth = 2;
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-9, -10 + i * 8); g.lineTo(9, -10 + i * 8); g.stroke(); }
  }
  g.restore();
}

// ---------- input ----------
function toRoom(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
}
canvas.addEventListener('pointermove', e => {
  mouse = toRoom(e);
  hover = s.panel ? null : [...HOTSPOTS].reverse().find(h =>
    mouse.x >= h.x && mouse.x <= h.x + h.w && mouse.y >= h.y && mouse.y <= h.y + h.h) || null;
  canvas.style.cursor = hover || s.panel ? 'pointer' : 'default';
  canvas.title = hover ? hover.label : '';
});
canvas.addEventListener('pointerdown', e => {
  wakeAudio();
  const p = toRoom(e);
  if (s.escaped) { s = freshState(); say(s.message); return; }
  if (s.panel) {
    const b = [...panelButtons].reverse().find(b => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
    if (b) b.fn();
    return;
  }
  // inventory papers re-open their text
  if (p.y > 712) {
    const i = Math.floor((p.x - 170) / 212);
    const item = s.inventory[i];
    if (item && (item.id === 'note' || item.id === 'log')) { s.panel = item.id; sfx.click(); }
    else if (item) say(`The ${item.label}. It will know its moment.`);
    return;
  }
  const h = [...HOTSPOTS].reverse().find(h => p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h);
  if (h) act(h.id);
});
window.addEventListener('keydown', e => {
  wakeAudio();
  if (e.key === 'Escape') { s.panel = null; return; }
  if (e.key === 'h' || e.key === 'H') {
    if (!s.escaped) { s.hints++; say('Hint: ' + hintFor(s)); }
    return;
  }
  if (s.panel === 'keypad' && /^[0-9]$/.test(e.key)) pressKey(e.key);
  if (s.panel === 'keypad' && e.key === 'Backspace') pressKey('⌫');
  if (s.panel === 'dials' && ['1', '2', '3'].includes(e.key)) turnDial(Number(e.key) - 1, e.shiftKey ? -1 : 1);
  if (s.panel === 'dials' && e.key === 'Enter') tryDrawer();
});

// ---------- screenshot states (real game states, for the dossier) ----------
function applyShot(name) {
  if (!name) return;
  s.startedAt = performance.now() - 214000; s.moves = 23;
  if (name === 'room' || name === 'keypad' || name === 'dials' || name === 'out') {
    s.rugSearched = true; s.hasScrewdriver = true; s.ventOpen = true; s.hasNote = true;
    give(s, 'screwdriver', 'brass screwdriver'); give(s, 'note', 'keeper’s note');
  }
  if (name === 'keypad' || name === 'out') {
    s.dials = [...DIAL_CODE]; s.drawerOpen = true; s.hasOil = true; s.hasLog = true;
    give(s, 'oil', 'oil can'); give(s, 'log', 'torn log page');
  }
  if (name === 'dials') { s.dials = [3, 1, 0]; s.panel = 'dials'; }
  if (name === 'keypad') { s.keypad = '1158'; s.panel = 'keypad'; }
  if (name === 'room') say('Screwdriver and note in hand. The painting, the dials, the safe — in that order.');
  if (name === 'out') {
    s.safeOpen = true; s.hasKey = true; give(s, 'key', 'iron door key');
    s.chainOiled = true; s.escaped = true;
    say('The key turns. Cold dawn air, wet stone, and the ninth bell behind you. You are out!');
  }
}
applyShot(shot);

function frame(t) {
  g.clearRect(0, 0, W, H);
  drawRoom(g, s, t, hover);
  drawHud(t);
  drawPanel();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
