// Boot + frozen screenshot states. ?shot=1..8 renders the
// exact frames the contact judgesheet uses: the decision at
// the koi, seen-and-recovering, carrying, title, almanac,
// keeper watch, bosses+medals, help codex.
AQUA.setupShot = function (n) {
  AQUA.load();
  AQUA.progress.memory = { VERA: true };
  if (n === 1) {
    const level = AQUA.newNight(1);
    level.seconds = 31;
    level.hero.x = 428; level.hero.y = 318;
    level.shadePhase = Math.asin(AQUA.clamp(
      (428 - (318 - 320) * 0.35 - 470) / 190, -1, 1)) - 31 * 0.11;
    const vera = level.guards[0];
    vera.x = 612; vera.y = 300; vera.angle = Math.PI;
    vera.suspicion = 78; vera.wp = 1;
    vera.route[1] = { x: vera.x - 65, y: vera.y };
    level.guards[1].x = 252; level.guards[1].y = 322;
    level.guards[1].angle = -0.35; level.guards[1].suspicion = 12;
    level.guards[1].wp = 1;
    level.guards[2].x = 800; level.guards[2].y = 470;
    level.guards[2].angle = Math.PI; level.guards[2].suspicion = 34;
    level.guards[2].wp = 2;
    AQUA.deciding = true; AQUA.state = 'play';
  } else if (n === 2) {
    const level = AQUA.newNight(1);
    level.seconds = 44;
    level.hero.x = 700; level.hero.y = 330;
    level.shadePhase = Math.asin(AQUA.clamp(
      (700 - (330 - 320) * 0.35 - 470) / 190, -1, 1)) - 44 * 0.11;
    level.guards[0].x = 590; level.guards[0].y = 320;
    level.guards[0].angle = 0; level.guards[0].suspicion = 55;
    level.guards[1].suspicion = 20; level.guards[1].wp = 1;
    level.guards[2].suspicion = 41; level.guards[2].wp = 2;
    level.guards[0].wp = 1;
    level.guards[0].route[1] = { x: level.guards[0].x + 69,
                                 y: level.guards[0].y };
    AQUA.sealExit(level, 8);
    AQUA.banner = AQUA.ledgerLine('seen');
    AQUA.bannerUntil = 999; AQUA.deciding = false; AQUA.state = 'play';
  } else if (n === 3) {
    const level = AQUA.newNight(17);
    level.seconds = 58; level.alarm = 12;
    level.hero.x = 820; level.hero.y = 340;
    level.hero.hasKoi = true; level.hero.carrying = true;
    level.decided = true; level.koi.taken = true;
    level.shadePhase = Math.asin(AQUA.clamp(
      (820 - (340 - 320) * 0.35 - 470) / 190, -1, 1)) - 58 * 0.11;
    level.guards[0].x = 640; level.guards[0].y = 310;
    level.guards[0].angle = 0.2; level.guards[0].suspicion = 63;
    level.guards[1].suspicion = 18; level.guards[1].wp = 2;
    level.guards[2].suspicion = 47; level.guards[2].wp = 2;
    level.guards[0].wp = 1;
    level.guards[0].route[1] = { x: level.guards[0].x + 64,
                                 y: level.guards[0].y };
    level.guards[2].x = 850; level.guards[2].y = 500;
    level.guards[2].angle = -Math.PI / 2;
    AQUA.deciding = false; AQUA.state = 'play';
  } else if (n === 5) {
    AQUA.progress.level = 17;
    AQUA.newNight(17);
    AQUA.level.seconds = 12;
    AQUA.state = 'almanac';
  } else if (n === 6) {
    AQUA.setupShot(1);
    const tomo = AQUA.level.guards[1], silas = AQUA.level.guards[2];
    tomo.route[tomo.wp] = { x: tomo.x + 99, y: tomo.y };
    silas.route[silas.wp] = { x: silas.x - 76, y: silas.y };
    AQUA.state = 'watch';
  } else if (n === 7) {
    AQUA.progress.streak = 6; AQUA.progress.banked = 4320;
    AQUA.newNight(16);
    AQUA.level.seconds = 12;
    AQUA.state = 'boss';
  } else if (n === 8) {
    AQUA.newNight(1);
    AQUA.level.seconds = 12;
    AQUA.state = 'help';
  } else {
    AQUA.newNight(1);
    AQUA.level.seconds = 12;
    AQUA.state = 'title';
  }
};
AQUA.boot = function () {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const shot = new URLSearchParams(location.search).get('shot');
  AQUA.load();
  if (shot) {
    AQUA.setupShot(parseInt(shot, 10));
    if (AQUA.state === 'title') AQUA.drawTitle(ctx);
    else if (AQUA.state === 'almanac') AQUA.drawAlmanac(ctx);
    else if (AQUA.state === 'watch') AQUA.drawWatchBoard(ctx);
    else if (AQUA.state === 'boss') AQUA.drawBossMedals(ctx);
    else if (AQUA.state === 'help') AQUA.drawHelp(ctx);
    else AQUA.drawPlay(ctx);
    return;
  }
  AQUA.bindInput();
  AQUA.newNight(AQUA.progress.level);
  AQUA.state = 'title';
  let last = performance.now();
  const frame = now => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const pressed = AQUA.pressed;
    if (AQUA.state === 'title') {
      AQUA.level.seconds += dt;
      if (pressed.enter) { AQUA.newNight(AQUA.progress.level); }
      if (pressed.h) AQUA.state = 'help';
      if (pressed.a) AQUA.state = 'almanac';
      if (pressed.k) AQUA.state = 'watch';
      if (pressed.b) AQUA.state = 'boss';
      AQUA.consumePressed();
      AQUA.drawTitle(ctx);
    } else if (AQUA.state === 'help') {
      if (pressed.h || pressed.enter || pressed.escape) AQUA.state = 'title';
      AQUA.consumePressed();
      AQUA.drawHelp(ctx);
    } else if (['almanac', 'watch', 'boss'].includes(AQUA.state)) {
      if (pressed.escape || pressed.enter) AQUA.state = 'title';
      AQUA.consumePressed();
      if (AQUA.state === 'almanac') AQUA.drawAlmanac(ctx);
      else if (AQUA.state === 'watch') AQUA.drawWatchBoard(ctx);
      else if (AQUA.state === 'boss') AQUA.drawBossMedals(ctx);
      else AQUA.drawTitle(ctx);
    } else if (AQUA.state === 'results') {
      if (pressed.enter) AQUA.newNight(AQUA.progress.level);
      AQUA.consumePressed();
      AQUA.drawResults(ctx);
    } else {
      AQUA.updatePlay(dt);
      AQUA.drawPlay(ctx);
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
};
addEventListener('DOMContentLoaded', AQUA.boot);
