(() => {
  const DATA = window.APP_DATA;
  const STORE_KEY = 'ppl_pro_coach_state_v1';

  const defaultState = () => ({
    program: 'vol2',
    dayId: 'push1',
    logs: {},           // exId -> [{ w: '', r: '', done: false }]
    sessionNote: '',
    history: [],        // [{ id, date, program, dayId, dayName, totalSetsDone, note, exercises }]
    weighIns: [
      { date: '2026-09-15', weight: 119.3 },
      { date: '2026-10-26', weight: 113.2 },
      { date: '2026-12-13', weight: 104.7 }
    ],
    dailyByDate: {}     // 'YYYY-MM-DD' -> { waterL: 0, checks: {} }
  });

  let state = loadState();
  let mediaUrls = {}; // exId -> { url, type }
  let pendingMediaExId = null;
  let restTimer = null;
  let restLeft = 120;
  let deferredInstallPrompt = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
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
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getTodayObj() {
    const key = todayStr();
    if (!state.dailyByDate[key]) {
      state.dailyByDate[key] = { waterL: 0, checks: {} };
    }
    return state.dailyByDate[key];
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2300);
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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
        const db = req.result;
        if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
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
    const store = tx.objectStore(DB_STORE);
    const req = store.openCursor();
    await new Promise((resolve) => {
      req.onsuccess = () => {
        const cur = req.result;
        if (!cur) return resolve();
        const val = cur.value;
        if (val && val.blob) {
          mediaUrls[cur.key] = {
            url: URL.createObjectURL(val.blob),
            type: val.type || ''
          };
        }
        cur.continue();
      };
      req.onerror = () => resolve();
    });
  }

  // ===== Rest Timer =====
  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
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

  // ===== Exercise Logging & Smart Progression =====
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

  function getVerdict(ex, rows) {
    if (ex.hernia === 'danger') {
      return { cls: 'down', text: '⚠ انتبه للفتق: راقب أي شد بالأربية وتنفس بزفير مستمر ولا تزد الوزن بدون إذن طبي.' };
    }
    const filled = rows.filter((x) => x.r !== '' && !Number.isNaN(Number(x.r)));
    if (filled.length === 0) {
      return { cls: '', text: `الهدف: ${ex.sets} × ${ex.repText} | اترك ${ex.rir} قبل الفشل.` };
    }
    const reps = filled.map((x) => Number(x.r));
    const allHitTop = filled.length >= ex.sets && reps.every((r) => r >= ex.repMax);
    const anyBelow = reps.some((r) => r < ex.repMin);
    if (allHitTop) {
      return { cls: 'up', text: '✅ ممتاز! حققت سقف العدات في كل المجموعات — زد الوزن/البلاطة المرة الجاية!' };
    }
    if (anyBelow) {
      return { cls: 'down', text: `⚠ أقل من الحد الأدنى (${ex.repMin} عدة) — الوزن تقيل، نزّله خطوة وكبّر عدات اللي قبله.` };
    }
    return { cls: 'hold', text: `↗ ثبّت الوزن وحاول تزود عدة واحدة الجلسة الجاية (المدى: ${ex.repText}).` };
  }

  // ===== Render Workout Tab =====
  function renderWorkout() {
    const prog = DATA.programs[state.program] || DATA.programs.vol2;
    const day = prog.days.find((d) => d.id === state.dayId) || prog.days[0];
    state.dayId = day.id;

    // Toggle buttons
    document.querySelectorAll('#programToggle .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.prog === state.program);
    });

    // Day pills
    document.getElementById('dayPills').innerHTML = prog.days.map((d) => `
      <button class="day-pill ${d.id === day.id ? 'active' : ''}" data-day="${d.id}">${esc(d.name)}</button>
    `).join('');

    // Summary
    const totalSets = day.exercises.reduce((s, e) => s + e.sets, 0);
    const doneSets = day.exercises.reduce((s, e) => {
      const rows = ensureExerciseLogs(e);
      return s + rows.filter((x) => x.done).length;
    }, 0);
    const pct = totalSets ? Math.round((doneSets / totalSets) * 100) : 0;

    document.getElementById('daySummaryCard').innerHTML = `
      <div class="card-title">
        <span>${esc(day.name)} — ${esc(day.arabic)}</span>
        <span class="badge emerald">${esc(prog.title)}</span>
      </div>
      <div class="card-sub" style="margin-bottom:10px;">${esc(day.focus)} • الزمن المتوقع: ${esc(day.estMin)} • ${totalSets} مجموعة</div>
      <div class="bar-row" style="margin-bottom:0;">
        <div class="bar-head"><span>تقدم الجلسة اليوم</span><strong class="c-emerald">${doneSets} / ${totalSets} مجموعة (${pct}%)</strong></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;"></div></div>
      </div>
    `;

    // Exercises
    document.getElementById('exercisesList').innerHTML = day.exercises.map((ex, idx) => {
      const rows = ensureExerciseLogs(ex);
      const verdict = getVerdict(ex, rows);
      const media = mediaUrls[ex.id];
      const herniaBadge = ex.hernia === 'danger'
        ? '<span class="badge rose">⚠ خطر للفتق</span>'
        : ex.hernia === 'caution'
          ? '<span class="badge amber">⚠ حذر للفتق</span>'
          : '<span class="badge emerald">✓ آمن للفتق</span>';

      const mediaHtml = media
        ? `<div class="media-box">
             ${media.type.startsWith('video')
               ? `<video src="${media.url}" controls loop muted playsinline></video>`
               : `<img src="${media.url}" alt="${esc(ex.name)}" />`}
           </div>`
        : '';

      return `
        <article class="ex-card ${ex.hernia === 'danger' ? 'has-danger' : ex.hernia === 'caution' ? 'has-caution' : ''}" data-ex="${ex.id}">
          <div class="ex-head">
            <div>
              <div class="ex-title">${idx + 1}. ${esc(ex.name)}</div>
              <div class="ex-ar">${esc(ex.arName)} • ${esc(ex.muscle)}</div>
            </div>
            ${herniaBadge}
          </div>

          <div class="ex-meta">
            <span class="badge">${ex.sets} × ${esc(ex.repText)}</span>
            <span class="badge sky">${esc(ex.rir)}</span>
            <span class="badge">راحة ${Math.round(ex.restSec)}ث</span>
            ${ex.lastWeight ? `<span class="badge amber">آخر وزن: ${esc(ex.lastWeight)}</span>` : ''}
          </div>

          ${ex.herniaNote ? `<div class="callout ${ex.hernia === 'danger' ? 'red' : 'amber'}">${esc(ex.herniaNote)}</div>` : ''}

          ${mediaHtml}

          <div class="media-actions">
            <a class="btn-link yt" href="${esc(ex.ytUrl)}" target="_blank" rel="noopener">▶ شرح YouTube</a>
            <button class="btn-link upload" data-upload="${ex.id}">📷 ${media ? 'تغيير' : 'أضف'} فيديو/GIF من جيمك</button>
            ${media ? `<button class="btn-link remove-media" data-del-media="${ex.id}">حذف</button>` : ''}
          </div>

          <div class="sets-header">
            <span>م</span>
            <span>الوزن (${esc(ex.unitHint || 'كجم/بلاطة')})</span>
            <span>العدات (${esc(ex.repText)})</span>
            <span>تم</span>
          </div>
          <div class="sets-table">
            ${rows.map((r, sIdx) => `
              <div class="set-row ${r.done ? 'done' : ''}">
                <div class="set-num">${sIdx + 1}</div>
                <input class="set-input" type="text" inputmode="decimal" placeholder="${esc(ex.lastWeight || 'وزن/بلاطة')}" value="${esc(r.w)}" data-ex="${ex.id}" data-set="${sIdx}" data-field="w" />
                <input class="set-input" type="number" inputmode="numeric" placeholder="${ex.repMin}-${ex.repMax}" value="${esc(r.r)}" data-ex="${ex.id}" data-set="${sIdx}" data-field="r" />
                <button class="set-check" data-check-ex="${ex.id}" data-check-set="${sIdx}" data-rest="${ex.restSec}">${r.done ? '✓' : '○'}</button>
              </div>
            `).join('')}
          </div>

          <div class="verdict ${verdict.cls}" id="verdict-${ex.id}">${esc(verdict.text)}</div>

          <div class="callout green"><strong>🪑 ظبطة الكرسي / الجهاز:</strong> ${esc(ex.setup)}</div>

          <details class="form-details">
            <summary><span>🎯 الأداء الصحيح والأخطاء ومتى تزيد الوزن</span><span>⌄</span></summary>
            <div class="callout"><strong>الأداء والزاوية:</strong> ${esc(ex.form)}</div>
            <div class="callout red"><strong>🚫 أخطاء لا تفعلها:</strong> ${esc(ex.mistakes)}</div>
            <div class="callout sky"><strong>↗ متى تزيد الوزن:</strong> ${esc(ex.progression)}</div>
          </details>
        </article>
      `;
    }).join('');

    document.getElementById('sessionNote').value = state.sessionNote || '';
  }

  // ===== Render Overview & InBody Tab =====
  function buildWeightSvg() {
    const pts = [...state.weighIns].sort((a, b) => a.date.localeCompare(b.date));
    if (pts.length < 2) return '<div class="card-sub">أضف وزنين على الأقل لعرض المنحنى.</div>';
    const W = 620, H = 190, padL = 42, padR = 16, padT = 18, padB = 30;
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

  function renderOverview() {
    const p = DATA.profile;
    const ib = DATA.inbody;
    const sorted = [...state.weighIns].sort((a, b) => a.date.localeCompare(b.date));
    const latestW = sorted.length ? sorted[sorted.length - 1].weight : p.inbodyLatestWeight;

    let rateMsg = '';
    if (sorted.length >= 2) {
      const a = sorted[sorted.length - 2];
      const b = sorted[sorted.length - 1];
      const days = Math.max(1, (new Date(b.date) - new Date(a.date)) / 86400000);
      const weeklyRate = ((a.weight - b.weight) / days) * 7;
      if (weeklyRate > 1.2) {
        rateMsg = `<div class="callout red">⚠ معدل النزول الأخير: <strong>${weeklyRate.toFixed(2)} كجم/أسبوع</strong> (أسرع من 1.2 كجم). راجع الكوتش لرفع السعرات قليلاً لحماية العضلات!</div>`;
      } else if (weeklyRate > 0) {
        rateMsg = `<div class="callout green">✅ معدل النزول الأخير: <strong>${weeklyRate.toFixed(2)} كجم/أسبوع</strong> — مثالي لحرق الدهون والحفاظ على العضلات.</div>`;
      } else {
        rateMsg = `<div class="callout amber">معدل التغير الأخير: ${weeklyRate.toFixed(2)} كجم/أسبوع. تابع الوزن الأسبوعي الصباحي مع ثبات الأكل والمياه.</div>`;
      }
    }

    document.getElementById('tab-overview').innerHTML = `
      <div class="kpi-grid cols-4">
        <div class="kpi">
          <div class="kpi-label">آخر وزن مسجل</div>
          <div class="kpi-val">${latestW} <span style="font-size:12px;color:var(--text-muted)">كجم</span></div>
          <div class="kpi-delta c-emerald">نزل من 119.3 كجم!</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">نسبة الدهون (PBF)</div>
          <div class="kpi-val">${ib.summary.pbfTo}%</div>
          <div class="kpi-delta c-emerald">-8.6% من سبتمبر</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">العضلات (SMM)</div>
          <div class="kpi-val">${ib.summary.smmTo} <span style="font-size:12px;color:var(--text-muted)">كجم</span></div>
          <div class="kpi-delta c-sky">زاوية الطور 6.9° ↑</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">الهدف الواقعي</div>
          <div class="kpi-val">80–84</div>
          <div class="kpi-delta c-amber">InBody: 82.2 كجم</div>
        </div>
      </div>

      <div class="callout amber">
        <strong>تنبيه هدف الميزان (مهم جداً):</strong> الكتلة الخالية من الدهون عندك (FFM) لوحدها = <strong>${p.ffmKg} كجم</strong> (عضلات + عظام + أعضاء + مياه). لذلك وزن 70 كجم غير واقعي إلا بخسارة ضخمة للعضلات؛ هدفك الرياضي الصح هو <strong>80–84 كجم</strong> (نسبة دهون ~12–15%).
      </div>

      <div class="card">
        <div class="card-title">
          <span>📈 منحنى الوزن (سبتمبر ← الآن)</span>
          <span class="badge emerald">BMR: 1880 | حرق: ~2799</span>
        </div>
        <div class="chart-wrap">${buildWeightSvg()}</div>
        ${rateMsg}
        <div class="weight-form" style="margin-top:10px;">
          <input class="text-input" id="wiDate" type="date" value="${todayStr()}" />
          <input class="text-input" id="wiWeight" type="number" step="0.1" inputmode="decimal" placeholder="الوزن صباحاً (كجم)" />
          <button class="btn emerald" style="min-width:auto;padding:10px 14px;" id="addWeightBtn">تسجيل</button>
        </div>
      </div>

      <div class="card">
        <div class="card-title">🗓️ دورة الـ 7 أيام (اضغط لفتح اليوم)</div>
        <div class="cycle-strip">
          ${p.cycleDays.map((c) => `
            <div class="cycle-pill ${c.type}" ${c.type === 'train' ? `data-jump-day="${c.code}"` : ''}>
              <div class="d-name">${esc(c.day)}</div>
              <div class="d-code">${esc(c.label)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-title">⚖️ التوازن العضلي (Segmental Lean)</div>
        ${ib.segmental.map((s) => `
          <div class="bar-row">
            <div class="bar-head">
              <span><strong>${esc(s.part)}</strong> — ${s.kg} كجم</span>
              <span class="${s.pct >= 105 ? 'c-emerald' : 'c-amber'}" style="font-weight:800;">${s.pct}%</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill ${s.pct < 105 ? 'amber' : ''}" style="width:${Math.min(100, (s.pct / 120) * 100)}%;"></div>
            </div>
          </div>
        `).join('')}
        <div class="card-sub">الدهون الحشوية (Visceral Fat): <strong class="c-rose">${p.visceralFat}</strong> — هدفنا ننزلها تحت 10 بالعجز المعتدل والمشي والنوم.</div>
      </div>
    `;
  }

  // ===== Render Diet & Cardio Tab =====
  function renderDiet() {
    const tObj = getTodayObj();
    const checks = [
      { id: 'protein', title: 'بروتين اليوم ≥ 135–155 جم', sub: 'صدور دجاج / جبنة قريش / تونة / زبادي يوناني' },
      { id: 'cooked', title: 'وزن الرز/المكرونة بعد الطبخ + الزيت بالميزان', sub: 'صفر سعرات مخفية' },
      { id: 'creatine', title: 'Creatine (4–5 جم)', sub: 'مع وجبة 9 م بعد التمرين' },
      { id: 'omega', title: 'Omega-3 (حباية)', sub: 'وسط وجبة فيها دهون (3 م)' },
      { id: 'zinc', title: 'C-Zinc (حباية)', sub: 'بعد الأكل مباشرة — مش على معدة فاضية!' },
      { id: 'cardio', title: 'كارديو آمن للركبة (30 دقيقة)', sub: 'إنكلاين 2–3 وسرعة 5.0–5.5 أو عجلة ثابتة' },
      { id: 'sleep', title: 'نوم 7 ساعات (12 ص – 7 ص)', sub: 'هدّي المياه من 11 م' }
    ];

    document.getElementById('tab-diet').innerHTML = `
      <div class="card">
        <div class="card-title">
          <span>💧 عدّاد المياه اليومي (${todayStr()})</span>
          <span class="badge sky">الهدف: 4 لتر+</span>
        </div>
        <div class="water-box">
          <button class="water-btn" id="waterMinusBtn">−</button>
          <div style="text-align:center;">
            <div class="water-val">${Number(tObj.waterL).toFixed(1)} لتر</div>
            <div style="font-size:11px;color:var(--text-muted);">مهم جداً للكرياتين و Chromax Cut ومنع الإمساك عشان الفتق</div>
          </div>
          <button class="water-btn" id="waterPlusBtn">+</button>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, (tObj.waterL / 4) * 100)}%;background:linear-gradient(90deg,#0284c7,#38bdf8);"></div></div>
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
        <div class="card-title">
          <span>🏃 الكارديو والسبيد رن (آمن للركبة والفتق)</span>
          <span class="badge emerald">حرق أعلى بنفس الوقت</span>
        </div>
        <div class="callout red"><strong>⚠ تحذير الركبة:</strong> ${esc(DATA.cardio.kneeWarning)}</div>
        ${DATA.cardio.options.map((o) => `
          <div class="hist-item">
            <div class="hist-head"><span>${esc(o.title)}</span><span class="c-emerald">${esc(o.kcal)}</span></div>
            <div style="font-size:12px;font-weight:700;color:var(--sky);margin-bottom:3px;">${esc(o.meta)}</div>
            <div class="hist-body">${esc(o.note)}</div>
          </div>
        `).join('')}
        <div class="card-sub" style="margin-top:8px;"><strong>ملخص مشيك الحالي:</strong> ${DATA.cardio.currentSteps.map((s) => `${s.label} (${s.value})`).join(' • ')}</div>
      </div>

      <div class="card">
        <div class="card-title">🕒 جدول يومك والصيام المتقطع (3 م ← 10:30 م)</div>
        ${DATA.schedule.map((s) => `
          <div class="tl-item">
            <div class="tl-time">${esc(s.time)}</div>
            <div>
              <div class="tl-title">${esc(s.title)}</div>
              <div class="tl-desc">${esc(s.desc)}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="card">
        <div class="card-title">💊 المكملات والأدوات</div>
        ${DATA.supplements.map((s) => `
          <div class="simple-row">
            <div>
              <div style="font-weight:800;">${esc(s.name)} <span style="color:var(--text-muted);font-weight:600;">(${esc(s.dose)})</span></div>
              <div style="font-size:11.5px;color:var(--text-muted);">${esc(s.when)}</div>
            </div>
            <span class="badge ${s.status === 'keep' ? 'emerald' : 'amber'}">${esc(s.label)}</span>
          </div>
        `).join('')}
        <div style="margin-top:10px;border-top:1px solid var(--border);padding-top:10px;">
          ${DATA.gear.map((g) => `
            <div class="simple-row">
              <div>
                <div style="font-weight:800;">${g.status === 'yes' ? '✅' : '❌'} ${esc(g.name)}</div>
                <div style="font-size:11.5px;color:var(--text-muted);">${esc(g.desc)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ===== Render Hernia Safety Tab =====
  function renderSafety() {
    const h = DATA.herniaSafety;
    document.getElementById('tab-safety').innerHTML = `
      <div class="callout red">
        <strong>تنبيه طبي مهم:</strong> التوصيات التالية احترازية عامة وليست تشخيصاً طبياً. وجود فتق منذ عدة سنوات مع ألم وحرقان متقطع بالأربية يستدعي استشارة جراح عام.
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
        <div class="card-title c-rose">🚨 علامات طوارئ (توجّه فوراً للطوارئ)</div>
        <div style="font-size:13px;line-height:1.65;">${esc(h.emergency)}</div>
      </div>

      <div class="card">
        <div class="card-title">🩺 أسئلة جاهزة لزيارة الجراح العام</div>
        ${h.doctorQuestions.map((q, i) => `<div class="simple-row"><span>${i + 1}. ${esc(q)}</span></div>`).join('')}
      </div>

      <div class="card">
        <div class="card-title">⚖️ RIR وكسر الوزن ببساطة</div>
        <div class="callout green">1. اقف قبل الفشل بعدّة أو اتنين (1–2 RIR) لما السرعة تبطأ لوحدها من غير ما تكتم نفسك.</div>
        <div class="callout amber">2. جوه الرينج (مثلاً 8 من 8–10): ممتاز، ثبّت الوزن وزود عدة المرة الجاية. تحت الرينج (5–6): الوزن تقيل، نزّله خطوة.</div>
        <div class="callout sky">3. جبت سقف العدات في كل المجموعات بأداء نظيف؟ ارفع الوزن أو البلاطة التمرين الجاي!</div>
      </div>
    `;
  }

  // ===== Render History & Export Tab =====
  function renderHistory() {
    document.getElementById('tab-history').innerHTML = `
      <div class="card">
        <div class="card-title">📤 التصدير والنسخ الاحتياطي الأوفلاين</div>
        <div class="btn-row">
          <button class="btn emerald" id="copyReportBtn2">📋 نسخ تقريري للكوتش</button>
          <button class="btn sky" id="exportCsvBtn">📥 تصدير Excel (CSV)</button>
        </div>
        <div class="btn-row" style="margin-top:8px;">
          <button class="btn" id="exportJsonBtn">💾 نسخ احتياطي (JSON)</button>
          <button class="btn" id="importJsonBtn">📂 استعادة نسخة</button>
        </div>
        <div class="card-sub" style="margin-top:8px;">جميع أوزانك وفيديوهات جيمك محفوظة محلياً داخل جهازك 100% أوفلاين ولا تُرفع لأي سيرفر.</div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>🗂️ سجل الجلسات المحفوظة (${state.history.length})</span>
        </div>
        ${state.history.length === 0
          ? '<div class="card-sub">لا توجد جلسات محفوظة بعد — خلّص تمرينك واضغط «حفظ الجلسة في السجل».</div>'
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

  // ===== Build Report for Coach/AI =====
  function buildCoachReport() {
    const prog = DATA.programs[state.program] || DATA.programs.vol2;
    const day = prog.days.find((d) => d.id === state.dayId) || prog.days[0];
    const sortedW = [...state.weighIns].sort((a, b) => a.date.localeCompare(b.date));
    const latestW = sortedW.length ? `${sortedW[sortedW.length - 1].weight} كجم (${sortedW[sortedW.length - 1].date})` : '-';
    const tObj = getTodayObj();

    let lines = [
      `📊 تقريري التدريبي — ${prog.title} | ${day.name} (${todayStr()})`,
      `⚖️ آخر وزن صباحي: ${latestW}`,
      `💧 المياه اليوم: ${Number(tObj.waterL).toFixed(1)} لتر`,
      `---`,
      `الأوزان والتكرارات:`
    ];
    day.exercises.forEach((ex) => {
      const rows = ensureExerciseLogs(ex);
      const summary = rows.map((r) => `${r.w || '-'}×${r.r || '-'}${r.done ? '✓' : ''}`).join(' | ');
      lines.push(`- ${ex.name} (${ex.repText}): ${summary}`);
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
    state.history.forEach((h) => {
      h.exercises.forEach((e) => {
        e.sets.forEach((s, idx) => {
          csv += `"${h.date}","${h.program}","${h.dayName}","${e.name}",${idx + 1},"${s.w || ''}","${s.r || ''}","${(h.note || '').replace(/"/g, '""')}"\n`;
        });
      });
    });
    if (state.history.length === 0) {
      const prog = DATA.programs[state.program];
      const day = prog.days.find((d) => d.id === state.dayId);
      day.exercises.forEach((e) => {
        ensureExerciseLogs(e).forEach((s, idx) => {
          csv += `"${todayStr()}","${prog.title}","${day.name}","${e.name}",${idx + 1},"${s.w || ''}","${s.r || ''}","${(state.sessionNote || '').replace(/"/g, '""')}"\n`;
        });
      });
    }
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `PPL_Log_${todayStr()}.csv`;
    a.click();
    toast('تم تصدير ملف CSV بنجاح 📥');
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `PPL_Backup_${todayStr()}.json`;
    a.click();
    toast('تم حفظ النسخة الاحتياطية 💾');
  }

  // ===== Tab Switching =====
  function switchTab(tab) {
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tab}`));
    if (tab === 'workout') renderWorkout();
    if (tab === 'overview') renderOverview();
    if (tab === 'diet') renderDiet();
    if (tab === 'safety') renderSafety();
    if (tab === 'history') renderHistory();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ===== Event Delegation =====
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

    const chkBtn = e.target.closest('.set-check');
    if (chkBtn) {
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
      renderWorkout();
      return;
    }

    if (e.target.closest('#saveSessionBtn')) {
      const prog = DATA.programs[state.program];
      const day = prog.days.find((d) => d.id === state.dayId);
      const exercisesSnap = day.exercises.map((ex) => ({
        name: ex.name,
        sets: ensureExerciseLogs(ex).map((s) => ({ ...s }))
      }));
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
      toast(`تم حفظ جلسة ${day.name} في السجل ✅`);
      return;
    }

    if (e.target.closest('#resetChecksBtn')) {
      const prog = DATA.programs[state.program];
      const day = prog.days.find((d) => d.id === state.dayId);
      day.exercises.forEach((ex) => {
        ensureExerciseLogs(ex).forEach((s) => { s.done = false; });
      });
      saveState();
      renderWorkout();
      toast('تم مسح علامات الصح لبدء جلسة جديدة');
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
      renderOverview();
      toast('تم تسجيل الوزن الصباحي ✅');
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
      const key = dc.dataset.dailyCheck;
      t.checks[key] = !t.checks[key];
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
      const exId = inp.dataset.ex;
      const sIdx = Number(inp.dataset.set);
      const field = inp.dataset.field;
      const prog = DATA.programs[state.program];
      const day = prog.days.find((d) => d.id === state.dayId);
      const ex = day.exercises.find((x) => x.id === exId);
      if (!ex) return;
      const rows = ensureExerciseLogs(ex);
      rows[sIdx][field] = inp.value;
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
      toast('تم حفظ فيديو/صورة جيمك أوفلاين! 📷');
      renderWorkout();
    } else {
      toast('المتصفح لم يسمح بحفظ الملف أوفلاين');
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

  // PWA Install & Service Worker
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById('installBtn');
    if (btn) btn.style.display = 'inline-flex';
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Init
  (async () => {
    await loadAllMedia();
    renderWorkout();
    updateRestUI();
  })();
})();
