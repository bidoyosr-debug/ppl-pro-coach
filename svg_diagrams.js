// Hevy-style sleek anatomical exercise reference SVGs (100% offline, zero external dependencies)
window.getExerciseVisual = function(exId, muscleText) {
  const id = String(exId || '').toLowerCase();

  let type = 'chest_incline';
  if (id.includes('chest_press') || id.includes('cp')) type = 'chest_press';
  else if (id.includes('butterfly') || id.includes('bfly')) type = 'butterfly';
  else if (id.includes('cable_cross') || id.includes('cc')) type = 'cable_cross';
  else if (id.includes('shoulder_press') || id.includes('shld')) type = 'shoulder_press';
  else if (id.includes('front_raise')) type = 'front_raise';
  else if (id.includes('lateral_raise') || id.includes('lat')) type = 'lateral_raise';
  else if (id.includes('overhead') || id.includes('oh')) type = 'triceps_oh';
  else if (id.includes('pushdown') || id.includes('pd')) type = 'triceps_pd';
  else if (id.includes('abs')) type = 'abs';
  else if (id.includes('lat_pulldown') || id.includes('lp')) type = 'lat_pulldown';
  else if (id.includes('seated_row') || id.includes('sr')) type = 'seated_row';
  else if (id.includes('back_ext')) type = 'back_ext';
  else if (id.includes('bent_over')) type = 'bent_over';
  else if (id.includes('single_arm') || id.includes('sa')) type = 'single_arm_row';
  else if (id.includes('rear_delt') || id.includes('rd')) type = 'rear_delt';
  else if (id.includes('face_pull') || id.includes('fp')) type = 'face_pull';
  else if (id.includes('shrugs')) type = 'shrugs';
  else if (id.includes('curl') || id.includes('biceps') || id.includes('forearm')) type = 'biceps';
  else if (id.includes('ext')) type = 'leg_ext';
  else if (id.includes('ham')) type = 'leg_curl';
  else if (id.includes('seated_calf') || id.includes('calf')) type = 'calf_seated';
  else if (id.includes('standing_calf')) type = 'calf_stand';
  else if (id.includes('adduction') || id.includes('add')) type = 'adduction';
  else if (id.includes('abduction') || id.includes('abd')) type = 'abduction';

  const scenes = {
    chest_incline: {
      angle: '30°',
      svg: `
        <line x1="28" y1="88" x2="112" y2="88" stroke="#27272a" stroke-width="3" stroke-linecap="round"/>
        <line x1="42" y1="88" x2="72" y2="54" stroke="#3f3f46" stroke-width="6" stroke-linecap="round"/>
        <line x1="72" y1="54" x2="90" y2="88" stroke="#3f3f46" stroke-width="5" stroke-linecap="round"/>
        <circle cx="52" cy="42" r="7" fill="#a1a1aa"/>
        <path d="M55 49 L76 66 L98 86" stroke="#d4d4d8" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M62 54 Q69 50 74 58" stroke="#10b981" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M65 56 L65 28" stroke="#e4e4e7" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="57" y="22" width="16" height="6" rx="2" fill="#10b981"/>
        <path d="M80 48 L80 28" stroke="#10b981" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#arr)"/>`
    },
    chest_press: {
      angle: '90°',
      svg: `
        <line x1="36" y1="88" x2="36" y2="34" stroke="#3f3f46" stroke-width="6" stroke-linecap="round"/>
        <line x1="36" y1="72" x2="68" y2="72" stroke="#3f3f46" stroke-width="5" stroke-linecap="round"/>
        <circle cx="48" cy="34" r="7" fill="#a1a1aa"/>
        <path d="M48 42 L48 68 L74 68 L74 88" stroke="#d4d4d8" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M52 46 L56 54" stroke="#10b981" stroke-width="6" stroke-linecap="round"/>
        <path d="M52 48 L88 48" stroke="#e4e4e7" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="86" y="40" width="6" height="16" rx="2" fill="#10b981"/>
        <path d="M68 36 L94 36" stroke="#10b981" stroke-width="2" stroke-dasharray="3 2"/>`
    },
    butterfly: {
      angle: 'عزل',
      svg: `
        <line x1="70" y1="24" x2="70" y2="88" stroke="#27272a" stroke-width="5" stroke-linecap="round"/>
        <circle cx="70" cy="32" r="7" fill="#a1a1aa"/>
        <path d="M70 40 L70 72" stroke="#d4d4d8" stroke-width="8" stroke-linecap="round"/>
        <path d="M58 46 Q70 50 82 46" stroke="#10b981" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M42 46 Q52 60 64 52" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="M98 46 Q88 60 76 52" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="M44 36 Q70 28 96 36" stroke="#10b981" stroke-width="2" stroke-dasharray="3 2" fill="none"/>`
    },
    cable_cross: {
      angle: 'أعلى←أسفل',
      svg: `
        <line x1="26" y1="16" x2="26" y2="88" stroke="#3f3f46" stroke-width="3"/>
        <line x1="114" y1="16" x2="114" y2="88" stroke="#3f3f46" stroke-width="3"/>
        <circle cx="70" cy="30" r="6.5" fill="#a1a1aa"/>
        <path d="M70 38 L70 64 L62 88 M70 64 L78 88" stroke="#d4d4d8" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M62 44 Q70 49 78 44" stroke="#10b981" stroke-width="5.5" stroke-linecap="round" fill="none"/>
        <line x1="26" y1="20" x2="64" y2="56" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="3 2"/>
        <line x1="114" y1="20" x2="76" y2="56" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="3 2"/>`
    },
    shoulder_press: {
      angle: '75°',
      svg: `
        <line x1="56" y1="88" x2="48" y2="34" stroke="#3f3f46" stroke-width="6" stroke-linecap="round"/>
        <circle cx="62" cy="32" r="7" fill="#a1a1aa"/>
        <path d="M60 40 L64 70 L84 70 L84 88" stroke="#d4d4d8" stroke-width="7" stroke-linecap="round" fill="none"/>
        <circle cx="62" cy="43" r="5" fill="#10b981"/>
        <path d="M62 43 L62 18" stroke="#e4e4e7" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="54" y="13" width="16" height="5" rx="2" fill="#10b981"/>`
    },
    lateral_raise: {
      angle: 'جانبي',
      svg: `
        <circle cx="70" cy="26" r="6.5" fill="#a1a1aa"/>
        <path d="M70 34 L70 64 L64 88 M70 64 L76 88" stroke="#d4d4d8" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <circle cx="58" cy="38" r="4.5" fill="#10b981"/><circle cx="82" cy="38" r="4.5" fill="#10b981"/>
        <line x1="58" y1="38" x2="30" y2="38" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round"/>
        <line x1="82" y1="38" x2="110" y2="38" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round"/>
        <rect x="25" y="34" width="6" height="9" rx="2" fill="#10b981"/>
        <rect x="109" y="34" width="6" height="9" rx="2" fill="#10b981"/>`
    },
    front_raise: {
      angle: 'أمامي',
      svg: `
        <circle cx="60" cy="26" r="6.5" fill="#a1a1aa"/>
        <path d="M60 34 L60 64 L56 88 M60 64 L66 88" stroke="#d4d4d8" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <circle cx="63" cy="38" r="4.5" fill="#10b981"/>
        <line x1="63" y1="38" x2="96" y2="38" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round"/>
        <rect x="95" y="33" width="7" height="10" rx="2" fill="#10b981"/>`
    },
    triceps_oh: {
      angle: 'تمديد',
      svg: `
        <line x1="34" y1="74" x2="34" y2="88" stroke="#3f3f46" stroke-width="3"/>
        <circle cx="68" cy="32" r="6.5" fill="#a1a1aa"/>
        <path d="M68 40 L68 66 L62 88 M68 66 L76 88" stroke="#d4d4d8" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <path d="M66 36 L66 20" stroke="#10b981" stroke-width="5" stroke-linecap="round"/>
        <path d="M66 20 L84 16" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round"/>
        <line x1="34" y1="74" x2="64" y2="26" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="3 2"/>`
    },
    triceps_pd: {
      angle: 'دفع أسفل',
      svg: `
        <line x1="94" y1="14" x2="94" y2="88" stroke="#3f3f46" stroke-width="3"/>
        <circle cx="56" cy="28" r="6.5" fill="#a1a1aa"/>
        <path d="M56 36 L58 64 L52 88 M58 64 L64 88" stroke="#d4d4d8" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <line x1="58" y1="39" x2="58" y2="54" stroke="#10b981" stroke-width="5" stroke-linecap="round"/>
        <line x1="58" y1="54" x2="80" y2="66" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round"/>
        <line x1="94" y1="18" x2="80" y2="66" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="3 2"/>`
    },
    abs: {
      angle: '⚠ حذر',
      svg: `
        <line x1="28" y1="84" x2="112" y2="84" stroke="#27272a" stroke-width="4" stroke-linecap="round"/>
        <circle cx="50" cy="54" r="6.5" fill="#a1a1aa"/>
        <path d="M56 58 Q66 72 78 72 L94 60 L102 82" stroke="#d4d4d8" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <path d="M62 64 Q70 72 76 68" stroke="#f43f5e" stroke-width="5" stroke-linecap="round" fill="none"/>`
    },
    lat_pulldown: {
      angle: 'سحب علوي',
      svg: `
        <line x1="70" y1="14" x2="70" y2="24" stroke="#38bdf8" stroke-width="2"/>
        <line x1="42" y1="24" x2="98" y2="24" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>
        <circle cx="70" cy="38" r="6.5" fill="#a1a1aa"/>
        <path d="M70 46 L70 74 L58 74 L58 88 M70 74 L82 74 L82 88" stroke="#d4d4d8" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <path d="M60 48 L70 62 L80 48" stroke="#10b981" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M46 24 L60 48 M94 24 L80 48" stroke="#e4e4e7" stroke-width="3.8" stroke-linecap="round"/>`
    },
    seated_row: {
      angle: 'سحب أفقي',
      svg: `
        <line x1="26" y1="84" x2="114" y2="84" stroke="#27272a" stroke-width="4"/>
        <circle cx="84" cy="34" r="6.5" fill="#a1a1aa"/>
        <path d="M84 42 L84 72 L46 74" stroke="#d4d4d8" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M82 46 L82 60" stroke="#10b981" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M82 48 L60 56" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round"/>
        <line x1="26" y1="56" x2="60" y2="56" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3 2"/>`
    },
    back_ext: {
      angle: '⚠ حذر',
      svg: `
        <line x1="36" y1="88" x2="72" y2="56" stroke="#3f3f46" stroke-width="5" stroke-linecap="round"/>
        <circle cx="96" cy="40" r="6.5" fill="#a1a1aa"/>
        <path d="M90 46 L68 62 L44 86" stroke="#d4d4d8" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M78 55 L68 62" stroke="#f43f5e" stroke-width="6" stroke-linecap="round"/>`
    },
    bent_over: {
      angle: '⚠ حذر',
      svg: `
        <circle cx="90" cy="38" r="6.5" fill="#a1a1aa"/>
        <path d="M84 42 L60 54 L56 88" stroke="#d4d4d8" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M78 45 L64 52" stroke="#f43f5e" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="78" y1="45" x2="78" y2="74" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round"/>
        <circle cx="78" cy="76" r="6" fill="#f59e0b"/>`
    },
    single_arm_row: {
      angle: 'يد واحدة',
      svg: `
        <line x1="32" y1="64" x2="104" y2="64" stroke="#3f3f46" stroke-width="5" stroke-linecap="round"/>
        <circle cx="94" cy="38" r="6.5" fill="#a1a1aa"/>
        <path d="M88 42 L54 46 L52 64" stroke="#d4d4d8" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <path d="M84 43 L66 45" stroke="#10b981" stroke-width="5" stroke-linecap="round"/>
        <line x1="80" y1="44" x2="76" y2="76" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round"/>
        <rect x="70" y="75" width="12" height="5" rx="2" fill="#10b981"/>`
    },
    rear_delt: {
      angle: 'خلفي',
      svg: `
        <line x1="70" y1="24" x2="70" y2="88" stroke="#27272a" stroke-width="5"/>
        <circle cx="70" cy="32" r="7" fill="#a1a1aa"/>
        <path d="M70 40 L70 72" stroke="#d4d4d8" stroke-width="8" stroke-linecap="round"/>
        <path d="M56 44 L84 44" stroke="#10b981" stroke-width="5" stroke-linecap="round"/>
        <line x1="56" y1="44" x2="32" y2="48" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round"/>
        <line x1="84" y1="44" x2="108" y2="48" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round"/>`
    },
    face_pull: {
      angle: 'للوجه',
      svg: `
        <line x1="28" y1="26" x2="28" y2="88" stroke="#3f3f46" stroke-width="3"/>
        <circle cx="82" cy="30" r="6.5" fill="#a1a1aa"/>
        <path d="M82 38 L82 66 L76 88 M82 66 L88 88" stroke="#d4d4d8" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <circle cx="80" cy="40" r="4.5" fill="#10b981"/>
        <path d="M80 40 L62 32" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round"/>
        <line x1="28" y1="30" x2="62" y2="32" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3 2"/>`
    },
    shrugs: {
      angle: 'ترابيس',
      svg: `
        <circle cx="70" cy="28" r="6.5" fill="#a1a1aa"/>
        <path d="M60 37 L70 34 L80 37" stroke="#10b981" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M70 36 L70 66 L64 88 M70 66 L76 88" stroke="#d4d4d8" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <line x1="58" y1="38" x2="56" y2="66" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round"/>
        <line x1="82" y1="38" x2="84" y2="66" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round"/>`
    },
    biceps: {
      angle: 'عزل باي',
      svg: `
        <circle cx="62" cy="26" r="6.5" fill="#a1a1aa"/>
        <path d="M62 34 L62 66 L58 88 M62 66 L68 88" stroke="#d4d4d8" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <line x1="64" y1="38" x2="64" y2="54" stroke="#10b981" stroke-width="5" stroke-linecap="round"/>
        <line x1="64" y1="54" x2="82" y2="42" stroke="#e4e4e7" stroke-width="4" stroke-linecap="round"/>
        <circle cx="84" cy="40" r="4.5" fill="#10b981"/>`
    },
    leg_ext: {
      angle: 'أمامي',
      svg: `
        <line x1="42" y1="34" x2="42" y2="70" stroke="#3f3f46" stroke-width="5" stroke-linecap="round"/>
        <line x1="42" y1="70" x2="72" y2="70" stroke="#3f3f46" stroke-width="5" stroke-linecap="round"/>
        <circle cx="50" cy="34" r="6.5" fill="#a1a1aa"/>
        <path d="M50 42 L50 66 L76 66" stroke="#d4d4d8" stroke-width="7" stroke-linecap="round" fill="none"/>
        <line x1="54" y1="66" x2="74" y2="66" stroke="#10b981" stroke-width="6" stroke-linecap="round"/>
        <line x1="76" y1="66" x2="104" y2="66" stroke="#e4e4e7" stroke-width="5.5" stroke-linecap="round"/>`
    },
    leg_curl: {
      angle: 'خلفي',
      svg: `
        <line x1="36" y1="70" x2="104" y2="70" stroke="#3f3f46" stroke-width="5" stroke-linecap="round"/>
        <circle cx="44" cy="54" r="6.5" fill="#a1a1aa"/>
        <path d="M50 58 L82 64" stroke="#d4d4d8" stroke-width="7" stroke-linecap="round"/>
        <line x1="62" y1="60" x2="80" y2="63" stroke="#10b981" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="82" y1="64" x2="72" y2="36" stroke="#e4e4e7" stroke-width="5" stroke-linecap="round"/>`
    },
    calf_seated: {
      angle: 'سمانة جالس',
      svg: `
        <circle cx="54" cy="32" r="6.5" fill="#a1a1aa"/>
        <path d="M54 40 L54 64 L78 64 L78 86" stroke="#d4d4d8" stroke-width="7" stroke-linecap="round" fill="none"/>
        <line x1="78" y1="70" x2="78" y2="83" stroke="#10b981" stroke-width="6" stroke-linecap="round"/>
        <rect x="70" y="54" width="16" height="6" rx="2" fill="#38bdf8"/>`
    },
    calf_stand: {
      angle: '⚠ حمل عمودي',
      svg: `
        <circle cx="70" cy="24" r="6.5" fill="#a1a1aa"/>
        <path d="M70 32 L70 64 L70 86" stroke="#d4d4d8" stroke-width="7" stroke-linecap="round"/>
        <line x1="70" y1="70" x2="70" y2="84" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
        <rect x="58" y="28" width="24" height="5" rx="2" fill="#f43f5e"/>`
    },
    adduction: {
      angle: 'ضامة',
      svg: `
        <circle cx="70" cy="30" r="6.5" fill="#a1a1aa"/>
        <path d="M70 38 L70 64" stroke="#d4d4d8" stroke-width="7" stroke-linecap="round"/>
        <path d="M70 64 L54 84 M70 64 L86 84" stroke="#10b981" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M54 78 L66 78 M86 78 L74 78" stroke="#38bdf8" stroke-width="2"/>`
    },
    abduction: {
      angle: 'مبعدة',
      svg: `
        <circle cx="70" cy="30" r="6.5" fill="#a1a1aa"/>
        <path d="M70 38 L70 64" stroke="#d4d4d8" stroke-width="7" stroke-linecap="round"/>
        <path d="M70 64 L48 84 M70 64 L92 84" stroke="#10b981" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M62 78 L46 78 M78 78 L94 78" stroke="#38bdf8" stroke-width="2"/>`
    }
  };

  const s = scenes[type] || scenes.chest_incline;
  return `
    <div class="hevy-thumb" title="${muscleText || ''}">
      <svg viewBox="0 0 140 96" aria-hidden="true">
        ${s.svg}
      </svg>
      <span class="hevy-tag">${s.angle}</span>
    </div>
  `;
};
