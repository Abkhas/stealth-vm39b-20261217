// Night Almanac: the level-select map. 24 wings, 16 nights
// each, one named boss waiting on night 16 of every wing.
// Every count on this screen is summed from AQUA.WINGS, the
// same table level generation and verify.mjs read.
AQUA.drawAlmanac = function (ctx) {
  AQUA.drawScene(ctx, AQUA.level, { deciding: false });
  ctx.fillStyle = 'rgba(2,14,22,0.97)'; ctx.fillRect(0, 84, 1024, 512);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd166'; ctx.font = '900 44px system-ui, sans-serif';
  ctx.fillText('THE NIGHT ALMANAC', 512, 140);
  ctx.fillStyle = '#eafcff'; ctx.font = '900 27px system-ui, sans-serif';
  ctx.fillText('24 WINGS x 16 NIGHTS = 384 LEVELS · 1,152 MEDALS · 24 BOSSES', 512, 178);
  const current = Math.floor((AQUA.progress.level - 1) / 16);
  AQUA.WINGS.forEach((wing, i) => {
    const x = 36 + (i % 4) * 240, y = 198 + Math.floor(i / 4) * 64;
    const lit = i === current, done = i < current;
    ctx.fillStyle = lit ? '#ffd166' : done ? 'rgba(14,124,134,0.95)'
      : 'rgba(20,80,100,0.92)';
    ctx.beginPath(); ctx.roundRect(x, y, 228, 56, 10); ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = lit ? '#3a2a00' : '#eafcff';
    const title = (i + 1) + '. ' + wing.name.toUpperCase();
    ctx.font = '900 ' + (title.length > 19 ? 15 : 18) + 'px system-ui, sans-serif';
    ctx.fillText(title, x + 12, y + 24);
    ctx.font = '700 15px system-ui, sans-serif';
    ctx.fillStyle = lit ? '#5a4300' : '#9fd8e8';
    ctx.fillText('16 nights · boss ' +
      (AQUA.BOSSES[i] || '').split(' ').slice(-1)[0], x + 12, y + 46);
    ctx.textAlign = 'right';
    ctx.fillStyle = lit ? '#3a2a00' : '#ffd166';
    ctx.font = '900 15px system-ui, sans-serif';
    ctx.fillText(done ? '***' : lit ? 'YOU' : '', x + 216, y + 46);
  });
  ctx.textAlign = 'center'; ctx.fillStyle = '#fff';
  ctx.font = '800 21px system-ui, sans-serif';
  ctx.fillText('Steal each wing\'s golden koi. Bank $720 — or carry x1.75 = $1,260.', 512, 592);
};
