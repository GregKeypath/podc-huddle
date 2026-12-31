'use strict';

const ICONS = {
  chat: ['Chat', '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>'],
  eye: ['Eye', '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'],
  send: ['Send', '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>'],
  brain: ['Brain', '<path d="M9.5 2A2.5 2.5 0 0 0 7 4.5 2.5 2.5 0 0 0 4.5 7 2.5 2.5 0 0 0 3 11.3 3 3 0 0 0 5 16.5 3 3 0 0 0 9.5 21 2.5 2.5 0 0 0 12 18.5V4.5A2.5 2.5 0 0 0 9.5 2z"/><path d="M14.5 2A2.5 2.5 0 0 1 17 4.5 2.5 2.5 0 0 1 19.5 7 2.5 2.5 0 0 1 21 11.3 3 3 0 0 1 19 16.5 3 3 0 0 1 14.5 21 2.5 2.5 0 0 1 12 18.5"/>'],
  repeat: ['Repeat', '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>'],
  chart: ['Chart', '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>'],
  calendar: ['Calendar', '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'],
  target: ['Target', '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'],
  megaphone: ['Megaphone', '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>'],
  book: ['Book', '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>'],
  question: ['Question', '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>'],
  study: ['Graduation cap', '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'],
  hourglass: ['Hourglass', '<path d="M5 22h14M5 2h14M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4a2 2 0 0 0-.6 1.4V22M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4a2 2 0 0 0 .6-1.4V2"/>'],
  alarm: ['Alarm', '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M5 3 2 6M22 6l-3-3"/>'],
  note: ['Note', '<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5z"/><path d="M15 3v6h6"/>'],
  pencil: ['Pencil', '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'],
  people: ['People', '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'],
  phone: ['Phone', '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'],
  sun: ['Sun', '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'],
  gift: ['Gift', '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>'],
  rocket: ['Rocket', '<path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"/><path d="M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>'],
  mail: ['Mail', '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'],
  doc: ['Document', '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>']
};

const COLOURS = { white: 'White', sun: 'Yellow', violet: 'Blue', coral: 'Red', mint: 'Aqua' };
const TILE = {
  white: ['#1D62B5', '#FFFFFF'], sun: ['#1D62B5', '#FFFFFF'], violet: ['#FFD23F', '#0B2F4A'],
  coral: ['#FFD23F', '#0B2F4A'], mint: ['#0B2F4A', '#FFD23F']
};
const THEMES = {
  dark: ['Aqua Splash', '#5DB9C2'], deep: ['Deep water', '#87CED2'], lav: ['Soft aqua', '#A6DDE0'], mintbg: ['Shallow end', '#BDEBE7'],
  skybg: ['Sky', '#B9D8F2'], sunbg: ['Sunny', '#FFE48A'], peach: ['Sunset', '#FFC2B0']
};

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = s => esc(s).replace(/\*([^*\n]+)\*/g, '<b class="hl y">$1</b>').replace(/\n/g, '<br>');
const pick = (map, key, fallback) => Object.prototype.hasOwnProperty.call(map, key) ? key : fallback;
const list = v => Array.isArray(v) ? v.filter(x => x && typeof x === 'object') : [];

const svgIcon = (key, size, stroke) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[pick(ICONS, key, 'note')][1]}</svg>`;
const tile = (key, colour, box = 84, glyph = 46) =>
  `<div class="ico" style="width:${box}px;height:${box}px;background:${colour[0]}">${svgIcon(key, glyph, colour[1])}</div>`;

const POOL = { aqua: '#87CED2', ink: '#0B2F4A', blue: '#1D62B5', red: '#E8405A', sun: '#FFD23F', orange: '#FF8A3D' };
const DUCK = `<path d="M-72 8 Q-64 60 0 60 Q72 60 86 -4 Q62 14 40 4 Q18 -10 -8 0 Q-40 -8 -72 8Z" fill="${POOL.sun}"/><circle cx="-38" cy="-34" r="39" fill="${POOL.sun}"/><path d="M-70 -38 Q-106 -40 -102 -22 Q-86 -10 -66 -18Z" fill="${POOL.orange}"/><circle cx="-50" cy="-44" r="6.5" fill="${POOL.ink}"/><circle cx="-52" cy="-46" r="2" fill="#fff"/><path d="M-4 20 Q26 48 58 12 Q30 16 12 6Z" fill="#F2B51D"/>`;
const at2 = (r, deg) => `${(r * Math.cos(deg * Math.PI / 180)).toFixed(1)} ${(r * Math.sin(deg * Math.PI / 180)).toFixed(1)}`;
const BALL = [POOL.red, '#fff', POOL.sun, '#fff', POOL.blue, '#fff'].map((c, i) => `<path d="M0 0 L${at2(100, i * 60)} A100 100 0 0 1 ${at2(100, i * 60 + 60)}Z" fill="${c}"/>`).join('') + '<circle r="17" fill="#fff"/><path d="M-62 -52 A82 82 0 0 1 -20 -78" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/>';
const RING = `<circle r="70" fill="none" stroke="#fff" stroke-width="48"/><circle r="70" fill="none" stroke="${POOL.red}" stroke-width="48" stroke-dasharray="54.98"/><path d="M-62 -52 A82 82 0 0 1 -20 -78" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`;
const prop = (shape, x, y, size, move, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -size : size} ${size})"><g class="${move}">${shape}</g></g>`;
function wave(y, amp, fill, opacity, cls) {
  let d = `M-480 ${y} q60 ${-amp} 120 0`;
  for (let x = -360; x < 2400; x += 120) d += ' t120 0';
  return `<path class="${cls}" d="${d} V1090 H-480Z" fill="${fill}" opacity="${opacity}"/>`;
}
function art(theme, type) {
  const deep = theme === 'deep', tint = deep ? POOL.aqua : THEMES[theme][1];
  const roomy = type === 'question' || type === 'intro', cover = type === 'cover', top = cover ? 936 : 992;
  const bubbles = [[34, 9, 7, 0], [76, 6, 9, 2.5], [1850, 10, 8, 1], [1886, 6, 10, 4], [1822, 5, 7, 5.5], [1200, 7, 11, 3]];
  return `<svg class="art" aria-hidden="true" width="1920" height="1080" viewBox="0 0 1920 1080">
<g class="shine" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${deep ? .13 : .6}"><path d="M1380 120 q34 -26 68 0 t68 0 t68 0"/><path d="M1540 330 q34 -26 68 0 t68 0 t68 0"/><path d="M60 420 q34 -26 68 0 t68 0"/><path d="M980 860 q34 -26 68 0 t68 0 t68 0"/><path d="M620 210 q34 -26 68 0 t68 0"/></g>
${bubbles.map(([x, r, s, w]) => `<circle class="bub" style="animation-duration:${s}s;animation-delay:-${w}s" cx="${x}" cy="700" r="${r}" fill="#fff" fill-opacity=".35" stroke="#fff" stroke-width="2.5"/>`).join('')}
${wave(top - 22, 26, tint, deep ? .18 : .55, 'wv slow')}
${cover ? prop(DUCK, 900, 890, 1.15, 'sway') + prop(BALL, 1865, 560, .55, 'spin') : roomy ? prop(DUCK, 1620, 900, 1.7, 'sway') + prop(BALL, 1770, 330, .8, 'spin') + prop(RING, 120, 930, .9, 'sway late') : prop(DUCK, 1862, 968, .56, 'sway') + prop(BALL, 1862, 250, .5, 'spin') + prop(RING, 34, 930, .52, 'sway late')}
${wave(top + 6, 22, POOL.aqua, deep ? .35 : .75, 'wv')}${wave(top + 40, 18, '#5DB9C2', deep ? .5 : .6, 'wv slow')}</svg>`;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function niceDate(iso) {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || '');
  if (!m) return '';
  const d = new Date(+m[1], m[2] - 1, +m[3]), n = d.getDate();
  const suffix = n > 10 && n < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th';
  return `${DAYS[d.getDay()]} ${n}${suffix} ${MONTHS[d.getMonth()]}`;
}
const weekName = w => /^\d+$/.test(String(w || '').trim()) ? 'Week ' + String(w).trim() : String(w || '').trim() || 'This week';

const F = {
  eyebrow: { k: 'eyebrow', l: 'Small label' },
  h: { k: 'h', l: 'Heading' },
  a: { k: 'a', l: 'Heading, highlighted part' },
  lead: { k: 'lead', l: 'Line under the heading', t: 'area' },
  bl: { k: 'bl', l: 'Banner label' },
  bm: { k: 'bm', l: 'Banner text' },
  bs: { k: 'bs', l: 'Banner, highlighted part' }
};

const TYPES = {
  cover: {
    name: 'Cover', theme: 'dark', fixedTheme: true, noAgenda: true,
    fields: [
      { k: 'w', l: 'Big line 1', ph: 'Filled in from the week' },
      { k: 'n', l: 'Big line 2', ph: 'Filled in from the week' },
      { k: 'auto', t: 'check', l: 'Build the agenda from the slides' },
      { k: 'rows', t: 'list', l: 'Agenda', one: 'row', max: 9, when: d => !d.auto, item: [{ k: 'k', l: 'Label' }, { k: 't', l: 'Title' }, { k: 'i', l: 'Icon', t: 'icon' }] },
      { k: 'tick', l: 'Ticker phrases, one per line', t: 'area' }
    ]
  },
  cards: {
    name: 'Cards', theme: 'skybg',
    ai: 'heading plus 1 to 6 cards, and an optional banner. The default choice for updates, plans, takeaways, ideas and steps',
    fields: [F.eyebrow, F.h, F.a, F.lead,
      { k: 'cards', t: 'list', l: 'Cards', one: 'card', max: 6, item: [{ k: 'tag', l: 'Label' }, { k: 'h', l: 'Main point' }, { k: 't', l: 'Detail', t: 'area' }, { k: 'i', l: 'Icon', t: 'icon' }, { k: 'c', l: 'Colour', t: 'colour' }] },
      F.bl, F.bm, F.bs, { k: 'big', t: 'check', l: 'Extra large heading' }]
  },
  stats: {
    name: 'Numbers', theme: 'mintbg',
    ai: '1 to 3 big numbers with an explanation each, and a so what banner. Only when the notes contain numbers',
    fields: [F.eyebrow, F.h, F.a,
      { k: 'cards', t: 'list', l: 'Numbers', one: 'number', max: 3, item: [{ k: 'tag', l: 'Label' }, { k: 'n', l: 'Number' }, { k: 't', l: 'What it means (*stars* highlight a word)', t: 'area' }, { k: 'p', l: 'Progress bar %, blank for none', t: 'number' }, { k: 'i', l: 'Icon', t: 'icon' }, { k: 'c', l: 'Colour', t: 'colour' }] },
      F.bl, F.bm, F.bs]
  },
  diary: {
    name: 'What’s on', theme: 'sunbg',
    ai: 'up to 4 diary items for the week, each with who it is for, day and time, event and one line of detail',
    fields: [F.eyebrow, F.h, F.a,
      { k: 'cards', t: 'list', l: 'Diary items', one: 'item', max: 4, item: [{ k: 'tag', l: 'Who' }, { k: 'when', l: 'Day and time' }, { k: 'h', l: 'Event' }, { k: 't', l: 'Detail', t: 'area' }, { k: 'i', l: 'Icon', t: 'icon' }, { k: 'c', l: 'Colour', t: 'colour' }] }]
  },
  intro: {
    name: 'Section or handover', theme: 'deep',
    ai: 'a divider with only a label and a large heading, for a new section or handing over to a person',
    fields: [F.eyebrow, F.h, F.a, { k: 'i', l: 'Icon', t: 'icon' }]
  },
  question: {
    name: 'One question', theme: 'deep',
    ai: 'one open question for the room',
    fields: [F.eyebrow, { k: 'h', l: 'Question', t: 'area' }, { k: 'a', l: 'Question, highlighted ending' }]
  },
  board: {
    name: 'Game board', theme: 'dark',
    ai: 'a game board of up to 15 short words with a timer',
    fields: [F.eyebrow, F.h, F.a, { k: 'words', l: 'Words, one per line (up to 15)', t: 'area', rows: 8 }, { k: 'secs', l: 'Timer in seconds, blank for none', t: 'number' }]
  },
  recall: {
    name: 'Send on the countdown', theme: 'mintbg',
    ai: 'two instruction cards, then a 3, 2, 1, SEND countdown for a Teams chat game',
    fields: [F.eyebrow, F.h, F.a,
      { k: 'cards', t: 'list', l: 'Cards', one: 'card', max: 3, item: [{ k: 'tag', l: 'Label' }, { k: 'h', l: 'Main point' }, { k: 't', l: 'Detail', t: 'area' }, { k: 'i', l: 'Icon', t: 'icon' }, { k: 'c', l: 'Colour', t: 'colour' }] }]
  },
  qanda: {
    name: 'Q&A', theme: 'dark',
    ai: 'the closing open floor slide with up to 4 prompts',
    fields: [F.eyebrow, { k: 'prompts', l: 'Prompts, one per line (up to 4)', t: 'area', rows: 5 }, { k: 'sticker', l: 'Sticker', ph: 'Filled in from the week' }]
  }
};
const AGENDA_FIELDS = [{ k: 'ak', l: 'Agenda label', ph: 'Blank keeps it off the agenda' }, { k: 'at', l: 'Agenda title', ph: 'Blank uses the heading' }, { k: 'ai', l: 'Agenda icon', t: 'icon' }];

const card = (tag, h, t, i, c, more) => Object.assign({ tag, h, t, i, c }, more);
const PRESETS = [
  { id: 'cover', name: 'Cover', note: 'Week, date and agenda', type: 'cover', d: { auto: true, tick: 'one pod, one huddle\nUNSW + MBS\nPod C' } },
  { id: 'game-intro', name: 'Game intro', note: 'Name the game, three steps', type: 'cards', theme: 'dark', d: { eyebrow: 'MONDAY GAME', big: true, ak: 'Monday game', ai: 'brain', cards: [card('STEP 01', 'Chat ready.', 'Have the Teams chat open. No typing until I say.', 'chat', 'white'), card('STEP 02', '', '', 'eye', 'sun'), card('STEP 03', 'Send on the countdown.', '', 'send', 'coral')] } },
  { id: 'game-board', name: 'Game board', note: 'Up to 15 words and a timer', type: 'board', d: { h: 'Remember', a: 'these.', secs: 15, words: '' } },
  { id: 'game-recall', name: 'Send on the countdown', note: '3, 2, 1, SEND!', type: 'recall', d: { eyebrow: 'RECALL TIME', h: 'What', a: 'stuck?', cards: [card('STEP 01', 'Type them in.', 'Don’t hit send yet!', 'chat', 'white'), card('STEP 02', 'Send on the countdown.', 'Everyone hits send together.', 'send', 'violet')] } },
  { id: 'takeaway', name: 'Takeaway', note: 'Link the game to our work', type: 'cards', theme: 'sunbg', d: { eyebrow: 'THE TAKEAWAY', ak: 'The takeaway', ai: 'repeat', bl: 'THE ONE LINER', cards: [card('WHAT THE RESEARCH SAYS', '', '', 'brain', 'white'), card('WHAT IT MEANS FOR STUDENTS', '', '', 'study', 'violet'), card('WHY IT MATTERS RIGHT NOW', '', '', 'hourglass', 'mint')] } },
  { id: 'debrief', name: 'Debrief question', note: 'One open question', type: 'question', d: { eyebrow: 'THE DEBRIEF' } },
  { id: 'ideas', name: 'Ideas', note: 'Five short examples', type: 'cards', theme: 'lav', d: { cards: [card('IDEA 01', '', '', 'alarm', 'white'), card('IDEA 02', '', '', 'note', 'sun'), card('IDEA 03', '', '', 'pencil', 'violet'), card('IDEA 04', '', '', 'people', 'coral'), card('IDEA 05', '', '', 'book', 'mint')] } },
  { id: 'insights-intro', name: 'Insights divider', note: 'Opens the numbers', type: 'intro', d: { eyebrow: 'INSIGHTS · UNSW + MBS', h: 'Let’s look at', a: 'the numbers.', i: 'chart', ak: 'Insights · UNSW + MBS', at: 'What the numbers say', ai: 'chart' } },
  { id: 'insight-two', name: 'Two numbers', note: 'Two big numbers and a so what', type: 'stats', theme: 'skybg', d: { eyebrow: 'INSIGHTS', bl: 'SO WHAT', cards: [{ tag: '', n: '', t: '', i: 'question', c: 'white' }, { tag: '', n: '', t: '', i: 'phone', c: 'violet' }] } },
  { id: 'insight-three', name: 'Three numbers', note: 'Three big numbers and a so what', type: 'stats', d: { eyebrow: 'INSIGHTS', bl: 'SO WHAT', cards: [{ tag: '', n: '', t: '', i: 'sun', c: 'white' }, { tag: '', n: '', t: '', i: 'chat', c: 'violet' }, { tag: '', n: '', t: '', i: 'phone', c: 'coral' }] } },
  { id: 'whats-on', name: 'What’s on', note: 'Up to four diary items', type: 'diary', d: { eyebrow: 'DIARY', h: 'What’s on', a: 'this week.', ak: 'Diary', at: 'What’s on this week', ai: 'calendar', cards: [card('', '', '', 'gift', 'coral', { when: '' }), card('', '', '', 'people', 'white', { when: '' }), card('', '', '', 'rocket', 'violet', { when: '' }), card('AUTO COMMS', '', '', 'mail', 'mint', { when: '' })] } },
  { id: 'poa-unsw', name: 'Plan of attack: UNSW', note: 'Focus, who and how', type: 'cards', theme: 'skybg', d: { eyebrow: 'PLAN OF ATTACK · UNSW', h: 'Plan of attack:', a: 'UNSW.', ak: 'Plan of attack', at: 'UNSW', ai: 'target', bl: 'THE GOAL', cards: [card('THIS WEEK’S FOCUS', '', '', 'target', 'white'), card('WHO WE’RE CALLING', '', '', 'people', 'sun'), card('HOW WE’LL DO IT', '', '', 'phone', 'violet')] } },
  { id: 'poa-mbs', name: 'Plan of attack: MBS', note: 'Focus, who and how', type: 'cards', theme: 'peach', d: { eyebrow: 'PLAN OF ATTACK · MBS', h: 'Plan of attack:', a: 'MBS.', ak: 'Plan of attack', at: 'MBS', ai: 'target', bl: 'THE GOAL', cards: [card('THIS WEEK’S FOCUS', '', '', 'target', 'white'), card('WHO WE’RE CALLING', '', '', 'people', 'sun'), card('HOW WE’LL DO IT', '', '', 'phone', 'violet')] } },
  { id: 'carms', name: 'Over to Carms', note: 'Hand over to someone', type: 'intro', d: { eyebrow: 'OVER TO CARMS', h: 'Updates', a: 'from Carms.', i: 'megaphone', ak: 'Over to Carms', at: 'Updates from Carms', ai: 'megaphone' } },
  { id: 'update', name: 'Update', note: 'What’s changing and next step', type: 'cards', theme: 'skybg', d: { eyebrow: 'UPDATE', ak: 'Update', ai: 'book', bl: 'NEXT STEP', cards: [card('WHAT’S CHANGING', '', '', 'study', 'white'), card('WHERE IT’S AT', '', '', 'hourglass', 'sun'), card('IF STUDENTS ASK', '', '', 'doc', 'violet')] } },
  { id: 'blank', name: 'Blank cards', note: 'Any heading and cards', type: 'cards', theme: 'lav', notMaster: true, d: { cards: [card('', '', '', 'note', 'white'), card('', '', '', 'people', 'sun'), card('', '', '', 'target', 'violet')] } },
  { id: 'qanda', name: 'Q&A', note: 'Open floor and prompts', type: 'qanda', d: { eyebrow: 'THE FLOOR IS OPEN', ak: 'The floor is open', at: 'Q&A', ai: 'question', prompts: '' } }
];
const presetTheme = p => p.theme || TYPES[p.type].theme;

const trimEnd = s => String(s || '').replace(/[\s.!?:]+$/, '');
function agendaFrom(slides) {
  const rows = [];
  slides.forEach(s => {
    if (s.hidden || TYPES[s.type].noAgenda) return;
    const label = String(s.d.ak || '').trim();
    if (!label) return;
    const title = trimEnd(s.d.at || [s.d.h, s.d.a].filter(Boolean).join(' '));
    const same = rows.find(r => r.k.toLowerCase() === label.toLowerCase());
    if (same && title && s.d.at && !same.t.split(' + ').includes(title)) same.t = same.t ? same.t + ' + ' + title : title;
    else if (!same || !s.d.at) rows.push({ k: label, t: title, i: s.d.ai });
  });
  return rows;
}

function slideHTML(slide, ctx) {
  const type = pick(TYPES, slide.type, 'cards'), d = slide.d || {}, edit = ctx.edit;
  const theme = TYPES[type].fixedTheme ? TYPES[type].theme : pick(THEMES, slide.theme, TYPES[type].theme);
  const week = weekName(ctx.week), date = niceDate(ctx.date);
  const f = (path, val, ph) => String(val == null ? '' : val).trim()
    ? `<x-f data-f="${path}">${fmt(val)}</x-f>`
    : edit ? `<x-f class="ph" data-f="${path}">[${esc(ph)}]</x-f>` : '';
  const wrap = (tag, cls, html) => html ? `<${tag} class="${cls}">${html}</${tag}>` : '';
  const heading = (cls = '') => {
    const h = f('h', d.h, 'Heading'), a = f('a', d.a, 'highlight');
    return h || a ? `<h2 class="fx d1 ${cls}">${h}${h && a ? ' ' : ''}${a ? `<span class="acc">${a}</span>` : ''}</h2>` : '';
  };
  const eyebrow = wrap('p', 'eyebrow fx d0', f('eyebrow', d.eyebrow, 'SMALL LABEL'));
  const filled = c => ['tag', 'h', 't', 'n', 'when'].some(k => String(c[k] == null ? '' : c[k]).trim());
  const shown = keep => list(d.cards).map((c, i) => [c, i]).filter(([c]) => edit || keep(c));
  const banner = () => {
    const m = f('bm', d.bm, 'Banner text'), s = f('bs', d.bs, 'highlight'), l = f('bl', d.bl, 'LABEL');
    if (!edit && !m && !s) return '';
    if (edit && !d.bl && !d.bm && !d.bs) return '';
    return `<div class="banner fx d6">${wrap('p', 'bl', l)}<p class="bm">${m} ${s ? `<span>${s}</span>` : ''}</p></div>`;
  };
  const cardOpen = (c, n, extra = '', style = '') => {
    const colour = pick(COLOURS, c.c, 'white');
    return `<div class="card fx d${Math.min(n + 2, 6)} ${colour === 'white' ? '' : 'f-' + colour} ${extra}" ${style}>`;
  };
  const icon = c => tile(c.i, TILE[pick(COLOURS, c.c, 'white')]);
  const useful = c => ['h', 't', 'n', 'when'].some(k => String(c[k] == null ? '' : c[k]).trim());

  let body = '';
  if (type === 'cover') {
    const words = week.split(/\s+/);
    const w = d.w || (words.length > 1 ? words.slice(0, -1).join(' ') : ''), n = d.n || words[words.length - 1] + '!';
    const rows = d.auto ? agendaFrom(ctx.slides || []) : list(d.rows).filter(r => edit || r.k || r.t);
    const rc = [['#1D62B5', '#FFFFFF'], ['#E8405A', '#FFFFFF'], ['#FFD23F', '#0B2F4A'], ['#87CED2', '#0B2F4A']];
    const phrases = ['Kick Off Huddle', week, date].concat(String(d.tick || '').split('\n')).map(x => x.trim()).filter(Boolean);
    let half = phrases.slice();
    while (half.join('').length < 110 || half.length % 2) half = half.concat(phrases);
    const tk = `<div class="tk">${half.map((p, i) => `<p class="${i % 2 ? 'l' : ''}">${i % 2 ? '' : '★ '}${esc(p)}</p>`).join('')}</div>`;
    body = `<p class="eyebrow fx d0">WEEKLY KICK OFF HUDDLE</p>
<h1 class="cover-title fx d1">${w ? `<span class="w fitw"><x-f data-f="w">${esc(w)}</x-f></span><br>` : ''}<span class="n fitw"><x-f data-f="n">${esc(n)}</x-f></span></h1>
<div class="meta fx d4"><div><p class="k">DATE</p><p class="v">${esc(date || 'Set a date')}</p></div><div><p class="k">POD</p><p class="v sunc">C</p></div></div>
<div class="agenda compact fx d2"><div class="ag-head"><div class="ag-badge">${tile('rocket', ['#E8405A', '#FFFFFF'], 72, 42)}</div><p class="ag-h">On today’s huddle</p></div>${rows.map((r, i) =>
      `<div class="ag-row r${Math.min(i + 1, 7)}">${tile(r.i, rc[i % 4], 54, 30)}<div>${d.auto ? wrap('p', 'ag-k', esc(r.k)) + wrap('p', 'ag-t', esc(r.t || '')) : wrap('p', 'ag-k', f(`rows.${i}.k`, r.k, 'Label')) + wrap('p', 'ag-t', f(`rows.${i}.t`, r.t, 'Title'))}</div><p class="ag-n">${String(i + 1).padStart(2, '0')}</p></div>`).join('')}</div>
<div class="ticker"><div class="ticker-track">${tk}${tk}</div></div>`;
  } else if (type === 'cards' || type === 'recall') {
    const cs = shown(useful), many = cs.length > 4;
    const hasBanner = !!banner();
    const big = !hasBanner && !many;
    const html = cs.map(([c, i], n) => cardOpen(c, n, '', many ? 'style="flex:0 0 calc(33.333% - 19px)"' : '')
      + `<div class="ch">${icon(c)}${wrap('p', 'tag', f(`cards.${i}.tag`, c.tag, 'LABEL'))}</div>${wrap('h3', '', f(`cards.${i}.h`, c.h, 'Main point'))}${many && !c.t ? '' : wrap('p', 'cb', f(`cards.${i}.t`, c.t, 'Detail'))}</div>`).join('');
    body = eyebrow + heading(d.big ? 'big' : '') + (d.lead ? `<p class="lead fx d2">${f('lead', d.lead)}</p>` : '')
      + `<div class="body"><div class="fit"><div class="cards ${big ? 'big' : ''} ${many ? 'wrap' : ''} ${cs.length === 4 ? 'four' : ''}">${html}</div>${type === 'recall' ? '<div class="countdown"><p class="fragment cd">3</p><p class="fragment cd">2</p><p class="fragment cd">1</p><p class="fragment cd go">SEND!</p></div>' : banner()}</div></div>`;
  } else if (type === 'stats') {
    const html = shown(useful).map(([c, i], n) => {
      const p = parseFloat(c.p);
      return cardOpen(c, n, 'stat') + `<div class="ch">${icon(c)}${wrap('p', 'tag', f(`cards.${i}.tag`, c.tag, 'LABEL'))}</div><div class="nums"><p class="num fitw">${f(`cards.${i}.n`, c.n, '000')}</p></div>${wrap('p', 'sl', f(`cards.${i}.t`, c.t, 'What the number means'))}${p >= 0 ? `<div class="meter"><div style="width:${Math.min(p, 100)}%"></div></div>` : ''}</div>`;
    }).join('');
    body = eyebrow + heading() + `<div class="body"><div class="fit"><div class="cards">${html}</div>${banner()}</div></div>`;
  } else if (type === 'diary') {
    const cs = shown(useful);
    const html = cs.map(([c, i], n) => cardOpen(c, n) + `<div class="ch">${icon(c)}<div>${wrap('p', 'tag', f(`cards.${i}.tag`, c.tag, 'WHO'))}${wrap('p', 'when', f(`cards.${i}.when`, c.when, 'DAY · TIME'))}</div></div>${wrap('h3', '', f(`cards.${i}.h`, c.h, 'Event'))}${wrap('p', 'cb', f(`cards.${i}.t`, c.t, 'One line of detail'))}</div>`).join('');
    body = eyebrow + heading() + `<div class="body"><div class="fit"><div class="cards big ${cs.length === 4 ? 'four' : ''}">${html}</div></div></div>`;
  } else if (type === 'intro') {
    body = `<div class="body"><div class="fit"><div class="intro fx d1">${tile(d.i, d.i === 'chart' ? ['#FFD23F', '#0B2F4A'] : ['#E8405A', '#FFFFFF'], 180, 110)}<div>${wrap('p', 'eyebrow', f('eyebrow', d.eyebrow, 'SMALL LABEL'))}${heading('big')}</div></div></div></div>`;
  } else if (type === 'question') {
    const q = f('h', d.h, 'Open question for the room'), a = f('a', d.a, 'highlighted ending?');
    body = eyebrow + `<div class="body"><div class="fit"><div class="qwrap fx d1">${tile('question', ['#E8405A', '#FFFFFF'], 150, 90)}<h2 class="q">${q} ${a ? `<span class="acc">${a}</span>` : ''}</h2></div></div></div>`;
  } else if (type === 'board') {
    let ws = String(d.words || '').split('\n').map(x => x.trim()).filter(Boolean).slice(0, 15);
    if (!ws.length && edit) ws = Array.from({ length: 15 }, (_, i) => `[Word ${i + 1}]`);
    const secs = Math.min(Math.max(parseInt(d.secs, 10) || 0, 0), 600);
    body = eyebrow + heading() + `<div class="body"><div class="fit"><div class="words fx d2">${ws.map(w => `<p class="word"><x-f class="fitw" data-f="words">${esc(w)}</x-f></p>`).join('')}</div></div></div>`
      + (secs ? `<div class="timer fx d3"><p class="lbl">${secs} SECONDS</p><div class="track"><div class="fill" style="animation:drain ${secs}s linear both"></div><svg class="racer" style="animation-duration:${secs}s" width="120" height="100" viewBox="-110 -80 200 145">${DUCK}</svg></div></div>` : '');
  } else if (type === 'qanda') {
    let ps = String(d.prompts || '').split('\n').map(x => x.trim()).filter(Boolean).slice(0, 4);
    if (!ps.length && edit) ps = ['[Prompt one?]', '[Prompt two?]', '[Prompt three?]', '[Prompt four?]'];
    body = eyebrow + `<div class="body"><div class="fit"><div class="qa fx d1"><p class="qa-big">Q<span>&amp;</span>A</p>${tile('chat', ['#FFD23F', '#0B2F4A'], 150, 90)}</div>${ps.length ? `<div class="prompts fx d2">${ps.map(p => `<p><x-f data-f="prompts">“${esc(p.replace(/^[“"]|[”"]$/g, ''))}”</x-f></p>`).join('')}</div>` : ''}</div></div>
<p class="sticker"><x-f data-f="sticker">${esc(d.sticker || (/^week/i.test(week) ? `HAVE A GREAT ${week.toUpperCase()}!` : 'HAVE A GREAT WEEK!'))}</x-f></p>`;
  }
  return `<section class="${theme} ${type}">${art(theme, type)}<div class="topbar"><p class="live">● LIVE · ${esc(week.toUpperCase())}</p><p>POD C · KICK OFF HUDDLE</p><p>${esc(date.toUpperCase())}</p></div>${body}</section>`;
}

let deckSheet;
class HuddleSlide extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    if (!deckSheet) { deckSheet = new CSSStyleSheet(); deckSheet.replaceSync(document.getElementById('deck-css').textContent); }
    this.shadowRoot.adoptedStyleSheets = [deckSheet];
    this.stage = document.createElement('div');
    this.stage.className = 'stage';
    this.shadowRoot.append(this.stage);
    this.squeeze = 1;
    this.ro = new ResizeObserver(() => this.scale());
  }
  connectedCallback() { this.ro.observe(this); this.scale(); }
  disconnectedCallback() { this.ro.disconnect(); }
  scale() {
    const w = this.clientWidth;
    if (!w) return;
    this.stage.style.transform = `scale(${w / 1920})`;
    if (this.unfitted) this.fit();
  }
  show(slide, ctx, moving) {
    let html = slideHTML(slide, ctx);
    if (!moving) html = html.replace(/<animateTransform[^>]*>/g, '');
    this.stage.classList.toggle('still', !moving);
    this.stage.innerHTML = html;
    this.scale();
    this.fit();
    if (moving) this.play(slide);
  }
  play(slide) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    this.stage.querySelectorAll('.num x-f').forEach(el => {
      const full = el.textContent, m = /[\d,]*\.?\d+/.exec(full);
      if (!m) return;
      const end = parseFloat(m[0].replace(/,/g, '')), dp = (m[0].split('.')[1] || '').length, commas = m[0].includes(',');
      const began = performance.now() + 350;
      const tick = now => {
        if (!el.isConnected) return;
        const t = Math.min(Math.max((now - began) / 1100, 0), 1), v = (end * (1 - Math.pow(1 - t, 3))).toFixed(dp);
        el.textContent = t < 1 ? full.replace(m[0], commas ? Number(v).toLocaleString('en-AU', { minimumFractionDigits: dp }) : v) : full;
        if (t < 1) requestAnimationFrame(tick);
      };
      tick(performance.now());
    });
    const fill = this.stage.querySelector('.timer .fill');
    if (fill) fill.addEventListener('animationend', () => this.splash(70));
    if (slide.type === 'cover' || slide.type === 'qanda') { const sec = this.stage.firstElementChild; setTimeout(() => sec.isConnected && this.splash(60), 700); }
  }
  splash(count) {
    const sec = this.stage.firstElementChild;
    if (!sec || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const box = document.createElement('div');
    box.className = 'splash';
    const colours = [POOL.sun, POOL.red, POOL.blue, POOL.orange, '#FFFFFF', '#5DB9C2'];
    for (let i = 0; i < count; i++) {
      const b = document.createElement('i'), a = Math.random() * Math.PI, far = 350 + Math.random() * 750;
      b.style.cssText = `--x:${(Math.cos(a) * far * 1.2).toFixed(0)}px;--y:${(-Math.sin(a) * far - 150).toFixed(0)}px;--r:${(Math.random() * 900 - 450).toFixed(0)}deg;width:${14 + Math.random() * 22}px;height:${14 + Math.random() * 14}px;background:${colours[i % 6]};animation-delay:${(Math.random() * .15).toFixed(2)}s`;
      box.append(b);
    }
    sec.append(box);
    setTimeout(() => box.remove(), 2600);
  }
  fit() {
    const sec = this.stage.firstElementChild;
    this.unfitted = !this.clientWidth;
    if (!sec || this.unfitted) return;
    const base = sec.getBoundingClientRect(), unit = base.width / 1920;
    const box = el => { const r = el.getBoundingClientRect(); return { top: (r.top - base.top) / unit, bottom: (r.bottom - base.top) / unit, w: r.width / unit, h: r.height / unit }; };
    sec.querySelectorAll('.fitw').forEach(el => {
      const room = el.closest('.word') ? box(el.closest('.word')).w - 30 : el.closest('.card') ? box(el.closest('.card')).w - 68 : 940;
      const w = box(el).w;
      if (w > room) el.style.fontSize = Math.floor(parseFloat(getComputedStyle(el).fontSize) * room / w) + 'px';
    });
    const h2 = sec.querySelector(':scope > h2');
    if (h2) for (let k = 0.95; k > 0.45 && box(h2).h > (h2.classList.contains('big') ? 270 : 195); k -= 0.05) h2.style.zoom = k;
    const ag = sec.querySelector('.agenda');
    if (ag) for (let k = 0.96; k > 0.5 && box(ag).bottom > 960; k -= 0.04) { ag.style.zoom = k; ag.style.left = 1090 / k + 'px'; ag.style.top = 136 / k + 'px'; ag.style.width = 710 / k + 'px'; }
    const fit = sec.querySelector('.fit'), body = sec.querySelector('.body');
    this.squeeze = 1;
    if (fit) {
      const over = () => box(fit).h > box(body).h + 1 || box(body).bottom > 1012 || [...fit.querySelectorAll('.card')].some(c => c.scrollWidth > c.clientWidth + 2);
      for (let k = 0.95; k >= 0.5 && over(); k -= 0.05) { fit.style.zoom = k; this.squeeze = k; }
      if (over()) this.squeeze = 0;
    }
  }
  step() {
    const next = this.stage.querySelector('.fragment:not(.visible)');
    if (next) { next.classList.add('visible'); if (next.classList.contains('go')) this.splash(110); }
    return !!next;
  }
}
customElements.define('huddle-slide', HuddleSlide);
