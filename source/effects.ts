// Theme effects, footsteps, and particles.
function addSparkBurst(x: number, y: number, count: number, color: string): void {
  for (let i = 0; i < count; i++) {
    const ang = rand(0, TAU);
    const speed = rand(40, 150);
    sparks.push({
      x, y,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed + rand(10, 40),
      ttl: rand(0.35, 0.6),
      life: 0,
      size: rand(2, 5),
      color,
      kind: 'spark',
      spin: rand(-4, 4),
    });
  }
}

function addSeasonBurst(x: number, y: number, intensity = 1): void {
  const count = Math.round(8 * intensity);
  for (let i = 0; i < count; i++) {
    const ang = rand(-0.15 * Math.PI, 1.15 * Math.PI);
    const speed = rand(55, 170) * intensity;
    let kind: SparkKind = 'spark';
    let color = '#ffffff';
    if (isUnlockableWorld(selectedTheme)) { kind = selectedTheme; color = themeMeta().accent; }
    else if (baseSeason(selectedTheme) === 'winter') { kind = 'snow'; color = i % 3 === 0 ? '#d8f5ff' : '#ffffff'; }
    else if (baseSeason(selectedTheme) === 'spring') { kind = i % 3 === 0 ? 'droplet' : 'petal'; color = kind === 'droplet' ? '#8ddcff' : (i % 2 ? '#ffd0e8' : '#ffffff'); }
    else if (baseSeason(selectedTheme) === 'summer') { kind = 'pollen'; color = i % 3 === 0 ? '#fff7b8' : '#ffd75c'; }
    else { kind = 'leaf'; color = ['#d94f2e','#ef8b35','#f1b548','#9d5b2b'][i % 4]; }
    sparks.push({
      x, y,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed + rand(25, 75),
      ttl: rand(0.45, 0.95),
      life: 0,
      size: rand(2.5, 6.5),
      color,
      kind,
      spin: rand(-6, 6),
    });
  }
}

function emitGroundStep(): void {
  const side = groundStepSide;
  groundStepSide *= -1;
  const x = cat.x + side * 17;
  groundMarks.push({ x, age: 0, life: baseSeason(selectedTheme) === 'winter' ? 4 : 2.6, side, theme: selectedTheme });
  if (groundMarks.length > 40) groundMarks.shift();
  const kind: SparkKind = isUnlockableWorld(selectedTheme) ? selectedTheme : baseSeason(selectedTheme) === 'winter' ? 'snow' : baseSeason(selectedTheme) === 'spring' ? 'droplet' : baseSeason(selectedTheme) === 'summer' ? 'pollen' : 'leaf';
  const color = baseSeason(selectedTheme) === 'winter' ? '#eaf7ff' : baseSeason(selectedTheme) === 'spring' ? '#a9e6bb' : baseSeason(selectedTheme) === 'summer' ? '#ffe39a' : '#eaa151';
  for (let i = 0; i < 3; i++) sparks.push({
    x, y: GROUND_Y + 3, vx: rand(-36, 36), vy: rand(15, 58),
    ttl: rand(0.35, 0.7), life: 0, size: rand(1.3, 3), color, kind, spin: rand(-3, 3),
  });
}

function updateGroundTravel(distance: number): void {
  if (distance < 0.25) return;
  groundTravel += distance;
  while (groundTravel >= nextGroundStep) {
    emitGroundStep();
    nextGroundStep += 38;
  }
}

function updateEffects(dt: number): void {
  for (const mark of groundMarks) mark.age += dt;
  groundMarks = groundMarks.filter(mark => mark.age < mark.life);
  for (const s of sparks) {
    s.ttl -= dt;
    s.life += dt;
    s.x += s.vx * dt;
    s.y -= s.vy * dt;
    const gravity = s.kind === 'snow' || s.kind === 'pollen' ? 70 : s.kind === 'leaf' || s.kind === 'petal' ? 120 : 200;
    s.vy -= gravity * dt;
    if (s.kind === 'leaf' || s.kind === 'petal' || s.kind === 'snow') s.vx += Math.sin((s.life * 8) + s.spin) * 14 * dt;
  }
  sparks = sparks.filter(s => s.ttl > 0);
}


function drawFestivalParticle(theme: UnlockableWorldName, radius: number, phase: number): void {
  const r = Math.max(2, radius);
  ctx.lineWidth = Math.max(0.9, r * 0.22);
  if (theme === 'starlight-eve') {
    ctx.beginPath(); ctx.moveTo(0, -r * 1.8); ctx.lineTo(r * 0.28, -r * 0.25);
    ctx.lineTo(r * 1.5, 0); ctx.lineTo(r * 0.28, r * 0.25);
    ctx.lineTo(0, r * 1.8); ctx.lineTo(-r * 0.28, r * 0.25);
    ctx.lineTo(-r * 1.5, 0); ctx.lineTo(-r * 0.28, -r * 0.25); ctx.closePath(); ctx.fill();
  } else if (theme === 'great-egg-hunt') {
    ctx.rotate(Math.sin(phase) * 0.4);
    ctx.beginPath(); ctx.moveTo(0, -r * 1.35);
    ctx.bezierCurveTo(r * 1.4, -r, r * 1.2, r * 1.2, 0, r * 1.3);
    ctx.bezierCurveTo(-r * 1.2, r * 1.2, -r * 1.4, -r, 0, -r * 1.35); ctx.fill();
    ctx.fillStyle = '#f8b6c9'; ctx.beginPath(); ctx.arc(-r * 0.3, r * 0.1, r * 0.2, 0, TAU); ctx.fill();
  } else if (theme === 'fireworks-fair') {
    for (let ray = 0; ray < 7; ray++) { const angle = ray * TAU / 7 + phase * 0.4;
      ctx.beginPath(); ctx.moveTo(Math.cos(angle) * r * 0.55, Math.sin(angle) * r * 0.55);
      ctx.lineTo(Math.cos(angle) * r * 1.8, Math.sin(angle) * r * 1.8); ctx.stroke(); }
  } else if (theme === 'moonlit-masquerade') {
    ctx.beginPath(); ctx.moveTo(-r * 1.6, -r * 0.45); ctx.quadraticCurveTo(0, -r * 1.2, r * 1.6, -r * 0.45);
    ctx.quadraticCurveTo(r * 0.8, r * 1.1, 0, r * 0.55);
    ctx.quadraticCurveTo(-r * 0.8, r * 1.1, -r * 1.6, -r * 0.45); ctx.fill();
    ctx.fillStyle = '#4c3a66'; for (const side of [-1, 1]) {
      ctx.beginPath(); ctx.ellipse(side * r * 0.65, 0, r * 0.26, r * 0.16, 0, 0, TAU); ctx.fill(); }
  } else if (theme === 'great-yarn-tangle') {
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-r * 1.3, -r * 0.35); ctx.quadraticCurveTo(0, -r * 1.2, r * 1.2, r * 0.3);
    ctx.moveTo(-r, r * 0.45); ctx.quadraticCurveTo(0, -r * 0.1, r * 1.4, r * 0.7); ctx.stroke();
  } else if (theme === 'turtleback-world') {
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0);
    ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke();
  } else if (theme === 'cat-lockup-expedition') {
    ctx.beginPath(); ctx.arc(-r * 0.55, -r * 0.7, r * 0.55, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-r * 0.2, -r * 0.3); ctx.lineTo(r * 0.9, r * 0.95);
    ctx.lineTo(r * 1.3, r * 0.55); ctx.moveTo(r * 0.9, r * 0.95); ctx.lineTo(r * 0.55, r * 1.35); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(0, 0, r * 1.25, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.arc(-r * 0.4, -r * 0.4, r * 0.24, 0, TAU); ctx.fill();
  }
}

function drawEffects(): void {
  ctx.save();
  for (const s of sparks) {
    const alpha = Math.max(0, Math.min(1, s.ttl / 0.35));
    const sy = worldToScreenY(s.y);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = s.color;
    ctx.strokeStyle = s.color;
    ctx.translate(s.x, sy);
    ctx.rotate(s.life * s.spin);
    if (isUnlockableWorld(s.kind as ThemeName)) {
      drawFestivalParticle(s.kind as UnlockableWorldName, s.size, s.life);
    } else if (s.kind === 'snow') {
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-s.size, 0); ctx.lineTo(s.size, 0); ctx.stroke(); }
    } else if (s.kind === 'petal') {
      ctx.beginPath(); ctx.ellipse(0, 0, s.size * 1.25, s.size * 0.62, 0.25, 0, TAU); ctx.fill();
    } else if (s.kind === 'droplet') {
      ctx.beginPath(); ctx.moveTo(0, -s.size * 1.4); ctx.bezierCurveTo(s.size, -s.size * 0.3, s.size, s.size, 0, s.size * 1.25); ctx.bezierCurveTo(-s.size, s.size, -s.size, -s.size * 0.3, 0, -s.size * 1.4); ctx.fill();
    } else if (s.kind === 'pollen') {
      ctx.beginPath(); ctx.arc(0, 0, s.size * 0.72, 0, TAU); ctx.fill();
      ctx.globalAlpha *= 0.35; ctx.beginPath(); ctx.arc(0, 0, s.size * 1.8, 0, TAU); ctx.fill();
    } else if (s.kind === 'leaf') {
      ctx.beginPath(); ctx.moveTo(0, -s.size * 1.4); ctx.quadraticCurveTo(s.size * 1.1, -s.size * 0.2, 0, s.size * 1.4); ctx.quadraticCurveTo(-s.size * 1.1, -s.size * 0.2, 0, -s.size * 1.4); ctx.fill();
      ctx.strokeStyle = 'rgba(100,55,22,.45)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(0, -s.size); ctx.lineTo(0, s.size); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(0, 0, s.size, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawSnow(): void {
  ctx.save();
  for (const s of snow) {
    ctx.globalAlpha = s.alpha;
    if (isUnlockableWorld(selectedTheme)) {
      ctx.save(); ctx.translate(s.x, s.y);
      ctx.rotate(selectedTheme === 'fireworks-fair' ? 0 : Math.sin(s.phase) * 0.22);
      ctx.fillStyle = selectedTheme === 'great-egg-hunt' ? '#fff0bd'
        : selectedTheme === 'moonlit-masquerade' ? '#efc79a'
        : selectedTheme === 'great-yarn-tangle' ? '#e7a49e'
        : selectedTheme === 'turtleback-world' ? '#e0e99c'
        : selectedTheme === 'cat-lockup-expedition' ? '#ffdc8d'
        : selectedTheme === 'moonlit-aquarium' ? '#c2edff' : themeMeta().accent;
      ctx.strokeStyle = selectedTheme === 'moonlit-aquarium' ? '#c2edff' : ctx.fillStyle;
      drawFestivalParticle(selectedTheme, s.r * (selectedTheme === 'cat-lockup-expedition' ? 2 : 1.4), s.phase);
      ctx.restore();
    } else if (baseSeason(selectedTheme) === 'winter') {
      ctx.fillStyle = '#effbff';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fill();
    } else if (baseSeason(selectedTheme) === 'spring') {
      ctx.strokeStyle = 'rgba(205,232,255,.70)';
      ctx.lineWidth = Math.max(1, s.r * 0.8);
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.drift * 0.16, s.y + s.speed * 0.12); ctx.stroke();
      if ((s.phase * 10) % 9 < 1.8) { ctx.fillStyle = 'rgba(255,221,238,.55)'; ctx.beginPath(); ctx.arc(s.x + 2, s.y + 1, Math.max(1.5, s.r*0.7), 0, TAU); ctx.fill(); }
    } else if (baseSeason(selectedTheme) === 'summer') {
      ctx.fillStyle = 'rgba(255,245,165,.72)';
      ctx.beginPath(); ctx.ellipse(s.x, s.y, s.r * 1.3, s.r * 0.7, s.phase, 0, TAU); ctx.fill();
    } else {
      ctx.fillStyle = ['#f5b14c','#c84d2d','#d8a53e','#9f6b2e'][Math.floor((s.phase / TAU) * 4) % 4];
      ctx.beginPath();
      ctx.moveTo(s.x, s.y - s.r * 1.6);
      ctx.quadraticCurveTo(s.x + s.r * 1.6, s.y - s.r * 0.4, s.x + s.r, s.y + s.r * 1.5);
      ctx.quadraticCurveTo(s.x, s.y + s.r * 0.9, s.x - s.r, s.y + s.r * 1.5);
      ctx.quadraticCurveTo(s.x - s.r * 1.6, s.y - s.r * 0.4, s.x, s.y - s.r * 1.6);
      ctx.fill();
    }
  }
  ctx.restore();
  if (selectedTheme === 'fireworks-fair' && cameraY > 7000) {
    const age = elapsed % 5.7;
    if (age < 1.2) {
      const burst = Math.floor(elapsed / 5.7);
      const x = width * (0.28 + winterSkyHash(burst * 29) * 0.44);
      const y = height * (0.24 + winterSkyHash(burst * 47) * 0.22);
      const radius = 18 + age * 31;
      ctx.save();
      ctx.globalAlpha = Math.min(0.50, age * 1.4) * (1 - age / 1.2);
      ctx.strokeStyle = burst % 2 ? '#ffcf87' : '#c8deff';
      ctx.lineWidth = 2;
      for (let ray = 0; ray < 10; ray++) {
        const angle = ray * TAU / 10;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(angle) * radius * 0.5, y + Math.sin(angle) * radius * 0.5);
        ctx.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
}



// Ambient weather and airborne visitor motion.
function updateSnow(dt: number): void {
  for (const s of snow) {
    s.phase += dt * (baseSeason(selectedTheme) === 'summer' ? 1.3 : 0.6);
    s.y += s.speed * dt;
    s.x += Math.sin(s.phase) * s.drift * dt;
    if (baseSeason(selectedTheme) === 'spring') s.x -= 20 * dt;
    if (baseSeason(selectedTheme) === 'autumn') s.x += Math.sin(s.phase * 1.6) * 18 * dt;
    if ((s.speed < 0 ? s.y < -12 : s.y > height + 12) || s.x < -20 || s.x > width + 20) {
      s.y = s.speed < 0 ? height + 12 : -12; s.x = Math.random() * width;
    }
  }
  if (state === 'playing' || state === 'falling') {
    for (const m of moths) {
      if (!m.alive) continue;
      const sy = worldToScreenY(mothWorldY(m));
      // Choose an intercept altitude once, before the bird enters. Keeping it
      // fixed in world space lets a falling cat meet it by steering; a lane
      // tied to cameraY follows the cat and appears to dodge contact.
      if (m.flightWorldY === undefined) {
        if (sy < height * 0.10 || sy > height * 0.90) continue;
        // Enter from the closer edge, giving the player time to steer toward
        // a visible crossing instead of watching the target pass far away.
        const direction = cat.x <= width * 0.5 ? 1 : -1;
        const speed = Math.abs(m.vx);
        m.vx = speed * direction;
        m.x = direction > 0 ? -speed * 0.25 - 70 : width + speed * 0.25 + 70;
        m.prevX = m.x;
        const timeToCatX = Math.min(1.1, Math.abs(cat.x - m.x) / speed);
        const fallEndVelocity = Math.max(-descentSpeedLimit(cat.y),
          cat.vy + PHYS.gravity * timeToCatX);
        const projectedTravel = cat.vy >= 0
          ? Math.min(900, cat.vy) * timeToCatX * 0.7
          : (cat.vy + fallEndVelocity) * 0.5 * timeToCatX;
        m.flightWorldY = Math.max(GROUND_Y + 80,
          cat.y + cat.h * 0.48 + projectedTravel);
      }
      m.y = m.flightWorldY + fieldDrop;
      m.prevX = m.x;
      m.phase += dt * 7;
      m.x += m.vx * dt;
      const warningDistance = Math.abs(m.vx) * 0.45;
      const entering = m.vx > 0 ? m.x >= -warningDistance : m.x <= width + warningDistance;
      if (!m.warned && entering) {
        m.warned = true;
        const cueScreenY = Math.max(148, Math.min(height - 80, worldToScreenY(mothWorldY(m))));
        const cueWorldY = cameraY + height - 84 - cueScreenY;
        addSparkBurst(m.vx > 0 ? 85 : width - 85, cueWorldY, 10, themeMeta().accent);
        ping(620, 0.014, 0.11, 'sine');
      }
      if ((m.vx > 0 && m.x > width + 110) || (m.vx < 0 && m.x < -110)) m.alive = false;
    }
  }
}
