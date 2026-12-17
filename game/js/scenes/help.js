// Help/codex: the three systems, priced, in plain words.
// Same numbers as the cover — the codex never upgrades the
// fiction beyond what the code actually runs.
AQUA.HELP_LINES = [
  'WASD / arrows walk · Shift creeps · A almanac · K keeper watch · B bosses',
  'Red cone = seen. Suspicion climbs in it, cools in shadow.',
  'Tank-shadow hides you. The dashed ghost is where it lands in 3.1 s.',
  'NEXT MOVE prints who turns next, and when. Wait for it.',
  'At the golden koi: 1 BANK $720 · 2 CARRY x1.75 = $1,260, alarm +12%',
  '3 INK VEIL -$90 hides you 6 s. Seen while carrying drops it all.',
  'Q bubble lure -$25 · F ink veil -$90 · E wet-floor dash -$40',
  'Seen seals the EXIT 8 s. Recover, cool down, leave. No insta-fail.',
  'A near miss over 60% is remembered: that keeper walks 18% faster.',
  '384 levels · 1,152 medals · 24 bosses · bot proof 384/384 unseen.'
];
AQUA.drawHelp = function (ctx) {
  AQUA.drawScene(ctx, AQUA.level, { deciding: false });
  ctx.fillStyle = 'rgba(2,14,22,0.84)'; ctx.fillRect(0, 84, 1024, 512);
  ctx.textAlign = 'left'; ctx.fillStyle = '#ffd166';
  ctx.font = '900 40px system-ui, sans-serif';
  ctx.fillText('HOW TO STEAL A KOI', 70, 150);
  ctx.font = '700 24px system-ui, sans-serif'; ctx.fillStyle = '#eafcff';
  AQUA.HELP_LINES.forEach((line, i) =>
    ctx.fillText(line, 70, 205 + i * 38));
};
