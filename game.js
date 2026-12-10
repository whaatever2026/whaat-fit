'use strict';
(() => {
  const $ = id => document.getElementById(id);
  let g = null;
  try { g = $('track').getContext('2d'); } catch (_) {}
  const settings = ['pos', 'area', 'level', 'mode', 'duration'];
  const storageKey = 'whaat-fit.progress.v1';
  const saved = { xp: 0, sessions: 0, positions: [], history: [] };
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (data) {
      saved.xp = Number.isSafeInteger(data.xp) && data.xp >= 0 ? data.xp : 0;
      saved.sessions = Number.isSafeInteger(data.sessions) && data.sessions >= 0 ? data.sessions : 0;
      saved.positions = ['Chair', 'Floor', 'Bed'].filter(x => Array.isArray(data.positions) && data.positions.includes(x));
      saved.history = (Array.isArray(data.history) ? data.history : []).filter(row =>
        row && typeof row.at === 'string' && Number.isFinite(Date.parse(row.at)) &&
        typeof row.position === 'string' && typeof row.area === 'string' &&
        typeof row.level === 'string' && Number.isFinite(row.xp)).slice(0, 100);
    }
  } catch (_) { $('storage-status').hidden = false; }

  let seq = [], total = 60, t = 0, previous = null, running = false, started = false,
      finalized = false, raf = 0, announced = null, activeSeconds = 0, buildOptions;
  const skipped = new Set();
  const xp = () => Math.floor((activeSeconds + 1e-7) / 3);
  const write = (id, value) => { if ($(id).textContent !== value) $(id).textContent = value; };
  function renderHistory() {
    write('summary', saved.sessions + ' finished workouts · ' + saved.xp + ' total XP');
    const badges = [];
    if (saved.sessions >= 1) badges.push('First Workout');
    if (saved.sessions >= 3) badges.push('Three and Counting');
    if (saved.positions.length === 3) badges.push('All Three Positions');
    if (saved.xp >= 100) badges.push('100 XP Club');
    write('badges', badges.length ? 'Achievements: ' + badges.join(' · ') : 'Finish a workout to earn your first achievement.');
    const list = $('history');
    list.textContent = '';
    for (const row of saved.history.slice(0, 12)) {
      const item = document.createElement('li');
      item.textContent = new Date(row.at).toLocaleDateString() + ': ' + row.position + ' · ' +
          row.area + ' · ' + row.level + ' · ' + row.xp + ' XP';
      list.appendChild(item);
    }
  }
  function build() {
    seq = [];
    total = Number($('duration').value);
    const level = WHAAT_LEVELS[$('level').value];
    const position = $('pos').value;
    const area = $('area').value;
    const mode = $('mode').value;
    const groups = area === 'Mixed' ? ['Arms', 'Legs', 'Core'] : [area];
    buildOptions = {position, area, level: level.name};
    let s = 0;
    function add(name, desc, duration, kind, beat = 0) {
      duration = Math.min(duration, total - s);
      if (duration > 0) { seq.push({ name, desc, s, duration, kind, beat }); s += duration; }
    }
    add('GET READY', 'Settle into a comfortable, supported position.', 5, 'rest');
    let i = 0;
    while (s < total) {
      const group = groups[i % groups.length];
      const hold = mode === 'Hold and release' || (mode === 'Mixed' && i % 2 === 0);
      const [name, desc] = WHAAT_EXERCISES[position][group][hold ? 'hold' : 'move'];
      const interval = hold ? Math.min(level.hold, Math.max(0, total-s-5)) :
          Math.min(level.move, Math.floor(Math.max(0, total-s-5)/level.beat)*level.beat);
      if (interval < (hold ? 3 : level.beat)) {
        add('REST', 'Relax and breathe normally.', total-s, 'rest');
        break;
      }
      add(name, desc, interval, hold ? 'hold' : 'move', level.beat);
      add('REST', 'Relax and breathe normally. Take more time if you need it.', level.rest, 'rest');
      i++;
    }
  }
  const current = () => seq.find(x => t >= x.s && t < x.s + x.duration);
  const clock = sec => Math.floor(sec / 60) + ':' + String(Math.floor(sec % 60)).padStart(2, '0');
  function draw() {
    const cue = current();
    if (g) {
      g.clearRect(0,0,600,110); g.fillStyle = '#ccb8e2'; g.fillRect(0,54,600,2);
      for (const segment of seq) {
        const left = 100 + (segment.s - t) * 48, width = segment.duration * 48 - 4;
        if (left + width < 0 || left > 600) continue;
        g.fillStyle = segment.kind === 'rest' ? '#4c6960' : '#713bac';
        g.beginPath();
        if (typeof g.roundRect === 'function') g.roundRect(left,35,width,40,10);
        else g.rect(left,35,width,40);
        g.fill();
        g.fillStyle = 'white'; g.font = 'bold 16px system-ui';
        const x = Math.max(0,left);
        g.save(); g.beginPath(); g.rect(x,35,Math.max(0,Math.min(600,left+width)-x),40);
        g.clip(); g.fillText(segment.name, Math.max(left+10,110),60); g.restore();
      }
      g.strokeStyle='#aa66e4'; g.lineWidth=4; g.beginPath(); g.arc(100,55,43,0,Math.PI*2); g.stroke();
    }
    write('clock', clock(t)+' / '+clock(total));
    $('progress').value = t/total;
    write('score', xp() + ' session XP');
    if (!started) return;
    if (t >= total) {
      write('cue', 'Mission complete!'); write('instruction','Enjoy a comfortable rest.');
      write('beat',''); write('announce','Mission complete!');
    } else if (cue) {
      if (cue !== announced) {
        write('announce', cue.name + '. ' + cue.desc);
        announced = cue;
      }
      const elapsed = t-cue.s;
      write('cue', cue.name + ' · ' + Math.ceil(cue.duration-elapsed) + 's');
      write('instruction',cue.desc);
      if (cue.kind === 'move') {
        const rep = 1+Math.floor(elapsed/cue.beat);
        const count = Math.max(1, Math.floor(cue.duration/cue.beat));
        const direction = elapsed%cue.beat < cue.beat/2 ? 'Move' : 'Return';
        write('beat',rep > count ? 'Settle' : 'Rep '+rep+' of '+count+' · '+direction);
      } else write('beat',cue.kind==='hold'?'Steady hold · keep breathing':'');
    }
  }
  function finish() {
    running=false;
    cancelAnimationFrame(raf);
    write('start','Play again');
    $('skip').disabled=true;
    settings.forEach(k=>$(k).disabled=false);
    if (finalized) return;
    finalized=true;
    if (xp()===0) return;
    saved.xp+=xp(); saved.sessions+=1;
    if (!saved.positions.includes(buildOptions.position)) saved.positions.push(buildOptions.position);
    saved.history.unshift({...buildOptions,at:new Date().toISOString(),xp:xp()});
    saved.history=saved.history.slice(0,100);
    try { localStorage.setItem(storageKey, JSON.stringify(saved)); }
    catch (_) { $('storage-status').hidden=false; }
    renderHistory();
  }
  function tick(now) {
    if (!running) return;
    if (previous !== null) {
      const next = Math.min(total,t+Math.min(.25,Math.max(0,(now-previous)/1000)));
      for (const c of seq) {
        if (c.kind==='rest' || skipped.has(c)) continue;
        activeSeconds+=Math.max(0,Math.min(next,c.s+c.duration)-Math.max(t,c.s));
      }
      t = next;
    }
    previous=now;
    draw();
    if (t>=total) { finish(); return; }
    raf=requestAnimationFrame(tick);
  }
  function reset() {
    running=false; started=false; finalized=false; cancelAnimationFrame(raf);
    t=0; previous=null; activeSeconds=0; announced=null; skipped.clear();
    settings.forEach(k=>$(k).disabled=false); build(); draw();
    write('cue','Ready?'); write('instruction','Press Play when comfortable.');
    write('beat',''); write('announce',''); write('start','Play'); $('skip').disabled=true;
  }
  function pause() { running=false; cancelAnimationFrame(raf); write('start','Resume'); }
  $('start').onclick=()=>{
    if (running) { pause(); return; }
    if (t>=total) reset();
    running=true; started=true; previous=null;
    settings.forEach(k=>$(k).disabled=true);
    write('start','Pause'); $('skip').disabled=false;
    draw(); raf=requestAnimationFrame(tick);
  };
  $('reset').onclick=reset;
  $('skip').onclick=()=>{
    if (!started || t>=total) return;
    const c=current();
    if(c){ skipped.add(c); t=c.s+c.duration; previous=null; draw(); if(t>=total) finish(); }
  };
  settings.forEach(k=>$(k).onchange=reset);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)pause();});
  renderHistory();
  reset();
})();
