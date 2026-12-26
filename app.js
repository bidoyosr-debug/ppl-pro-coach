(() => {
  const DATA = window.APP_DATA;
  const STORE_KEY = 'ppl_pro_coach_state_v2';

  const defaultState = () => ({
    program: 'vol2',
    dayId: 'push1',
    logs: {},            // exId -> [{ w: '', r: '', done: false }]
    prevLogs: {},        // exId -> [{ w: '', r: '' }] from last saved session
    bestPRs: {},         // exId -> { w: number, r: number, date: string }
    swapped: {},         // exId -> boolean
    sessionNote: '',
    history: [],
    weighIns: [
      { date: '2026-09-15', weight: 119.3 },
      { date: '2026-10-26', weight: 113.2 },
      { date: '2026-12-13', weight: 104.7 }
    ],
    inbodyEntries: [...DATA.inbody.history],
    dailyByDate: {}
  });

  let state = loadState();
  let mediaUrls = {};
  let pendingMediaExId = null;
  let restTimer = null;
  let restLeft = 120;
  let workoutStartMs = null;
  let workoutClockTimer = null;
  let deferredInstallPrompt = null;
  let calcMode = 'hammer';
  let openWarmups = {};

  function loadState() {
    try {
      // Migrate v1 if exists
      const raw = localStorage.getItem(STORE_KEY) || localStorage.getItem('ppl_pro_coach_state_v1');
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      toast('تعذر الحفظ — تحقق من مساحة الجهاز');
    }
  }

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getTodayObj() {
    const key = todayStr();
    if (!state.dailyByDate[key]) state.dailyByDate[key] = { waterL: 0, checks: {} };
    return state.dailyByDate[key];
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ===== Workout Duration Clock =====
  function ensureWorkoutClock() {
    if (workoutStartMs) return;
    workoutStartMs = Date.now();
    clearInterval(workoutClockTimer);
    workoutClockTimer = setInterval(() => {
      const sec = Math.floor((Date.now() - workoutStartMs) / 1000);
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      const el = document.getElementById('workoutClock');
      if (el) el.textContent = `⏱ ${m}:${s}`;
    }, 1000);
  }

  // ===== IndexedDB for custom offline gym videos/GIFs/photos =====
  const DB_NAME = 'ppl_pro_media_db';
  const DB_STORE = 'media';
  let idb = null;

  function openMediaDB() {
    return new Promise((resolve) => {
      if (!('indexedDB' in window)) return resolve(null);
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(DB_STORE)) req.result.createObjectStore(DB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
  }

  async function saveMediaBlob(exId, file) {
    if (!idb) idb = await openMediaDB();
    if (!idb) return false;
    return new Promise((resolve) => {
      const tx = idb.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).put({ blob: file, type: file.type, name: file.name }, exId);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }

  async function deleteMediaBlob(exId) {
    if (!idb) idb = await openMediaDB();
    if (!idb) return;
    const tx = idb.transaction(DB_STORE, 'readwrite');
    tx.objectStore(DB_STORE).delete(exId);
    if (mediaUrls[exId]) {
      URL.revokeObjectURL(mediaUrls[exId].url);
      delete mediaUrls[exId];
    }
  }

  async function loadAllMedia() {
    idb = await openMediaDB();
    if (!idb) return;
    const tx = idb.transaction(DB_STORE, 'readonly');
    const req = tx.objectStore(DB_STORE).openCursor();
    await new Promise((resolve) => {
      req.onsuccess = () => {
        const cur = req.result;
        if (!cur) return resolve();
        if (cur.value && cur.value.blob) {
          mediaUrls[cur.key] = { url: URL.createObjectURL(cur.value.blob), type: cur.value.type || '' };
        }
        cur.continue();
      };
      req.onerror = () => resolve();
    });
  }

  // ===== Rest Timer =====
  function formatTime(sec) {
    return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  }

  function playBeep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 880;
      gain.gain.value = 0.09;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => { osc.stop(); ctx.close(); }, 220);
    } catch {}
    try { if (navigator.vibrate) navigator.vibrate([120, 60, 120]); } catch {}
  }

  function updateRestUI() {
    document.getElementById('restDisplay').textContent = formatTime(Math.max(0, restLeft));
    document.getElementById('restBar').classList.toggle('running', Boolean(restTimer));
  }

  function startRest(seconds) {
    clearInterval(restTimer);
    restLeft = seconds;
    updateRestUI();
    restTimer = setInterval(() => {
      restLeft--;
      if (restLeft <= 0) {
        clearInterval(restTimer);
        restTimer = null;
        restLeft = 0;
        playBeep();
        toast('انتهت الراحة — يلا المجموعة الجاية! 💪');
      }
      updateRestUI();
    }, 1000);
  }

  function stopRest() {
    clearInterval(restTimer);
    restTimer = null;
    updateRestUI();
  }

  // ===== Exercise Logging, PRs & Smart Progression =====
  function ensureExerciseLogs(ex) {
    if (!state.logs[ex.id] || !Array.isArray(state.logs[ex.id])) {
      state.logs[ex.id] = Array.from({ length: ex.sets }, () => ({
        w: ex.lastWeight ? ex.lastWeight.replace(/\s*(كجم|بلاطة).*$/g, '').trim() : '',
        r: '',
        done: false
      }));
    }
    while (state.logs[ex.id].length < ex.sets) {
      state.logs[ex.id].push({ w: '', r: '', done: false });
    }
    return state.logs[ex.id];
  }

  function checkPR(ex, rows) {
    const prevBest = state.bestPRs[ex.id];
    let bestNow = null;
    rows.forEach((row) => {
      const w = parseFloat(row.w);
      const r = parseInt(row.r, 10);
      if (!Number.isNaN(w) && !Number.isNaN(r) && w > 0 && r > 0) {
        if (!bestNow || w > bestNow.w || (w === bestNow.w && r > bestNow.r)) {
          bestNow = { w, r };
        }
      }
    });
    if (!bestNow) return false;
    if (!prevBest) return false;
    return bestNow.w > prevBest.w || (bestNow.w === prevBest.w && bestNow.r > prevBest.r);
  }

  function getVerdict(ex, rows) {
    if (ex.safety === 'danger') {
      return { cls: 'down', text: '⚠ انتبه لأمان الجذع والبطن: اتنفس بزفير سلس وممنوع كتم النفس أو زيادة الحمل.' };
    }
    const filled = rows.filter((x) => x.r !== '' && !Number.isNaN(Number(x.r)));
    if (filled.length === 0) {
      return { cls: '', text: `التارجت: ${ex.sets} × ${ex.repText} | سيب ${ex.rir} قبل الفشل` };
    }
    const reps = filled.map((x) => Number(x.r));
    const allHitTop = filled.length >= ex.sets && reps.every((r) => r >= ex.repMax);
    const anyBelow = reps.some((r) => r < ex.repMin);
    if (allHitTop) {
      return { cls: 'up', text: '✅ كفو! جبت سقف العدات في كل المجموعات — زوّد الوزن/البلاطة المرة الجاية!' };
    }
    if (anyBelow) {
      return { cls: 'down', text: `⚠ أقل من ${ex.repMin} عدات: الوزن تقيل، نزّله خطوة وجرّب توصل ${ex.repMax + 2} عدة أو نزول 3 ثواني على الوزن اللي قبله.` };
    }
    return { cls: 'hold', text: `↗ ممتاز! ثبّت الوزن وحاول تزوّد عدة زيادة الجلسة الجاية (المدى: ${ex.repText}).` };
  }

  function buildWarmupHtml(ex, rows) {
    const firstW = parseFloat(rows[0]?.w) || parseFloat((ex.lastWeight || '').replace(/[^\d.]/g, '')) || 0;
    if (!firstW) {
      return `<div class="callout amber">🔥 اكتب وزن الشغل فوق الأول عشان أحسبلك مجموعات التسخين (50% × 8 ثم 75% × 4).</div>`;
    }
    const w1 = Math.max(2.5, Math.round((firstW * 0.5) / 2.5) * 2.5);
    const w2 = Math.max(2.5, Math.round((firstW * 0.75) / 2.5) * 2.5);
    return `<div class="callout amber"><strong>🔥 تسخين سريع (بدون إجهاد):</strong> 1) ${w1} × 8 عدات خفيفة ← راحة 60ث ← 2) ${w2} × 4 عدات سريعة ← راحة 90ث وابدأ شغل!</div>`;
  }

  function renderPlateCalc() {
    const target = parseFloat(document.getElementById('calcWeightInput')?.value) || 0;
    const out = document.getElementById('calcResult');
    if (!out) return;
    document.querySelectorAll('#calcModeToggle .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.cmode === calcMode);
    });
    if (target <= 0) {
      out.innerHTML = '<div class="card-sub">اكتب الوزن المطلوب بالكيلو.</div>';
      return;
    }
    let perSide = calcMode === 'bar' ? (target - 20) / 2 : target;
    if (calcMode === 'bar' && target < 20) {
      out.innerHTML = '<div class="callout red">وزن البار لوحده 20 كجم!</div>';
      return;
    }
    const plates = [25, 20, 15, 10, 5, 2.5, 1.25];
    const chosen = [];
    let rem = perSide;
    plates.forEach((p) => {
      while (rem >= p - 0.001) {
        chosen.push(p);
        rem -= p;
      }
    });
    out.innerHTML = `
      <div class="callout green">
        <strong>${calcMode === 'bar' ? 'في كل جنب من البار:' : 'تارات الذراع الواحد:'}</strong> ${perSide.toFixed(2).replace(/\.00$/, '')} كجم
        <div class="plates-row">
          ${chosen.length ? chosen.map((p) => `<span class="plate-chip">${p} كجم</span>`).join('') : '<span class="card-sub">بار فاضي (20 كجم)</span>'}
        </div>
        ${rem > 0.1 ? `<div class="card-sub" style="margin-top:6px;">متبقي كسر بسيط: ${rem.toFixed(2)} كجم</div>` : ''}
      </div>
    `;
  }

  // ===== Render Workout Tab (Clean Hevy-Style) =====
  function renderWorkout() {
    const prog = DATA.programs[state.program] || DATA.programs.vol2;
    const day = prog.days.find((d) => d.id === state.dayId) || prog.days[0];
    state.dayId = day.id;

    document.querySelectorAll('#programToggle .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.prog === state.program);
    });

    document.getElementById('dayPills').innerHTML = prog.days.map((d) => `
      <button class="day-pill ${d.id === day.id ? 'active' : ''}" data-day="${d.id}">${esc(d.name)}</button>
    `).join('');

    const totalSets = day.exercises.reduce((s, e) => s + e.sets, 0);
    const doneSets = day.exercises.reduce((s, e) => s + ensureExerciseLogs(e).filter((x) => x.done).length, 0);
    const pct = totalSets ? Math.round((doneSets / totalSets) * 100) : 0;

    document.getElementById('daySummaryCard').innerHTML = `
      <div class="card-title">
        <span>${esc(day.name)} — ${esc(day.arabic)}</span>
        <span class="badge emerald">${esc(prog.title)}</span>
      </div>
      <div class="card-sub" style="margin-bottom:10px;">${esc(day.focus)} • ${esc(day.estMin)}</div>
      <div class="bar-row" style="margin-bottom:8px;">
        <div class="bar-head"><span>تقدم الجلسة</span><strong class="c-emerald">${doneSets} / ${totalSets} مجموعة (${pct}%)</strong></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;"></div></div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="mini-btn" id="quickFillPrevBtn">⚡ تعبئة أوزان المرة اللي فاتت</button>
      </div>
    `;

    document.getElementById('exercisesList').innerHTML = day.exercises.map((ex, idx) => {
      const rows = ensureExerciseLogs(ex);
      const prevRows = state.prevLogs[ex.id] || [];
      const verdict = getVerdict(ex, rows);
      const isPR = checkPR(ex, rows);
      const isSwapped = Boolean(state.swapped[ex.id] && ex.swap);
      const displayName = isSwapped ? ex.swap.name : ex.name;
      const displayAr = isSwapped ? ex.swap.arName : ex.arName;
      const media = mediaUrls[ex.id];

      const safetyBadge = ex.safety === 'danger'
        ? '<span class="badge rose">⚠ حذر للبطن</span>'
        : ex.safety === 'caution'
          ? '<span class="badge amber">⚠ انتبه للجذع</span>'
          : '';

      const mediaHtml = media
        ? `<div class="media-box">
             ${media.type.startsWith('video')
               ? `<video src="${media.url}" controls loop muted playsinline></video>`
               : `<img src="${media.url}" alt="${esc(displayName)}" />`}
           </div>`
        : '';

      const prevText = prevRows.length
        ? `المرة اللي فاتت: ${prevRows.map((p) => `${p.w || '-'}×${p.r || '-'}`).join(' | ')}`
        : (ex.lastWeight ? `آخر وزن مسجل: ${ex.lastWeight}` : '');

      return `
        <article class="ex-card ${ex.safety === 'danger' ? 'has-danger' : ex.safety === 'caution' ? 'has-caution' : ''}" data-ex="${ex.id}">
          <div class="ex-top-row">
            ${window.getExerciseVisual ? window.getExerciseVisual(ex.id, ex.muscle) : ''}
            <div class="ex-head-info">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <div class="ex-title">${idx + 1}. ${esc(displayName)}</div>
                ${isPR ? '<span class="pr-pill">🏆 PR!</span>' : ''}
              </div>
              <div class="ex-ar">${esc(displayAr)} • ${esc(ex.muscle)}</div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;">
                <span class="badge">${ex.sets} × ${esc(ex.repText)}</span>
                <span class="badge sky">${esc(ex.rir)}</span>
                ${safetyBadge}
                ${ex.swap ? `<button class="swap-btn" data-swap="${ex.id}">${isSwapped ? '↩ الأصلي' : '⇄ بديل آمن'}</button>` : ''}
              </div>
            </div>
          </div>

          ${isSwapped ? `<div class="callout sky"><strong>البديل المفعّل:</strong> ${esc(ex.swap.note)}</div>` : ''}
          ${ex.safetyNote ? `<div class="callout ${ex.safety === 'danger' ? 'red' : 'amber'}">${esc(ex.safetyNote)}</div>` : ''}
          ${mediaHtml}

          <div class="compact-setup"><strong>🪑 ظبطة الكرسي:</strong> ${esc(ex.setup)}</div>
          ${prevText ? `<div class="prev-ghost">${esc(prevText)}</div>` : ''}

          <div class="sets-header">
            <span>م</span>
            <span>الوزن (${esc(ex.unitHint || 'كجم')})</span>
            <span>العدات (${esc(ex.repText)})</span>
            <span>تم</span>
          </div>
          <div class="sets-table">
            ${rows.map((r, sIdx) => `
              <div class="set-row ${r.done ? 'done' : ''}">
                <div class="set-num">${sIdx + 1}</div>
                <input class="set-input" type="text" inputmode="decimal" placeholder="${esc(prevRows[sIdx]?.w || ex.lastWeight || 'وزن/بلاطة')}" value="${esc(r.w)}" data-ex="${ex.id}" data-set="${sIdx}" data-field="w" />
                <input class="set-input" type="number" inputmode="numeric" placeholder="${esc(prevRows[sIdx]?.r || ex.repMin + '-' + ex.repMax)}" value="${esc(r.r)}" data-ex="${ex.id}" data-set="${sIdx}" data-field="r" />
                <button class="set-check" data-check-ex="${ex.id}" data-check-set="${sIdx}" data-rest="${ex.restSec}">${r.done ? '✓' : '○'}</button>
              </div>
            `).join('')}
          </div>

          <div class="verdict ${verdict.cls}" id="verdict-${ex.id}">${esc(verdict.text)}</div>

          <div class="mini-action-row">
            <div style="display:flex;gap:5px;">
              <button class="mini-btn" data-add-set="${ex.id}">+ مجموعة</button>
              ${rows.length > 1 ? `<button class="mini-btn" data-rem-set="${ex.id}">− مجموعة</button>` : ''}
            </div>
            <button class="mini-btn warm" data-warmup="${ex.id}">🔥 تسخين مقترح</button>
          </div>
          ${openWarmups[ex.id] ? buildWarmupHtml(ex, rows) : ''}

          <details class="form-details">
            <summary><span>📖 الشرح بالعامية + الأخطاء + فيديو/صورة جيمك</span><span>⌄</span></summary>
            <div class="callout"><strong>🎯 إزاي تلعبها صح:</strong> ${esc(ex.form)}</div>
            <div class="callout red"><strong>🚫 أخطاء تبعد عنها:</strong> ${esc(ex.mistakes)}</div>
            <div class="callout sky"><strong>↗ إمتى تزوّد الوزن:</strong> ${esc(ex.progression)}</div>
            <div class="media-actions" style="margin-top:8px;">
              <a class="btn-link yt" href="${esc(ex.ytUrl)}" target="_blank" rel="noopener">▶ فيديو شرح (YouTube)</a>
              <button class="btn-link upload" data-upload="${ex.id}">📷 ${media ? 'تغيير' : 'أضف'} صورة/فيديو من جيمك</button>
              ${media ? `<button class="btn-link remove-media" data-del-media="${ex.id}">حذف</button>` : ''}
            </div>
          </details>
        </article>
      `;
    }).join('');

    document.getElementById('sessionNote').value = state.sessionNote || '';
  }

  // ===== Render Evaluation & InBody Tab =====
  function buildWeightSvg() {
    const pts = [...state.weighIns].sort((a, b) => a.date.localeCompare(b.date));
    if (pts.length < 2) return '<div class="card-sub">سجّل وزنين على الأقل لعرض المنحنى.</div>';
    const W = 620, H = 185, padL = 42, padR = 16, padT = 18, padB = 30;
    const minW = Math.min(...pts.map((p) => p.weight)) - 2;
    const maxW = Math.max(...pts.map((p) => p.weight)) + 2;
    const x = (i) => padL + (i / (pts.length - 1)) * (W - padL - padR);
    const y = (w) => padT + ((maxW - w) / Math.max(1, maxW - minW)) * (H - padT - padB);
    const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.weight).toFixed(1)}`).join(' ');
    const area = `${path} L${x(pts.length - 1).toFixed(1)},${H - padB} L${x(0).toFixed(1)},${H - padB} Z`;

    return `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
        <defs>
          <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#10b981" stop-opacity="0.32" />
            <stop offset="100%" stop-color="#10b981" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        <line x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" stroke="#26262e" stroke-dasharray="4 4"/>
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#26262e"/>
        <text x="${padL - 8}" y="${padT + 4}" fill="#71717a" font-size="11" text-anchor="end">${maxW.toFixed(0)}</text>
        <text x="${padL - 8}" y="${H - padB + 4}" fill="#71717a" font-size="11" text-anchor="end">${minW.toFixed(0)}</text>
        <path d="${area}" fill="url(#wg)"/>
        <path d="${path}" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        ${pts.map((p, i) => `
          <circle cx="${x(i).toFixed(1)}" cy="${y(p.weight).toFixed(1)}" r="4.5" fill="#10b981" stroke="#09090b" stroke-width="2"/>
          <text x="${x(i).toFixed(1)}" y="${(y(p.weight) - 9).toFixed(1)}" fill="#fafafa" font-size="11" font-weight="700" text-anchor="middle">${p.weight}</text>
          <text x="${x(i).toFixed(1)}" y="${H - 10}" fill="#71717a" font-size="10" text-anchor="middle">${p.date.slice(5)}</text>
        `).join('')}
      </svg>
    `;
  }

  function evaluateSessionAndStatus() {
    const prog = DATA.programs[state.program];
    const day = prog.days.find((d) => d.id === state.dayId) || prog.days[0];
    let totalSets = 0, doneSets = 0, prs = 0, tooHeavy = [], readyUp = [], riskyExercises = [];

    day.exercises.forEach((ex) => {
      totalSets += ex.sets;
      const rows = ensureExerciseLogs(ex);
      doneSets += rows.filter((r) => r.done).length;
      if (checkPR(ex, rows)) prs++;
      const filled = rows.filter((r) => r.r !== '' && !Number.isNaN(Number(r.r)));
      if (filled.length) {
        const reps = filled.map((x) => Number(x.r));
        if (reps.some((r) => r < ex.repMin)) tooHeavy.push(ex.name);
        if (filled.length >= ex.sets && reps.every((r) => r >= ex.repMax)) readyUp.push(ex.name);
      }
      if (ex.safety === 'danger' && !state.swapped[ex.id] && rows.some((r) => r.done)) {
        riskyExercises.push(ex.name);
      }
    });

    const sortedW = [...state.weighIns].sort((a, b) => a.date.localeCompare(b.date));
    let weeklyRate = null;
    if (sortedW.length >= 2) {
      const a = sortedW[sortedW.length - 2];
      const b = sortedW[sortedW.length - 1];
      const days = Math.max(1, (new Date(b.date) - new Date(a.date)) / 86400000);
      weeklyRate = ((a.weight - b.weight) / days) * 7;
    }

    const tObj = getTodayObj();
    let score = 70;
    const issues = [];
    const wins = [];

    if (doneSets > 0) {
      const comp = doneSets / Math.max(1, totalSets);
      score += Math.round(comp * 20);
      if (comp >= 0.9) wins.push(`التزام ممتاز في حصة ${day.name} (${doneSets}/${totalSets} مجموعة).`);
      else if (comp < 0.6) issues.push({ title: 'المجموعات غير مكتملة', impact: 'لو الحصة بتخلص منك بنص المجموعات يبقى حجم التدريب أو قلة النوم مأثرين على الاستشفاء.' });
    }
    if (prs > 0) {
      score += 10;
      wins.push(`كسرت ${prs} رقم قياسي (PR) النهاردة — ده أقوى دليل إنك بتبني/بتحافظ على العضل وقت الخسسان!`);
    }
    if (tooHeavy.length) {
      score -= 8;
      issues.push({ title: `أوزان أتقل من المدى في: ${tooHeavy.join('، ')}`, impact: 'النزول تحت الرينج بيجبرك تكتم نفسك وتبوظ التكنيك؛ نزّل الوزن خطوة عشان تكسب عضل بأمان.' });
    }
    if (riskyExercises.length) {
      score -= 7;
      issues.push({ title: `لعبت تمارين ضغط عالي على البطن: ${riskyExercises.join('، ')}`, impact: 'التمارين دي بترفع الضغط الداخلي للأربية؛ استخدم زرار «⇄ بديل آمن» أو راقب تنفسك كويس.' });
    }
    if (weeklyRate !== null && weeklyRate > 1.2) {
      score -= 10;
      issues.push({ title: `نزول الميزان سريع زيادة (${weeklyRate.toFixed(2)} كجم/أسبوع)`, impact: 'أسرع من 1.2 كجم/أسبوع ممكن يسحب من الكتلة العضلية ويوقع طاقتك في الجيم — كلم الكوتش يزودلك الأكل شوية.' });
    } else if (weeklyRate !== null && weeklyRate >= 0.4) {
      wins.push(`معدل النزول الأسبوعي (${weeklyRate.toFixed(2)} كجم/أسبوع) مثالي لحرق الدهون الصافي.`);
    }
    if (tObj.waterL < 3) {
      issues.push({ title: `المياه لسه قليلة النهاردة (${tObj.waterL.toFixed(1)} لتر)`, impact: 'قلة المياه بتقلل الأداء مع الكرياتين وممكن تسبب إمساك يضغط على البطن.' });
    } else {
      wins.push(`شرب المياه ممتاز (${tObj.waterL.toFixed(1)} لتر).`);
    }
    if (readyUp.length) {
      wins.push(`جاهز تزوّد الوزن المرة الجاية في: ${readyUp.join('، ')}.`);
    }

    score = Math.max(40, Math.min(100, score));
    return { score, day, doneSets, totalSets, prs, issues, wins, weeklyRate };
  }

  function renderEval() {
    const p = DATA.profile;
    const ibList = state.inbodyEntries && state.inbodyEntries.length ? state.inbodyEntries : DATA.inbody.history;
    const latestIB = ibList[ibList.length - 1];
    const sortedW = [...state.weighIns].sort((a, b) => a.date.localeCompare(b.date));
    const latestW = sortedW.length ? sortedW[sortedW.length - 1].weight : latestIB.weight;
    const ev = evaluateSessionAndStatus();

    document.getElementById('tab-eval').innerHTML = `
      <div class="card">
        <div style="display:flex;align-items:center;gap:14px;">
          <div class="eval-score-ring">${ev.score}%</div>
          <div>
            <div class="card-title" style="margin-bottom:3px;">🩺 تقييم الجلسة وحالتك الآن</div>
            <div class="card-sub">تقييم ذكي مبني على أوزانك، عداتك، نزول وزنك، والمياه. (ملاحظة: اضغط «📋 تقريري» فوق لو حابب تبعتهولي هنا في الشات!).</div>
          </div>
        </div>
        <div style="margin-top:12px;">
          ${ev.wins.map((w) => `<div class="callout green">✅ ${esc(w)}</div>`).join('')}
          ${ev.issues.length === 0
            ? '<div class="callout sky">🔥 مفيش أي أخطاء مرصودة في جلستك أو وزنك — كمل على نفس الانضباط!</div>'
            : ev.issues.map((iss) => `
                <div class="callout red">
                  <strong>⚠ ${esc(iss.title)}</strong><br/>
                  <span style="opacity:.92;">التأثير على التطور: ${esc(iss.impact)}</span>
                </div>
              `).join('')
          }
        </div>
      </div>

      <div class="kpi-grid cols-4">
        <div class="kpi">
          <div class="kpi-label">الوزن الحالي</div>
          <div class="kpi-val">${latestW} <span style="font-size:12px;color:var(--text-muted)">كجم</span></div>
          <div class="kpi-delta c-emerald">من 119.3 كجم</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">الدهون (InBody)</div>
          <div class="kpi-val">${latestIB.pbf}%</div>
          <div class="kpi-delta c-emerald">هدفك 12–15%</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">العضلات (SMM)</div>
          <div class="kpi-val">${latestIB.smm} <span style="font-size:12px;color:var(--text-muted)">كجم</span></div>
          <div class="kpi-delta c-sky">زاوية الطور ${latestIB.phase || 6.9}°</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">الهدف الواقعي</div>
          <div class="kpi-val">80–84</div>
          <div class="kpi-delta c-amber">FFM = ${p.ffmKg} كجم</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title"><span>📈 منحنى الوزن الصباحي</span></div>
        <div class="chart-wrap">${buildWeightSvg()}</div>
        <div class="weight-form" style="margin-top:10px;">
          <input class="text-input" id="wiDate" type="date" value="${todayStr()}" />
          <input class="text-input" id="wiWeight" type="number" step="0.1" inputmode="decimal" placeholder="الوزن صباحاً (كجم)" />
          <button class="btn emerald" style="min-width:auto;padding:10px 14px;" id="addWeightBtn">تسجيل</button>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>🧬 سجل الـ InBody (+ إضافة فحص جديد)</span>
          <span class="badge sky">كل 6–8 أسابيع</span>
        </div>
        <div class="inbody-grid">
          <input class="text-input" id="ibDate" type="date" value="${todayStr()}" />
          <input class="text-input" id="ibWeight" type="number" step="0.1" inputmode="decimal" placeholder="الوزن (كجم)" />
          <input class="text-input" id="ibPbf" type="number" step="0.1" inputmode="decimal" placeholder="نسبة الدهون %" />
          <input class="text-input" id="ibSmm" type="number" step="0.1" inputmode="decimal" placeholder="العضلات SMM (كجم)" />
          <input class="text-input" id="ibVis" type="number" step="1" inputmode="numeric" placeholder="الدهون الحشوية" />
          <input class="text-input" id="ibPhase" type="number" step="0.1" inputmode="decimal" placeholder="Phase Angle (مثلاً 7.0)" />
        </div>
        <button class="btn sky" id="addInbodyBtn" style="width:100%;margin-top:9px;">➕ حفظ فحص InBody جديد</button>

        <div style="margin-top:12px;">
          ${ibList.slice().reverse().map((x) => `
            <div class="hist-item">
              <div class="hist-head">
                <span>${esc(x.label || x.date)}</span>
                <span class="c-emerald">${x.weight} كجم • دهون ${x.pbf}%</span>
              </div>
              <div class="hist-body">عضلات: ${x.smm} كجم • دهون حشوية: ${x.visceral ?? '-'} • Phase Angle: ${x.phase ?? '-'}°</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-title">🗓️ دورة الـ 7 أيام (اضغط لفتح التمرين)</div>
        <div class="cycle-strip">
          ${p.cycleDays.map((c) => `
            <div class="cycle-pill ${c.type}" ${c.type === 'train' ? `data-jump-day="${c.code}"` : ''}>
              <div class="d-name">${esc(c.day)}</div>
              <div class="d-code">${esc(c.label)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ===== Render Diet & Cardio Tab =====
  function renderDiet() {
    const tObj = getTodayObj();
    const checks = [
      { id: 'protein', title: 'بروتين اليوم ≥ 135–155 جم', sub: 'صدور دجاج / جبنة قريش / تونة / زبادي يوناني' },
      { id: 'cooked', title: 'وزن الرز/المكرونة مطبوخ + الزيت بالميزان', sub: 'صفر سعرات مخفية' },
      { id: 'creatine', title: 'Creatine (4–5 جم)', sub: 'مع وجبة 9 م بعد التمرين' },
      { id: 'omega', title: 'Omega-3 (حباية)', sub: 'وسط وجبة فيها دهون (3 م)' },
      { id: 'zinc', title: 'C-Zinc (حباية)', sub: 'بعد الأكل مباشرة — مش صايم' },
      { id: 'cardio', title: 'كارديو آمن للركبة (30 دقيقة)', sub: 'إنكلاين 2–3 وسرعة 5.0–5.5 أو عجلة' },
      { id: 'sleep', title: 'نوم 7 ساعات (12 ص – 7 ص)', sub: 'هدّي المياه من 11 م' }
    ];

    document.getElementById('tab-diet').innerHTML = `
      <div class="card">
        <div class="card-title">
          <span>💧 عدّاد المياه (${todayStr()})</span>
          <span class="badge sky">الهدف: 4 لتر+</span>
        </div>
        <div class="water-box">
          <button class="water-btn" id="waterMinusBtn">−</button>
          <div style="text-align:center;">
            <div class="water-val">${Number(tObj.waterL).toFixed(1)} لتر</div>
            <div style="font-size:11px;color:var(--text-muted);">مهم للكرياتين و Chromax Cut ومنع الإمساك</div>
          </div>
          <button class="water-btn" id="waterPlusBtn">+</button>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, (tObj.waterL / 4) * 100)}%;background:linear-gradient(90deg,#0284c7,#38bdf8);"></div></div>
      </div>

      <div class="card">
        <div class="card-title"><span>🍽️ ${esc(DATA.coachDiet.title)}</span></div>
        <div class="callout green">${esc(DATA.coachDiet.breadNote)}</div>
        ${DATA.coachDiet.meals.map((m) => `
          <div class="hist-item">
            <div class="hist-head"><span class="c-emerald">${esc(m.name)}</span></div>
            <div class="hist-body">${m.items.map((i) => `• ${esc(i)}`).join('<br/>')}</div>
          </div>
        `).join('')}
        ${DATA.coachDiet.goldenRules.map((r) => `<div class="callout amber">💡 ${esc(r)}</div>`).join('')}
      </div>

      <div class="card">
        <div class="card-title">✅ تشيك ليست اليوم</div>
        ${checks.map((c) => {
          const on = Boolean(tObj.checks[c.id]);
          return `
            <div class="check-item ${on ? 'checked' : ''}" data-daily-check="${c.id}">
              <div>
                <div style="font-size:13px;font-weight:700;">${esc(c.title)}</div>
                <div style="font-size:11px;color:var(--text-muted);">${esc(c.sub)}</div>
              </div>
              <div class="check-box">${on ? '✓' : ''}</div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="card">
        <div class="card-title"><span>🏃 الكارديو والسبيد رن (آمن للركبة)</span></div>
        <div class="callout red"><strong>⚠ تحذير الركبة:</strong> ${esc(DATA.cardio.kneeWarning)}</div>
        ${DATA.cardio.options.map((o) => `
          <div class="hist-item">
            <div class="hist-head"><span>${esc(o.title)}</span><span class="c-emerald">${esc(o.kcal)}</span></div>
            <div style="font-size:12px;font-weight:700;color:var(--sky);margin-bottom:3px;">${esc(o.meta)}</div>
            <div class="hist-body">${esc(o.note)}</div>
          </div>
        `).join('')}
        <div style="border-top:1px solid var(--border);padding-top:10px;margin-top:8px;">
          <div class="card-title" style="margin-bottom:6px;"><span>🔥 حاسبة خطواتك وحرق الكارديو اليوم</span></div>
          <div class="inbody-grid">
            <input class="text-input" id="cWalkMin" type="number" inputmode="numeric" value="30" placeholder="دقائق المشاية" />
            <input class="text-input" id="cSpeed" type="number" step="0.5" inputmode="decimal" value="5.0" placeholder="السرعة (مثلاً 5.0)" />
            <input class="text-input" id="cIncline" type="number" step="1" inputmode="numeric" value="2" placeholder="الإنكلاين (0–3)" />
            <input class="text-input" id="cBikeMin" type="number" inputmode="numeric" value="0" placeholder="دقائق العجلة الثابتة" />
          </div>
          <div id="cardioCalcOut" class="callout green" style="margin-top:8px;"></div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">🕒 الصيام المتقطع (3 م ← 10:30 م) والمكملات</div>
        ${DATA.schedule.map((s) => `
          <div class="tl-item">
            <div class="tl-time">${esc(s.time)}</div>
            <div><div class="tl-title">${esc(s.title)}</div><div class="tl-desc">${esc(s.desc)}</div></div>
          </div>
        `).join('')}
        <div style="margin-top:10px;border-top:1px solid var(--border);padding-top:10px;">
          ${DATA.supplements.map((s) => `
            <div class="simple-row">
              <div><strong>${esc(s.name)}</strong> (${esc(s.dose)})<div style="font-size:11.5px;color:var(--text-muted);">${esc(s.when)}</div></div>
              <span class="badge ${s.status === 'keep' ? 'emerald' : 'amber'}">${esc(s.label)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ===== Render Core Safety Tab =====
  function renderSafety() {
    const h = DATA.coreSafety;
    document.getElementById('tab-safety').innerHTML = `
      <div class="callout red">
        <strong>تنبيه طبي:</strong> التوصيات دي احترازية عامة لحماية جدار البطن ومنطقة الأربية ومش بديل عن كشف الجراح العام.
      </div>
      <div class="card">
        <div class="card-title">🚫 تمارين عالية الضغط على البطن والأربية</div>
        ${h.avoid.map((a) => `<div class="simple-row"><span class="c-rose">⚠ ${esc(a)}</span></div>`).join('')}
      </div>
      <div class="card">
        <div class="card-title">🛡️ قواعد الأمان اليومية في الجيم</div>
        ${h.rules.map((r) => `<div class="simple-row"><span>✅ ${esc(r)}</span></div>`).join('')}
      </div>
      <div class="card" style="border-color:var(--rose-border);">
        <div class="card-title c-rose">🚨 علامات طوارئ</div>
        <div style="font-size:13px;line-height:1.65;">${esc(h.emergency)}</div>
      </div>
      <div class="card">
        <div class="card-title">🩺 أسئلة جاهزة للدكتور</div>
        ${h.doctorQuestions.map((q, i) => `<div class="simple-row"><span>${i + 1}. ${esc(q)}</span></div>`).join('')}
      </div>
      <div class="card">
        <div class="card-title">⚖️ قاعدة كسر الوزن والـ RIR</div>
        <div class="callout green">1. اقف قبل الفشل بعدّة أو اتنين (1–2 RIR) لما السرعة تبطأ لوحدها من غير ما تكتم نفسك.</div>
        <div class="callout amber">2. جوه الرينج (مثلاً 8 من 8–10): ممتاز، ثبّت الوزن وزوّد عدة الأسبوع الجاي. تحت الرينج: الوزن تقيل، نزّله خطوة.</div>
        <div class="callout sky">3. جبت سقف العدات في كل المجموعات بأداء نظيف؟ زوّد الوزن أو البلاطة المرة الجاية!</div>
      </div>
    `;
  }

  // ===== Render History & Export Tab =====
  function renderHistory() {
    const prKeys = Object.keys(state.bestPRs || {});
    document.getElementById('tab-history').innerHTML = `
      <div class="card">
        <div class="card-title"><span>🏆 أرقامك القياسية (PR Hall of Fame)</span><span class="badge amber">${prKeys.length} تمرين</span></div>
        ${prKeys.length === 0
          ? '<div class="card-sub">أول ما تحفظ جلسة بالأوزان والعدات هتظهرلك أعلى أرقامك هنا تلقائي!</div>'
          : prKeys.map((k) => {
              const p = state.bestPRs[k];
              const exName = Object.values(DATA.programs).flatMap((pr) => pr.days).flatMap((d) => d.exercises).find((e) => e.id === k)?.name || k;
              return `<div class="simple-row"><span><strong>${esc(exName)}</strong></span><span class="pr-pill">🏆 ${p.w} × ${p.r} (${esc(p.date || '')})</span></div>`;
            }).join('')
        }
      </div>

      <div class="card">
        <div class="card-title">📤 التصدير والمشاركة مع المدرب</div>
        <div class="callout sky"><strong>هل كل تحديث بيتبعتلي أوتوماتيك؟</strong> لا، التطبيق أوفلاين 100% على موبايلك لخصوصيتك — بس ضغطة واحدة على <strong>«📋 نسخ تقريري»</strong> بتجهزلك كل أوزانك وتقييمك وتبعتها في الشات في ثانية!</div>
        <div class="btn-row">
          <button class="btn emerald" id="copyReportBtn2">📋 نسخ تقريري للكوتش</button>
          <button class="btn sky" id="exportCsvBtn">📥 تصدير Excel (CSV)</button>
        </div>
        <div class="btn-row" style="margin-top:8px;">
          <button class="btn" id="exportJsonBtn">💾 نسخ احتياطي (JSON)</button>
          <button class="btn" id="importJsonBtn">📂 استعادة نسخة</button>
        </div>
      </div>

      <div class="card">
        <div class="card-title"><span>🗂️ سجل الجلسات (${state.history.length})</span></div>
        ${state.history.length === 0
          ? '<div class="card-sub">لا توجد جلسات محفوظة بعد — خلّص تمرينك واضغط «🏁 إنهاء وحفظ الجلسة».</div>'
          : state.history.slice().reverse().map((h) => `
              <div class="hist-item">
                <div class="hist-head">
                  <span>${esc(h.dayName)} (${esc(h.program.toUpperCase())})</span>
                  <span class="c-emerald">${esc(h.date)} • ${h.totalSetsDone} مجموعة</span>
                </div>
                <div class="hist-body">
                  ${h.exercises.map((e) => `• ${esc(e.name)}: ${e.sets.filter((s) => s.w || s.r).map((s) => `${s.w || '-'}×${s.r || '-'}`).join(' , ')}`).filter((line) => !line.endsWith(': ')).join('<br/>')}
                  ${h.note ? `<div style="margin-top:4px;color:var(--amber);">ملاحظة: ${esc(h.note)}</div>` : ''}
                </div>
              </div>
            `).join('')
        }
      </div>
    `;
  }

  // ===== Coach Report & Exports =====
  function buildCoachReport() {
    const ev = evaluateSessionAndStatus();
    const sortedW = [...state.weighIns].sort((a, b) => a.date.localeCompare(b.date));
    const latestW = sortedW.length ? `${sortedW[sortedW.length - 1].weight} كجم (${sortedW[sortedW.length - 1].date})` : '-';
    const tObj = getTodayObj();

    let lines = [
      `📊 تقريري — ${DATA.programs[state.program].title} | ${ev.day.name} (${todayStr()})`,
      `🏆 تقييم الجلسة: ${ev.score}% | المجموعات: ${ev.doneSets}/${ev.totalSets} | PRs: ${ev.prs}`,
      `⚖️ آخر وزن صباحي: ${latestW} | 💧 المياه: ${Number(tObj.waterL).toFixed(1)} لتر`,
      `---`,
      `الأوزان والعدات:`
    ];
    ev.day.exercises.forEach((ex) => {
      const rows = ensureExerciseLogs(ex);
      const nm = state.swapped[ex.id] && ex.swap ? `${ex.swap.name} (بديل)` : ex.name;
      lines.push(`- ${nm}: ${rows.map((r) => `${r.w || '-'}×${r.r || '-'}${r.done ? '✓' : ''}`).join(' | ')}`);
    });
    if (state.sessionNote) lines.push(`\nملاحظتي: ${state.sessionNote}`);
    return lines.join('\n');
  }

  async function copyReport() {
    const text = buildCoachReport();
    try {
      await navigator.clipboard.writeText(text);
      toast('تم نسخ تقريرك! الصقه في الشات للكوتش 📋');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      toast('تم نسخ تقريرك! 📋');
    }
  }

  function exportCsv() {
    let csv = '\uFEFFDate,Program,Day,Exercise,Set,Weight,Reps,Note\n';
    const src = state.history.length ? state.history : [{
      date: todayStr(),
      program: DATA.programs[state.program].title,
      dayName: DATA.programs[state.program].days.find((d) => d.id === state.dayId).name,
      note: state.sessionNote || '',
      exercises: DATA.programs[state.program].days.find((d) => d.id === state.dayId).exercises.map((e) => ({ name: e.name, sets: ensureExerciseLogs(e) }))
    }];
    src.forEach((h) => {
      h.exercises.forEach((e) => {
        e.sets.forEach((s, idx) => {
          csv += `"${h.date}","${h.program}","${h.dayName}","${e.name}",${idx + 1},"${s.w || ''}","${s.r || ''}","${(h.note || '').replace(/"/g, '""')}"\n`;
        });
      });
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `PPL_Log_${todayStr()}.csv`;
    a.click();
    toast('تم تصدير Excel (CSV) 📥');
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `PPL_Backup_${todayStr()}.json`;
    a.click();
    toast('تم حفظ النسخة الاحتياطية 💾');
  }

  function updateCardioCalc() {
    const out = document.getElementById('cardioCalcOut');
    if (!out) return;
    const min = Math.max(0, parseFloat(document.getElementById('cWalkMin')?.value) || 0);
    const spd = Math.max(0, parseFloat(document.getElementById('cSpeed')?.value) || 0);
    const inc = Math.max(0, parseFloat(document.getElementById('cIncline')?.value) || 0);
    const bike = Math.max(0, parseFloat(document.getElementById('cBikeMin')?.value) || 0);
    const treadKm = (spd * min) / 60;
    const treadSteps = Math.round(treadKm * 1350);
    const treadKcal = Math.round(min * (3.5 + spd * 0.7 + inc * 0.85));
    const bikeKcal = Math.round(bike * 7.5);
    const baseSteps = 4600; // 2.1km outdoor walk + work/home movement
    const totalSteps = baseSteps + treadSteps;
    out.innerHTML = `إجمالي خطواتك اليوم: <strong>~${totalSteps.toLocaleString()} خطوة</strong> • حرق الكارديو: <strong>~${treadKcal + bikeKcal} سعرة</strong>${inc > 4 ? ' <span class="c-rose">(⚠ قلل الإنكلاين لـ 2–3 لحماية الركبة!)</span>' : ''}`;
  }

  // ===== Tab Switching =====
  function switchTab(tab) {
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tab}`));
    if (tab === 'workout') renderWorkout();
    if (tab === 'eval') renderEval();
    if (tab === 'diet') { renderDiet(); updateCardioCalc(); }
    if (tab === 'safety') renderSafety();
    if (tab === 'history') renderHistory();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ===== Events =====
  document.addEventListener('click', async (e) => {
    const navBtn = e.target.closest('.nav-btn');
    if (navBtn) return switchTab(navBtn.dataset.tab);

    const progBtn = e.target.closest('#programToggle .seg-btn');
    if (progBtn) {
      state.program = progBtn.dataset.prog;
      saveState();
      return renderWorkout();
    }

    const dayBtn = e.target.closest('.day-pill');
    if (dayBtn) {
      state.dayId = dayBtn.dataset.day;
      saveState();
      return renderWorkout();
    }

    const jumpDay = e.target.closest('[data-jump-day]');
    if (jumpDay) {
      state.dayId = jumpDay.dataset.jumpDay;
      saveState();
      return switchTab('workout');
    }

    const swapBtn = e.target.closest('[data-swap]');
    if (swapBtn) {
      const id = swapBtn.dataset.swap;
      state.swapped[id] = !state.swapped[id];
      saveState();
      return renderWorkout();
    }

    if (e.target.closest('#openCalcBtn')) {
      document.getElementById('plateModal').classList.add('open');
      renderPlateCalc();
      return;
    }
    if (e.target.closest('#closeCalcBtn') || e.target.id === 'plateModal') {
      document.getElementById('plateModal').classList.remove('open');
      return;
    }
    const cmBtn = e.target.closest('#calcModeToggle .seg-btn');
    if (cmBtn) {
      calcMode = cmBtn.dataset.cmode;
      renderPlateCalc();
      return;
    }

    if (e.target.closest('#quickFillPrevBtn')) {
      const prog = DATA.programs[state.program];
      const day = prog.days.find((d) => d.id === state.dayId);
      let count = 0;
      day.exercises.forEach((ex) => {
        const prev = state.prevLogs[ex.id];
        if (prev && prev.length) {
          state.logs[ex.id] = ensureExerciseLogs(ex).map((cur, idx) => ({
            w: prev[idx]?.w || cur.w,
            r: prev[idx]?.r || cur.r,
            done: false
          }));
          count++;
        }
      });
      saveState();
      renderWorkout();
      toast(count ? `تمت تعبئة أوزان ${count} تمرين من المرة اللي فاتت ⚡` : 'لا توجد جلسة سابقة محفوظة بعد');
      return;
    }

    const addSetBtn = e.target.closest('[data-add-set]');
    if (addSetBtn) {
      const id = addSetBtn.dataset.addSet;
      if (!state.logs[id]) state.logs[id] = [];
      const last = state.logs[id][state.logs[id].length - 1] || { w: '', r: '', done: false };
      state.logs[id].push({ w: last.w, r: '', done: false });
      saveState();
      return renderWorkout();
    }
    const remSetBtn = e.target.closest('[data-rem-set]');
    if (remSetBtn) {
      const id = remSetBtn.dataset.remSet;
      if (state.logs[id] && state.logs[id].length > 1) {
        state.logs[id].pop();
        saveState();
        return renderWorkout();
      }
    }
    const warmBtn = e.target.closest('[data-warmup]');
    if (warmBtn) {
      const id = warmBtn.dataset.warmup;
      openWarmups[id] = !openWarmups[id];
      return renderWorkout();
    }

    const chkBtn = e.target.closest('.set-check');
    if (chkBtn) {
      ensureWorkoutClock();
      const exId = chkBtn.dataset.checkEx;
      const sIdx = Number(chkBtn.dataset.checkSet);
      const rest = Number(chkBtn.dataset.rest) || 120;
      const rows = state.logs[exId];
      if (rows && rows[sIdx]) {
        rows[sIdx].done = !rows[sIdx].done;
        saveState();
        renderWorkout();
        if (rows[sIdx].done) startRest(rest);
      }
      return;
    }

    const uploadBtn = e.target.closest('[data-upload]');
    if (uploadBtn) {
      pendingMediaExId = uploadBtn.dataset.upload;
      document.getElementById('mediaUploadInput').click();
      return;
    }

    const delMediaBtn = e.target.closest('[data-del-media]');
    if (delMediaBtn) {
      await deleteMediaBlob(delMediaBtn.dataset.delMedia);
      toast('تم حذف الوسائط');
      return renderWorkout();
    }

    if (e.target.closest('#saveSessionBtn')) {
      const prog = DATA.programs[state.program];
      const day = prog.days.find((d) => d.id === state.dayId);
      let totalVol = 0;
      let prsCount = 0;

      const exercisesSnap = day.exercises.map((ex) => {
        const rows = ensureExerciseLogs(ex);
        if (checkPR(ex, rows)) prsCount++;
        // Update prevLogs & bestPRs
        state.prevLogs[ex.id] = rows.map((s) => ({ w: s.w, r: s.r }));
        rows.forEach((s) => {
          const w = parseFloat(s.w), r = parseInt(s.r, 10);
          if (!Number.isNaN(w) && !Number.isNaN(r) && w > 0 && r > 0) {
            if (s.done) totalVol += w * r;
            const prev = state.bestPRs[ex.id];
            if (!prev || w > prev.w || (w === prev.w && r > prev.r)) {
              state.bestPRs[ex.id] = { w, r, date: todayStr() };
            }
          }
        });
        return {
          name: state.swapped[ex.id] && ex.swap ? ex.swap.name : ex.name,
          sets: rows.map((s) => ({ ...s }))
        };
      });

      const totalSetsDone = exercisesSnap.reduce((acc, ex) => acc + ex.sets.filter((s) => s.done).length, 0);
      state.history.push({
        id: Date.now(),
        date: todayStr(),
        program: state.program,
        dayId: day.id,
        dayName: day.name,
        totalSetsDone,
        note: state.sessionNote || '',
        exercises: exercisesSnap
      });
      saveState();

      const durationText = document.getElementById('workoutClock')?.textContent || '';
      document.getElementById('postWorkoutSummary').innerHTML = `
        <div class="card" style="border-color:var(--emerald-border);background:linear-gradient(180deg, rgba(16,185,129,0.10), var(--surface));">
          <div class="card-title"><span>🎉 ملخص الحصة — ${esc(day.name)}</span><span class="badge emerald">تم الحفظ</span></div>
          <div class="kpi-grid">
            <div class="kpi"><div class="kpi-label">المجموعات</div><div class="kpi-val c-emerald">${totalSetsDone}</div></div>
            <div class="kpi"><div class="kpi-label">أرقام قياسية (PR)</div><div class="kpi-val c-amber">${prsCount} 🏆</div></div>
            <div class="kpi"><div class="kpi-label">إجمالي الوزن المرفوع</div><div class="kpi-val">${Math.round(totalVol)} كجم</div></div>
            <div class="kpi"><div class="kpi-label">الوقت</div><div class="kpi-val" style="font-size:17px;">${esc(durationText)}</div></div>
          </div>
          <button class="btn emerald" id="copyReportBtn3" style="width:100%;">📋 نسخ التقرير وإرساله للمدرب</button>
        </div>
      `;
      toast(`عاش! تم حفظ جلسة ${day.name} ✅`);
      return;
    }

    if (e.target.closest('#copyReportBtn3')) return copyReport();

    if (e.target.closest('#resetChecksBtn')) {
      const prog = DATA.programs[state.program];
      const day = prog.days.find((d) => d.id === state.dayId);
      day.exercises.forEach((ex) => {
        ensureExerciseLogs(ex).forEach((s) => { s.done = false; });
      });
      saveState();
      renderWorkout();
      toast('تم تصفير علامات الصح');
      return;
    }

    const rBtn = e.target.closest('.r-btn[data-sec]');
    if (rBtn) return startRest(Number(rBtn.dataset.sec));
    if (e.target.closest('#restPlusBtn')) {
      restLeft = (restTimer ? restLeft : 0) + 15;
      if (!restTimer) startRest(restLeft);
      else updateRestUI();
      return;
    }
    if (e.target.closest('#restStopBtn')) return stopRest();

    if (e.target.closest('#copyReportBtn') || e.target.closest('#copyReportBtn2')) return copyReport();
    if (e.target.closest('#exportCsvBtn')) return exportCsv();
    if (e.target.closest('#exportJsonBtn')) return exportJson();
    if (e.target.closest('#importJsonBtn')) return document.getElementById('jsonImportInput').click();

    if (e.target.closest('#addWeightBtn')) {
      const d = document.getElementById('wiDate').value || todayStr();
      const w = parseFloat(document.getElementById('wiWeight').value);
      if (!w || w < 40 || w > 250) return toast('اكتب وزناً صحيحاً بالكيلوجرام');
      const idx = state.weighIns.findIndex((x) => x.date === d);
      if (idx >= 0) state.weighIns[idx].weight = w;
      else state.weighIns.push({ date: d, weight: w });
      saveState();
      renderEval();
      toast('تم تسجيل الوزن الصباحي ✅');
      return;
    }

    if (e.target.closest('#addInbodyBtn')) {
      const date = document.getElementById('ibDate').value || todayStr();
      const weight = parseFloat(document.getElementById('ibWeight').value);
      const pbf = parseFloat(document.getElementById('ibPbf').value);
      const smm = parseFloat(document.getElementById('ibSmm').value);
      const visceral = parseInt(document.getElementById('ibVis').value, 10);
      const phase = parseFloat(document.getElementById('ibPhase').value);
      if (!weight || !pbf || !smm) return toast('ادخل الوزن ونسبة الدهون والعضلات على الأقل');
      if (!state.inbodyEntries) state.inbodyEntries = [...DATA.inbody.history];
      state.inbodyEntries.push({
        date,
        label: date,
        weight,
        pbf,
        smm,
        visceral: Number.isNaN(visceral) ? null : visceral,
        phase: Number.isNaN(phase) ? null : phase
      });
      const wiIdx = state.weighIns.findIndex((x) => x.date === date);
      if (wiIdx >= 0) state.weighIns[wiIdx].weight = weight;
      else state.weighIns.push({ date, weight });
      saveState();
      renderEval();
      toast('تمت إضافة فحص InBody الجديد ✅');
      return;
    }

    if (e.target.closest('#waterPlusBtn')) {
      const t = getTodayObj();
      t.waterL = Math.min(8, Number((t.waterL + 0.5).toFixed(1)));
      saveState();
      return renderDiet();
    }
    if (e.target.closest('#waterMinusBtn')) {
      const t = getTodayObj();
      t.waterL = Math.max(0, Number((t.waterL - 0.5).toFixed(1)));
      saveState();
      return renderDiet();
    }

    const dc = e.target.closest('[data-daily-check]');
    if (dc) {
      const t = getTodayObj();
      t.checks[dc.dataset.dailyCheck] = !t.checks[dc.dataset.dailyCheck];
      saveState();
      return renderDiet();
    }

    if (e.target.closest('#installBtn') && deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      document.getElementById('installBtn').style.display = 'none';
    }
  });

  document.addEventListener('input', (e) => {
    const inp = e.target.closest('.set-input');
    if (inp) {
      ensureWorkoutClock();
      const prog = DATA.programs[state.program];
      const day = prog.days.find((d) => d.id === state.dayId);
      const ex = day.exercises.find((x) => x.id === inp.dataset.ex);
      if (!ex) return;
      const rows = ensureExerciseLogs(ex);
      rows[Number(inp.dataset.set)][inp.dataset.field] = inp.value;
      saveState();
      const verdict = getVerdict(ex, rows);
      const vEl = document.getElementById(`verdict-${ex.id}`);
      if (vEl) {
        vEl.className = `verdict ${verdict.cls}`;
        vEl.textContent = verdict.text;
      }
      return;
    }

    if (e.target.id === 'sessionNote') {
      state.sessionNote = e.target.value;
      saveState();
    }
    if (e.target.id === 'calcWeightInput') {
      renderPlateCalc();
    }
    if (['cWalkMin', 'cSpeed', 'cIncline', 'cBikeMin'].includes(e.target.id)) {
      updateCardioCalc();
    }
  });

  document.getElementById('mediaUploadInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file || !pendingMediaExId) return;
    if (file.size > 40 * 1024 * 1024) {
      toast('حجم الملف كبير جداً (الحد الأقصى 40 ميجا)');
      e.target.value = '';
      return;
    }
    const ok = await saveMediaBlob(pendingMediaExId, file);
    if (ok) {
      if (mediaUrls[pendingMediaExId]) URL.revokeObjectURL(mediaUrls[pendingMediaExId].url);
      mediaUrls[pendingMediaExId] = { url: URL.createObjectURL(file), type: file.type };
      toast('تم حفظ صورة/فيديو جيمك أوفلاين! 📷');
      renderWorkout();
    }
    e.target.value = '';
  });

  document.getElementById('jsonImportInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && typeof parsed === 'object') {
          state = { ...defaultState(), ...parsed };
          saveState();
          renderWorkout();
          renderHistory();
          toast('تمت استعادة بياناتك بنجاح ✅');
        }
      } catch {
        toast('ملف JSON غير صالح');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById('installBtn');
    if (btn) btn.style.display = 'inline-flex';
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  (async () => {
    await loadAllMedia();
    renderWorkout();
    updateRestUI();
  })();
})();
