// The chain of locks, in the order the room teaches it:
// rug -> screwdriver -> vent -> keeper's note -> painting gulls -> dial drawer
// -> oil can + log -> stopped clock & circled day -> keypad safe -> iron key
// -> oil the rusted chain -> unlock the door before the ninth bell.

export const DIAL_CODE = [3, 1, 4];      // gulls over the three painted bells
export const KEYPAD_CODE = '115823';    // clock stopped 11:58, the 23rd circled

export function freshState() {
  return {
    startedAt: performance.now(), moves: 0, hints: 0, lastProgress: performance.now(),
    rugSearched: false, hasScrewdriver: false,
    ventOpen: false, hasNote: false,
    dials: [0, 0, 0], drawerOpen: false, hasOil: false, hasLog: false,
    keypad: '', safeOpen: false, hasKey: false,
    chainOiled: false, escaped: false, bells: 0,
    panel: null,            // 'painting' | 'note' | 'log' | 'dials' | 'keypad' | 'clock'
    message: 'The causeway is under water and the door is chained. Search the room.',
    inventory: [],
  };
}

export function give(s, id, label) {
  if (!s.inventory.some(i => i.id === id)) s.inventory.push({ id, label });
  s.lastProgress = performance.now();
}

export function hintFor(s) {
  if (!s.rugSearched) return 'Something lumps up the corner of the rug.';
  if (!s.ventOpen) return 'Four brass screws hold the vent. You have just the tool.';
  if (!s.hasNote) return 'Look inside the open vent.';
  if (!s.drawerOpen) return 'The note says count what flies over each painted bell — left to right.';
  if (!s.hasOil || !s.hasLog) return 'Take everything from the drawer, and read the log.';
  if (!s.safeOpen) return 'The log: the hour the storm stopped the clock, then the circled day. Six digits.';
  if (!s.hasKey) return 'Take the iron key from the safe.';
  if (!s.chainOiled) return 'The chain is rusted solid. Oil first, then the key.';
  if (!s.escaped) return 'Turn the iron key in the padlock.';
  return 'You are out. The ninth bell can ring without you.';
}

// Clickable regions of the room, in draw order (last match wins).
export const HOTSPOTS = [
  { id: 'window',   x: 70,   y: 60,  w: 250, h: 360, label: 'storm window' },
  { id: 'painting', x: 380,  y: 72,  w: 324, h: 234, label: 'painting of three bells' },
  { id: 'clock',    x: 732,  y: 70,  w: 160, h: 170, label: 'stopped clock' },
  { id: 'calendar', x: 918,  y: 82,  w: 154, h: 174, label: 'calendar' },
  { id: 'vent',     x: 92,   y: 474, w: 158, h: 112, label: 'screwed vent' },
  { id: 'rug',      x: 200,  y: 660, w: 520, h: 96,  label: 'rug' },
  { id: 'drawer',   x: 472,  y: 480, w: 252, h: 120, label: 'dial drawer' },
  { id: 'desk',     x: 356,  y: 380, w: 438, h: 80,  label: 'keeper’s desk' },
  { id: 'safe',     x: 844,  y: 404, w: 204, h: 224, label: 'keypad safe' },
  { id: 'rope',     x: 1036, y: 120, w: 52,  h: 330, label: 'bell rope' },
  { id: 'door',     x: 1088, y: 142, w: 166, h: 506, label: 'chained door' },
];
