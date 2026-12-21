// The bell keeper's room, painted fresh every frame on one canvas:
// stone wall, storm window, painting, clock, calendar, desk, safe,
// dial drawer, vent, rug and the chained door. One room, one frame.

export const W = 1280, H = 800;

const C = {
  stone: '#3a4152', stoneD: '#2c3242', mortar: '#232936', floor: '#4a3826', floorD: '#382a1c',
  wood: '#6b4a2c', woodD: '#4e3420', brass: '#c9a24b', brassD: '#8f712c', iron: '#59616e',
  paper: '#e8dcc0', ink: '#2b2b33', red: '#b3402f', teal: '#2e6f6a', glow: '#ffd98a',
};

function rr(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function box(g, x, y, w, h, fill, stroke) {
  g.fillStyle = fill; g.fillRect(x, y, w, h);
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = 2; g.strokeRect(x, y, w, h); }
}
function text(g, s, x, y, size, color, align = 'center', font = 'Georgia, serif', bold = false) {
  g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle';
  g.font = `${bold ? 'bold ' : ''}${size}px ${font}`; g.fillText(s, x, y);
}

function drawWall(g) {
  const grad = g.createLinearGradient(0, 0, 0, 640);
  grad.addColorStop(0, '#454e63'); grad.addColorStop(1, C.stoneD);
  g.fillStyle = grad; g.fillRect(0, 0, W, 640);
  g.strokeStyle = 'rgba(20,24,34,.55)'; g.lineWidth = 2;
  for (let y = 64; y < 640; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  for (let row = 0; row < 10; row++)
    for (let x = (row % 2) * 90; x < W; x += 180) {
      g.beginPath(); g.moveTo(x, row * 64); g.lineTo(x, row * 64 + 64); g.stroke();
    }
  // floorboards in perspective
  g.fillStyle = C.floor; g.fillRect(0, 640, W, 160);
  g.strokeStyle = 'rgba(0,0,0,.4)';
  for (let i = -6; i < 16; i++) { g.beginPath(); g.moveTo(i * 130, 800); g.lineTo(640 + (i * 130 - 640) * 0.55, 640); g.stroke(); }
  for (const y of [672, 712, 762]) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  box(g, 0, 632, W, 10, '#1d222e');
}

function drawWindow(g, t) {
  const x = 70, y = 70, w = 250, h = 340;
  g.save();
  g.beginPath();
  g.moveTo(x, y + h); g.lineTo(x, y + 90); g.quadraticCurveTo(x + w / 2, y - 70, x + w, y + 90);
  g.lineTo(x + w, y + h); g.closePath(); g.clip();
  const sky = g.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#101c2e'); sky.addColorStop(0.62, '#1d3550'); sky.addColorStop(1, '#27506b');
  g.fillStyle = sky; g.fillRect(x, y - 40, w, h + 40);
  // moon + sea
  g.fillStyle = '#e9e4cf'; g.beginPath(); g.arc(x + 185, y + 66, 26, 0, 7); g.fill();
  g.fillStyle = '#16283e'; g.beginPath(); g.arc(x + 172, y + 58, 24, 0, 7); g.fill();
  g.fillStyle = '#17394f'; g.fillRect(x, y + 250, w, 90);
  g.strokeStyle = 'rgba(190,220,240,.5)'; g.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const wy = y + 262 + i * 9, off = Math.sin(t / 700 + i * 1.7) * 14;
    g.beginPath();
    for (let px = 0; px <= w; px += 16) g.lineTo(x + px, wy + Math.sin(px / 26 + t / 480 + i) * 2.4);
    g.stroke();
  }
  // rain streaks
  g.strokeStyle = 'rgba(200,225,250,.55)'; g.lineWidth = 1.6;
  for (let i = 0; i < 46; i++) {
    const rx = x + ((i * 67 + t * 0.32) % (w + 40)) - 20;
    const ry = y + ((i * 113 + t * 0.55) % (h + 30)) - 15;
    g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx - 5, ry + 17); g.stroke();
  }
  g.restore();
  g.strokeStyle = C.woodD; g.lineWidth = 12;
  g.beginPath();
  g.moveTo(x, y + h); g.lineTo(x, y + 90); g.quadraticCurveTo(x + w / 2, y - 70, x + w, y + 90);
  g.lineTo(x + w, y + h); g.stroke();
  g.lineWidth = 7;
  g.beginPath(); g.moveTo(x + w / 2, y + 8); g.lineTo(x + w / 2, y + h); g.stroke();
  g.beginPath(); g.moveTo(x, y + 190); g.lineTo(x + w, y + 190); g.stroke();
  box(g, x - 14, y + h, w + 28, 14, C.woodD);
  text(g, 'the tide is over the causeway', x + w / 2, y + h + 32, 15, 'rgba(232,220,192,.75)');
}

function drawPainting(g) {
  const x = 392, y = 84, w = 300, h = 210;
  box(g, x - 12, y - 12, w + 24, h + 24, '#7a5a26', '#4e3a14');
  box(g, x, y, w, h, '#1c2b3a');
  // three painted bells, each with its count of white gulls — the dial clue
  const bells = [[70, 0.82, 3], [150, 1.12, 1], [230, 0.95, 4]];
  for (const [bx, s, gulls] of bells) {
    g.save(); g.translate(x + bx, y + 118); g.scale(s, s);
    g.fillStyle = C.brass;
    g.beginPath();
    g.moveTo(-34, 34); g.quadraticCurveTo(-30, -34, 0, -44); g.quadraticCurveTo(30, -34, 34, 34);
    g.lineTo(42, 46); g.lineTo(-42, 46); g.closePath(); g.fill();
    g.fillStyle = C.brassD; g.fillRect(-42, 38, 84, 8);
    g.fillStyle = '#5d4a1c'; g.beginPath(); g.arc(0, 56, 9, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,240,200,.55)'; g.fillRect(-22, -30, 9, 62);
    g.restore();
    g.strokeStyle = '#f2ecd8'; g.lineWidth = 3; g.lineCap = 'round';
    for (let i = 0; i < gulls; i++) {
      const gx = x + bx - (gulls - 1) * 15 + i * 30, gy = y + 34;
      g.beginPath(); g.moveTo(gx - 11, gy); g.quadraticCurveTo(gx - 4, gy - 8, gx, gy);
      g.quadraticCurveTo(gx + 4, gy - 8, gx + 11, gy); g.stroke();
    }
  }
  g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(x + 20, y + 66); g.lineTo(x + w - 20, y + 66); g.stroke();
  text(g, '“count what flies over each bell”', x + w / 2, y + h + 34, 16, 'rgba(232,220,192,.8)');
}

function drawClockCalendar(g) {
  // stopped clock: 11:58
  const cx = 812, cy = 150;
  g.fillStyle = C.woodD; g.beginPath(); g.arc(cx, cy, 74, 0, 7); g.fill();
  g.fillStyle = C.paper; g.beginPath(); g.arc(cx, cy, 62, 0, 7); g.fill();
  g.strokeStyle = C.ink; g.lineWidth = 3;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    g.beginPath();
    g.moveTo(cx + Math.sin(a) * 50, cy - Math.cos(a) * 50);
    g.lineTo(cx + Math.sin(a) * 58, cy - Math.cos(a) * 58); g.stroke();
  }
  const hand = (a, len, wdt) => {
    g.lineWidth = wdt; g.beginPath(); g.moveTo(cx, cy);
    g.lineTo(cx + Math.sin(a) * len, cy - Math.cos(a) * len); g.stroke();
  };
  hand((11 + 58 / 60) / 12 * Math.PI * 2, 34, 7);   // hour, just shy of twelve
  hand(58 / 60 * Math.PI * 2, 50, 5);               // minute on 58
  g.fillStyle = C.red; g.beginPath(); g.arc(cx, cy, 6, 0, 7); g.fill();
  text(g, 'stopped in the storm', cx, cy + 96, 15, 'rgba(232,220,192,.75)');
  // calendar, the 23rd circled red
  const x = 920, y = 84, w = 150, h = 170;
  box(g, x, y, w, h, C.paper, '#9a8c6c');
  box(g, x, y, w, 34, C.red);
  text(g, 'NOVEMBER', x + w / 2, y + 18, 19, '#fff', 'center', 'Georgia, serif', true);
  text(g, '23', x + w / 2, y + 92, 64, C.ink, 'center', 'Georgia, serif', true);
  g.strokeStyle = C.red; g.lineWidth = 4;
  g.beginPath(); g.ellipse(x + w / 2, y + 92, 52, 44, -0.08, 0, 7); g.stroke();
  text(g, 'last ferry', x + w / 2, y + 148, 16, C.red);
}

function drawDesk(g, s) {
  const x = 360, y = 452;
  box(g, x, y, 430, 22, C.wood, C.woodD);
  box(g, x + 16, y + 22, 26, 150, C.woodD); box(g, x + 388, y + 22, 26, 150, C.woodD);
  // lantern with flickering halo
  const lx = x + 52, ly = y - 58;
  const flick = 0.9 + Math.sin(performance.now() / 90) * 0.05 + Math.sin(performance.now() / 37) * 0.04;
  const halo = g.createRadialGradient(lx, ly, 6, lx, ly, 230 * flick);
  halo.addColorStop(0, 'rgba(255,205,120,.42)'); halo.addColorStop(1, 'rgba(255,205,120,0)');
  g.fillStyle = halo; g.fillRect(lx - 240, ly - 240, 480, 480);
  g.strokeStyle = C.brassD; g.lineWidth = 4;
  g.beginPath(); g.arc(lx, ly - 52, 13, Math.PI, 0); g.stroke();
  box(g, lx - 26, ly - 42, 52, 10, C.brassD);
  box(g, lx - 22, ly - 32, 44, 62, 'rgba(255,214,140,.28)', C.brassD);
  g.fillStyle = C.glow; g.beginPath(); g.ellipse(lx, ly, 11, 19 * flick, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(143,113,44,.8)'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(lx - 22, ly - 32); g.lineTo(lx + 22, ly + 30);
  g.moveTo(lx + 22, ly - 32); g.lineTo(lx - 22, ly + 30); g.stroke();
  box(g, lx - 28, ly + 30, 56, 9, C.brassD);
  // tide log, mug, scattered charts
  box(g, x + 150, y - 16, 120, 16, '#31435c', '#1d2a3c');
  box(g, x + 158, y - 24, 104, 10, C.paper);
  text(g, 'TIDE LOG', x + 210, y - 8, 13, '#d9cfae', 'center', 'Georgia, serif', true);
  box(g, x + 300, y - 30, 34, 30, C.teal, '#1e4a46');
  g.strokeStyle = C.teal; g.lineWidth = 5;
  g.beginPath(); g.arc(x + 342, y - 15, 10, -1.2, 1.2); g.stroke();
  g.save(); g.translate(x + 368, y - 6); g.rotate(-0.16);
  box(g, -42, -26, 84, 52, C.paper, '#b3a582');
  g.strokeStyle = '#7d8aa0'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(-34, 12);
  for (let i = 0; i <= 68; i += 8) g.lineTo(-34 + i, 12 - Math.sin(i / 11) * 13);
  g.stroke(); g.restore();
  // the dial drawer under the desk top
  const dx = x + 118, dy = y + 34, dw = 240, dh = 96;
  box(g, dx, dy, dw, dh, s.drawerOpen ? '#241a10' : C.wood, C.woodD);
  if (!s.drawerOpen) {
    box(g, dx + 10, dy + 10, dw - 20, dh - 20, '#7c5733', C.woodD);
    s.dials.forEach((d, i) => {
      const cx = dx + 58 + i * 62, cy = dy + dh / 2;
      g.fillStyle = '#2b2118'; g.beginPath(); g.arc(cx, cy, 25, 0, 7); g.fill();
      g.strokeStyle = C.brass; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, 25, 0, 7); g.stroke();
      text(g, String(d), cx, cy + 1, 26, C.glow, 'center', 'Georgia, serif', true);
    });
    text(g, 'three dials', dx + dw / 2, dy + dh + 18, 14, 'rgba(232,220,192,.7)');
  } else {
    text(g, s.hasOil ? 'empty drawer' : 'an oil can inside!', dx + dw / 2, dy + dh / 2, 19, C.glow);
  }
}

function drawSafe(g, s) {
  const x = 848, y = 408, w = 196, h = 216;
  box(g, x, y, w, h, '#39424f', '#20262f');
  box(g, x + 14, y + 14, w - 28, h - 28, s.safeOpen ? '#141a21' : '#46515f', '#20262f');
  if (s.safeOpen) {
    text(g, s.hasKey ? 'empty safe' : 'the iron key!', x + w / 2, y + h / 2 - 12, 20, C.glow);
    if (!s.hasKey) drawKeyIcon(g, x + w / 2, y + h / 2 + 34, 1.5);
    // swung door
    g.save(); g.translate(x + w - 6, y + 10); g.transform(0.34, 0.06, 0, 1, 0, 0);
    box(g, 0, 0, w - 28, h - 28, '#3d4755', '#20262f'); g.restore();
  } else {
    // keypad plate
    box(g, x + 52, y + 34, 92, 118, '#232a33', C.brassD);
    box(g, x + 62, y + 44, 72, 26, '#0e2a22');
    text(g, s.keypad.padEnd(6, '·'), x + 98, y + 58, 19, '#7fe8b0', 'center', 'monospace', true);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const bx = x + 66 + c * 26, by = y + 82 + r * 24;
      g.fillStyle = '#4b5766'; g.beginPath(); g.arc(bx, by, 9, 0, 7); g.fill();
      text(g, String(r * 3 + c + 1), bx, by + 1, 12, '#e8eef4', 'center', 'monospace', true);
    }
    g.strokeStyle = C.brass; g.lineWidth = 6;
    g.beginPath(); g.arc(x + w / 2, y + 182, 20, 0, 7); g.stroke();
    text(g, 'keypad safe', x + w / 2, y + h + 20, 14, 'rgba(232,220,192,.7)');
  }
}

function drawVentRug(g, s) {
  // wall vent, low left
  const x = 96, y = 478, w = 150, h = 104;
  box(g, x, y, w, h, s.ventOpen ? '#10151d' : '#525c6a', '#2a313c');
  if (!s.ventOpen) {
    g.strokeStyle = '#2e3540'; g.lineWidth = 6;
    for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(x + 12, y + 18 + i * 18); g.lineTo(x + w - 12, y + 18 + i * 18); g.stroke(); }
    for (const [sx, sy] of [[x + 12, y + 12], [x + w - 12, y + 12], [x + 12, y + h - 12], [x + w - 12, y + h - 12]]) {
      g.fillStyle = C.brass; g.beginPath(); g.arc(sx, sy, 6, 0, 7); g.fill();
      g.strokeStyle = '#5d4a1c'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(sx - 4, sy); g.lineTo(sx + 4, sy); g.stroke();
    }
  } else {
    text(g, s.hasNote ? 'dark vent' : 'something glints…', x + w / 2, y + h / 2, 17, C.glow);
  }
  // rug, corner turned up until searched (kept clear of the message ribbon)
  g.save(); g.translate(430, 662); g.scale(1, 0.62);
  g.fillStyle = '#6e2f35';
  g.beginPath(); g.moveTo(-250, 44); g.lineTo(-196, -34); g.lineTo(238, -34); g.lineTo(300, 44); g.closePath(); g.fill();
  g.strokeStyle = '#c9a24b'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(-228, 36); g.lineTo(-182, -26); g.lineTo(226, -26); g.lineTo(274, 36); g.closePath(); g.stroke();
  if (!s.rugSearched) {
    g.fillStyle = '#8a3d44';
    g.beginPath(); g.moveTo(238, -34); g.lineTo(300, 44); g.lineTo(196, 30); g.closePath(); g.fill();
    text(g, 'a lump under the rug?', 60, 6, 16, 'rgba(255,230,200,.85)');
  }
  g.restore();
}

function drawDoor(g, s, t) {
  const x = 1096, y = 150, w = 150, h = 492;
  box(g, x - 14, y - 14, w + 28, h + 14, '#20262f');
  if (s.escaped) {
    const grad = g.createLinearGradient(x, y, x + w, y);
    grad.addColorStop(0, '#ffe9b8'); grad.addColorStop(1, '#f7c873');
    g.fillStyle = grad; g.fillRect(x, y, w, h);
    text(g, 'dawn', x + w / 2, y + 120, 30, '#7a5210', 'center', 'Georgia, serif', true);
    g.save(); g.translate(x + w, y); g.transform(-0.42, 0.03, 0, 1, 0, 0);
    box(g, 0, 0, w, h, C.woodD, '#2c1c0e'); g.restore();
    return;
  }
  box(g, x, y, w, h, '#5d4026', '#33220f');
  g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 3;
  for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(x + i * w / 4, y); g.lineTo(x + i * w / 4, y + h); g.stroke(); }
  box(g, x + 16, y + 40, w - 32, 130, 'rgba(0,0,0,.16)', '#33220f');
  box(g, x + 16, y + 300, w - 32, 150, 'rgba(0,0,0,.16)', '#33220f');
  // bell rope beside the door
  g.strokeStyle = '#a98d5f'; g.lineWidth = 6;
  g.beginPath(); g.moveTo(x - 34, 0); g.quadraticCurveTo(x - 26 + Math.sin(t / 900) * 5, 200, x - 34, 392); g.stroke();
  g.fillStyle = C.brass; g.beginPath(); g.arc(x - 34, 404, 13, 0, 7); g.fill();
  text(g, 'bell rope', x - 34, 436, 13, 'rgba(232,220,192,.65)');
  // chain + padlock
  if (!s.chainOiled || !s.escaped) {
    g.strokeStyle = s.chainOiled ? '#9aa5b2' : '#6d4a33'; g.lineWidth = 9; g.setLineDash([13, 7]);
    g.beginPath(); g.moveTo(x - 6, y + 216); g.quadraticCurveTo(x + w / 2, y + 252, x + w + 6, y + 210); g.stroke();
    g.setLineDash([]);
    const px = x + w / 2, py = y + 262;
    g.strokeStyle = C.iron; g.lineWidth = 8;
    g.beginPath(); g.arc(px, py - 16, 17, Math.PI, 0); g.stroke();
    rr(g, px - 27, py - 16, 54, 48, 8); g.fillStyle = s.chainOiled ? '#7d8794' : '#8a5c3a'; g.fill();
    g.fillStyle = '#1c2129'; g.beginPath(); g.arc(px, py + 4, 7, 0, 7); g.fill();
    g.fillRect(px - 3, py + 4, 6, 13);
    text(g, s.chainOiled ? 'oiled — now the key' : 'rusted chain', px, py + 62, 15, 'rgba(255,230,200,.9)');
  }
  g.fillStyle = C.brass; g.beginPath(); g.arc(x + 24, y + 238, 9, 0, 7); g.fill();
}

export function drawKeyIcon(g, x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.strokeStyle = C.brass; g.lineWidth = 5;
  g.beginPath(); g.arc(-16, 0, 11, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(-5, 0); g.lineTo(28, 0); g.stroke();
  g.beginPath(); g.moveTo(18, 0); g.lineTo(18, 11); g.moveTo(28, 0); g.lineTo(28, 14); g.stroke();
  g.restore();
}

export function drawRoom(g, s, t, hover) {
  drawWall(g);
  drawWindow(g, t);
  drawPainting(g);
  drawClockCalendar(g);
  drawVentRug(g, s);
  drawDesk(g, s);
  drawSafe(g, s);
  drawDoor(g, s, t);
  // vignette
  const v = g.createRadialGradient(640, 380, 320, 640, 400, 860);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.5)');
  g.fillStyle = v; g.fillRect(0, 0, W, H);
  if (hover) {
    g.strokeStyle = 'rgba(255,217,138,.85)'; g.lineWidth = 2.5; g.setLineDash([7, 6]);
    rr(g, hover.x, hover.y, hover.w, hover.h, 10); g.stroke(); g.setLineDash([]);
  }
}
