// 图鉴用 64 格线稿，工具栏用 24 格线稿。
const glyphs = {
  tasks:'<path d="m3 6 1.6 1.7L8 4m3 2h10M3 12l1.6 1.7L8 10m3 2h10M3 18l1.6 1.7L8 16m3 2h10"/>',
  tick:'<path d="m4 12 5 5L20 6" stroke-width="2"/>',
  search:'<circle cx="10.4" cy="10.4" r="7.2"/><path d="m16 16 5 5"/>',
  save:'<path d="M5 3h14v18l-7-5-7 5Z"/>',
  menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
  close:'<path d="m5 5 14 14M5 19 19 5"/>',
  next:'<path d="m9 5 7 7-7 7"/>',
  prev:'<path d="m15 5-7 7 7 7"/>',
  arrow:'<path d="M2 12h19m-6-6 6 6-6 6"/>',
  grid:'<path d="m12 2 4 4-4 4-4-4ZM6 8l4 4-4 4-4-4Zm12 0 4 4-4 4-4-4Zm-6 6 4 4-4 4-4-4Z"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.4M3 12h.4M3 19h.4" stroke-width="2"/>',
  star:'<path fill="currentColor" stroke="none" d="M12 0Q13 11 23 12Q13 13 12 24Q11 13 1 12Q11 11 12 0"/>',
  book:'<path d="M12 6Q7 3 2 4v14q5-1 10 2 5-3 10-2V4q-5-1-10 2v14"/>'
};
const drawings = {
  weapon:'<g transform="rotate(43 32 32)"><path d="M32 -5 37 7v29l-5 6-5-6V7Z" fill="#171b22"/><path d="M32 -4v34m-5-20 5 6 5-6m-5 19-3 5 3 4 3-4Z"/><path d="m16 32 5 4 7 1 4 4 4-4 7-1 5-4-2 7-9 2-5 6-5-6-9-2Z" fill="#11141b"/><path d="M29.5 45v15l2.5 3 2.5-3V45m-5 6 5-2m-5 7 5-2M32 61l4 4-4 4-4-4Z"/></g><path d="M7 26h10m-5-6v12m27 11h8m-4-4v8"/>',
  armor:'<path d="M23 6 12 11l-8 9 1 9 10-3 3 13-3 12 17 8 17-8-3-12 3-13 10 3 1-9-8-9-11-5Q32 18 23 6Z" fill="#141820"/><path d="M20 8q0 10 12 15Q44 18 44 8M23 6q9 4 18 0M5 21l10-3 5-10m39 13-10-3-5-10M15 18l1 8 9 6 7-5 7 5 9-6 1-8M17 36l11 5 4 6 4-6 11-5M18 43l14 8 14-8M32 51v8M15 49l17 7 17-7"/><path d="m32 27-4 9 4 6 4-6Z" fill="#ddd"/>',
  partner:'<path d="M24 29C20 18 9 23 6 6m13 13Q11 17 4 17m16 3Q16 12 19 5m7 18q-3-4 1-10M40 29C44 18 55 23 58 6m-13 13q8-2 15-2m-16 3q4-8 1-15m-7 18q3-4-1-10" stroke-width="2"/><path d="M21 31 6 26q2 12 14 13l4 8 3 10 5 3 5-3 3-10 4-8q12-1 14-13l-15 5-5-4H26Z" fill="#151921"/><path d="m11 30 8 5 3-5m31 0-8 5-3-5M32 29l-3 6 3 6 3-6ZM21 38l6 5-3-1m19-4-6 5 3-1m-4 1-1 9m-6 0-1-9m1 11h6l-3 3Z"/>',
  wild:'<path d="M17 31C4 14 7 6 10 4c6-2 16 13 17 23C28 13 34 3 39 3c5 0 4 16-4 26q12 6 12 15c0 6-8 12-17 13-8 1-17-2-19-8q-3-8 6-18Z" fill="#14181e"/><path d="M20 28q-7-10-8-18m19 16q2-13 7-17M13 46l-7-2m7 6-7 2m35-6 12-3m-11 6 11 2M24 51q3 1 4-3 2 4 5 3m-7-5h4l-2 2Z"/><g fill="currentColor"><ellipse cx="20" cy="42" rx="1.4" ry="2"/><ellipse cx="36" cy="42" rx="1.4" ry="2"/></g><path d="M52 17q0 7 6 7-6 0-6 7-1-7-6-7 6 0 6-7Z"/>',
  boss:'<path d="M19 27Q6 24 6 4q4 11 16 13l5 8 5-11 5 11 5-8Q54 15 58 4q0 20-13 23l13-1-8 12 2 9-9-2-6 12-5 4-5-4-6-12-9 2 2-9-8-12Z" fill="#13171d"/><path d="M10 14l10 7 4 7m30-14-10 7-4 7m-13-4 5 10 5-10M13 30l10 3 6 8-10-5Zm38 0-10 3-6 8 10-5ZM19 38l3 7 6 4 4-3 4 3 6-4 3-7M28 48l-1 5 5 2 5-2-1-5M32 0l3 7-3 4-3-4Z"/>',
  skill:'<circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="28" stroke-dasharray="1 5"/><path d="M32 2q4 27 29 30-25 3-29 30Q28 35 3 32 28 29 32 2Z" fill="#171b24"/><path d="m32 16 4 12 12 4-12 4-4 12-4-12-12-4 12-4ZM12 12l5 2 3 6-6-3Zm40 0-5 2-3 6 6-3ZM12 52l5-2 3-6-6 3Zm40 0-5-2-3-6 6 3Z"/><path d="m32 26 3 6-3 6-3-6Z" fill="currentColor"/>',
  block:'<path d="M32 4 58 17v29L32 60 6 46V17Z" fill="#171920"/><path d="M6 17l26 14 26-14M32 31v29M6 24l8 4v5l6 3v-5l6 3v6l6 3 6-3v-6l7-4v4l6-3v-5l7-4M15 21 41 8m-17 18 26-13M14 13l26 13M23 8l26 14M12 39l4 2m5 4 3 2m21-6 5-3m-11 10 3-2"/>',
  item:'<g transform="rotate(23 32 32)"><path d="M25 12V4h14v8m-17 0h20v5H22ZM26 17v9q-15 5-13 19 2 14 19 14t19-14q2-14-13-19v-9Z" fill="#15191f"/><path d="M26 22h12M17 41q5-6 15-2t15-2Q51 54 32 55 17 55 17 41Zm11-12-6 5M28 45l4-5 4 5-4 6Z"/><circle cx="39" cy="46" r="1.5"/></g><path d="M14 6q0 8 7 8-7 0-7 8 0-8-7-8 7 0 7-8Zm39 16v10m-5-5h10"/>',
  monster:'<path d="M14 31V15l18-9 18 9v16l6 11-14 4-3 10-7-5-7 5-3-10-14-4Zm7-9 7 3v6l-7-3Zm22 0-7 3v6l7-3ZM28 39l4-5 4 5-4 5Z"/>',
  effect:'<path d="M40 7a25 25 0 1 0 17 33A24 24 0 0 1 40 7Zm7 6q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10Z"/>',
  land:'<path d="M3 51 25 16l9 15 6-8 21 28Zm14-22 7 4 5-3 5 1 13 20m-36 5h38M42 3v12m-6-6h12M7 17l4-5 3 4"/>',
  ruin:'<path d="M4 22 32 6l28 16H4Zm4 4h48M7 52h50M4 57h56M12 26v26m6 0V26m10 0v26m8 0V26m10 0v26m6 0V26M32 11l3 5-3 3-3-3Z"/>'
};
function icon(id) {
  const large = Object.hasOwn(drawings,id);
  return '<svg aria-hidden="true" viewBox="0 0 '+(large?'64 64':'24 24')+'" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5">'+(large?drawings[id]:glyphs[id])+'</svg>';
}
