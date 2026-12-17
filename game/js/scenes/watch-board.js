// Keeper Watch board: every guard's state on one screen —
// suspicion, who turns next and when, who remembers you.
// Same numbers the NEXT MOVE panel and detection code run;
// this is the planning screen behind the cover decision.
AQUA.keeperState = function (g) {
  if (g.suspicion > 60) return 'NEAR MISS — REMEMBERS +18%';
  if (g.suspicion > 35) return 'WARY — LOSING INTEREST SLOWLY';
  if (g.suspicion > 10) return 'CURIOUS — COOLING IN SHADOW';
  return 'PATROLLING — HAS NOT SEEN YOU';
};
AQUA.drawWatchBoard = function (ctx) {
  const level = AQUA.level;
  AQUA.drawScene(ctx, level, { deciding: false });
  ctx.fillStyle = 'rgba(2,14,22,0.97)'; ctx.fillRect(0, 84, 1024, 512);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd166'; ctx.font = '900 42px system-ui, sans-serif';
  ctx.fillText('KEEPER WATCH — WHO TURNS NEXT', 512, 140);
  ctx.fillStyle = '#9fd8e8'; ctx.font = '800 23px system-ui, sans-serif';
  ctx.fillText('Tank-shadow lands in 3.1 s · seen seals the EXIT 8 s · no insta-fail', 512, 174);
  level.guards.forEach((g, i) => {
    const y = 196 + i * 118;
    ctx.fillStyle = 'rgba(10,44,62,0.96)';
    ctx.beginPath(); ctx.roundRect(56, y, 912, 104, 14); ctx.fill();
    ctx.strokeStyle = g.suspicion > 60 ? '#ff5964' : 'rgba(150,220,240,0.55)';
    ctx.lineWidth = 3; ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = '#fff';
    ctx.font = '900 38px system-ui, sans-serif';
    ctx.fillText(g.name, 84, y + 46);
    ctx.fillStyle = '#ffd166'; ctx.font = '800 21px system-ui, sans-serif';
    ctx.fillText(AQUA.keeperState(g), 84, y + 80);
    // Suspicion bar: red fills toward the 100% seen line.
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.beginPath(); ctx.roundRect(430, y + 22, 300, 26, 13); ctx.fill();
    ctx.fillStyle = g.suspicion > 60 ? '#ff5964' : '#ffb703';
    ctx.beginPath();
    ctx.roundRect(430, y + 22, Math.max(26, 300 * g.suspicion / 100), 26, 13);
    ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '900 30px system-ui, sans-serif';
    ctx.fillText(Math.round(g.suspicion) + '%', 744, y + 46);
    ctx.fillStyle = '#9fd8e8'; ctx.font = '800 21px system-ui, sans-serif';
    ctx.fillText('turns in ' + AQUA.nextTurnIn(g).toFixed(1) + 's · ' +
      g.trait + ' · cone ' + g.cone, 430, y + 82);
  });
  ctx.textAlign = 'center'; ctx.fillStyle = '#fff';
  ctx.font = '800 22px system-ui, sans-serif';
  ctx.fillText('Wait for the turn. Cross in tank-shadow. Leave by the green EXIT.', 512, 584);
};
