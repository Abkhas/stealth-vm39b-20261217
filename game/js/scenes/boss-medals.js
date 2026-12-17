// Bosses + Medals ledger: night 16 of every wing, its head
// keeper walks the floor himself — 24 named bosses. Three
// medals a night (unseen / golden / swift) x 384 nights is
// the 1,152 on the cover; the tests below are AQUA.MEDALS.
AQUA.drawBossMedals = function (ctx) {
  AQUA.drawScene(ctx, AQUA.level, { deciding: false });
  ctx.fillStyle = 'rgba(2,14,22,0.97)'; ctx.fillRect(0, 84, 1024, 512);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd166'; ctx.font = '900 42px system-ui, sans-serif';
  ctx.fillText('24 BOSSES · 1,152 MEDALS', 512, 140);
  // Left card: tonight's boss, night 16 of this wing.
  const wingIdx = Math.floor((AQUA.level.levelNo - 1) / 16) % 24;
  ctx.fillStyle = 'rgba(90,20,28,0.96)';
  ctx.beginPath(); ctx.roundRect(48, 168, 440, 252, 16); ctx.fill();
  ctx.strokeStyle = '#ff5964'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#ff8fa3'; ctx.font = '900 23px system-ui, sans-serif';
  ctx.fillText('NIGHT 16 — THE BOSS WALKS', 268, 208);
  ctx.fillStyle = '#fff'; ctx.font = '900 34px system-ui, sans-serif';
  const boss = AQUA.BOSSES[wingIdx];
  ctx.fillText(boss.toUpperCase(), 268, 256);
  ctx.fillStyle = '#ffd166'; ctx.font = '800 23px system-ui, sans-serif';
  ctx.fillText(AQUA.WINGS[wingIdx].name + ' · longest cone in the wing', 268, 296);
  ctx.fillStyle = '#eafcff'; ctx.font = '700 22px system-ui, sans-serif';
  ctx.fillText('Remembers a near miss: +18% faster', 268, 338);
  ctx.fillText('Bank $720 — or carry $1,260 past him', 268, 372);
  // Right card: the three medals, priced in risk not dollars.
  ctx.fillStyle = 'rgba(10,44,62,0.96)';
  ctx.beginPath(); ctx.roundRect(520, 168, 456, 252, 16); ctx.fill();
  ctx.strokeStyle = 'rgba(150,220,240,0.55)'; ctx.stroke();
  ctx.fillStyle = '#ffd166'; ctx.font = '900 23px system-ui, sans-serif';
  ctx.fillText('THREE MEDALS EVERY NIGHT', 748, 208);
  AQUA.MEDALS.forEach((m, i) => {
    const y = 252 + i * 54;
    ctx.textAlign = 'left'; ctx.fillStyle = '#ffd166';
    ctx.font = '900 28px system-ui, sans-serif';
    ctx.fillText('* ' + m.name.toUpperCase(), 552, y);
    ctx.fillStyle = '#eafcff'; ctx.font = '700 21px system-ui, sans-serif';
    ctx.fillText(m.blurb, 552, y + 28);
  });
  ctx.textAlign = 'center';
  // All 24 boss names, so the scale is shown, not claimed.
  ctx.fillStyle = '#9fd8e8'; ctx.font = '800 19px system-ui, sans-serif';
  for (let r = 0; r < 3; r++) {
    const names = AQUA.BOSSES.slice(r * 8, r * 8 + 8)
      .map(b => b.split(' ').slice(-1)[0].toUpperCase()).join(' · ');
    ctx.fillText(names, 512, 462 + r * 34);
  }
  ctx.fillStyle = '#fff'; ctx.font = '900 24px system-ui, sans-serif';
  ctx.fillText('384 nights x 3 medals = 1,152 · streak ' +
    AQUA.progress.streak + ' · $' + AQUA.progress.banked + ' banked', 512, 584);
};
