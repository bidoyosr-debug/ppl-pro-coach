// PPL PRO Coach — Complete Offline Data (Egyptian Arabic, Zero Clutter)
window.APP_DATA = {
  profile: {
    name: 'خطتك الشخصية — PPL VOL.2',
    heightCm: 176,
    latestWeightPrompt: 106.0,
    inbodyLatestWeight: 104.7,
    targetWeightMin: 80,
    targetWeightMax: 84,
    inbodyTargetWeight: 82.2,
    ffmKg: 69.9,
    smmKg: 39.9,
    pbf: 33.2,
    fatMassKg: 34.8,
    bmr: 1880,
    tdeeEst: 2799,
    visceralFat: 15,
    trunkFatKg: 18.9,
    phaseAngle: 6.9,
    cycleDays: [
      { day: 'السبت', code: 'push1', label: 'Push 1', type: 'train' },
      { day: 'الأحد', code: 'pull1', label: 'Pull 1', type: 'train' },
      { day: 'الإثنين', code: 'rest1', label: 'راحة+مشي', type: 'rest' },
      { day: 'الثلاثاء', code: 'push2', label: 'Push 2', type: 'train' },
      { day: 'الأربعاء', code: 'pull2', label: 'Pull 2', type: 'train' },
      { day: 'الخميس', code: 'legs', label: 'Legs', type: 'train' },
      { day: 'الجمعة', code: 'rest2', label: 'راحة+مشي', type: 'rest' }
    ]
  },

  inbody: {
    summary: {
      period: 'سبتمبر ← ديسمبر',
      weightFrom: 119.3,
      weightTo: 104.7,
      pbfFrom: 41.8,
      pbfTo: 33.2,
      smmFrom: 39.4,
      smmPeak: 41.3,
      smmTo: 39.9,
      phaseFrom: 6.4,
      phaseTo: 6.9
    },
    history: [
      { date: '2026-09-15', label: 'سبتمبر', weight: 119.3, pbf: 41.8, smm: 39.4, visceral: 19, phase: 6.4 },
      { date: '2026-10-26', label: 'أكتوبر', weight: 113.2, pbf: 37.9, smm: 41.3, visceral: 17, phase: 6.6 },
      { date: '2026-12-13', label: 'ديسمبر', weight: 104.7, pbf: 33.2, smm: 39.9, visceral: 15, phase: 6.9 }
    ],
    segmental: [
      { part: 'الذراع الأيمن', kg: 4.12, pct: 112.2 },
      { part: 'الذراع الأيسر', kg: 4.12, pct: 112.2 },
      { part: 'الجذع (Trunk)', kg: 31.2, pct: 106.8 },
      { part: 'الرجل اليمنى', kg: 10.25, pct: 100.5 },
      { part: 'الرجل اليسرى', kg: 10.21, pct: 100.1 }
    ]
  },

  coachDiet: {
    title: 'نظام الكوتش (~1700 كالوري) + تريكات الشبع والعضل',
    breadNote: 'عيش ريتش بيك الأسمر (Sugar Free): ممتاز وفيه ألياف وبروتين أعلى من العيش الأبيض — 4 شرائح في اليوم.',
    meals: [
      {
        name: 'وجبة 1 — الفطار (3:00 عصراً في الشغل)',
        items: [
          '3 شرائح توست أسمر ريتش بيك (Sugar Free)',
          '3 بيضات (أو بديل متعادل البروتين: علبة زبادي يوناني + بياض بيضتين)',
          'خيار وطماطم بكمية مفتوحة للشبع',
          '💊 حباية Omega-3 وسط الوجبة'
        ]
      },
      {
        name: 'سناك قبل الجيم (5:45 مساءً)',
        items: [
          'توستة من حصة العشاء أو علبة زبادي يوناني من حصة اليوم (أو موزة صغيرة لو محتاج طاقة)',
          '☕ قهوة سادة بدون سكر (اختياري قبل الجيم)'
        ]
      },
      {
        name: 'وجبة 2 — الغداء الأساسي (9:00 – 9:30 م بعد التمرين)',
        items: [
          '180–200 جم صدر دجاج (أو 250 جم سمك / 180 جم لحم قليل الدهن)',
          '233 جم أرز مسلوق أو 192 جم مكرونة مسلوقة (موزونين بعد الطبخ بدون سمن!)',
          'طبق سلطة كبير (250–300 جم — كبّره عشان يشبعك ويمنع الإمساك)',
          '10 جم زيت زيتون بالمعلقة الموزونة',
          '💊 سكوب Creatine (4–5 جم) + حباية C-Zinc بعد الأكل مباشرة'
        ]
      },
      {
        name: 'وجبة 3 — العشاء الخفيف (10:00 – 10:30 مساءً)',
        items: [
          '1 شريحة توست أسمر ريتش بيك',
          '200 جم جبنة قريش (أو علبة تونة مصفاة) + سلطة',
          'لو اخترت جبنة قريش أو تونة: ضيف معلقة زيت زيتون صغيرة (لو بيض: شيل الزيت)'
        ]
      }
    ],
    goldenRules: [
      'البروتين ما يقلش عن 135–155 جم يومياً عشان تحافظ على الـ 39.9 كجم عضل.',
      'الرز والمكرونة بيتوزنوا بعد الطبخ، والزيت بالمعلقة الموزونة.',
      'لو الوزن نزل أكتر من 1.2 كجم/أسبوع باستمرار أو أوزان الجيم وقعت أسبوعين ورا بعض ← كلم الكوتش يرفعلك السعرات لـ 2000–2150.'
    ]
  },

  programs: {
    vol2: {
      id: 'vol2',
      badge: 'برنامج الكوتش الأصلي',
      title: 'PPL VOL.2',
      days: [
        {
          id: 'push1',
          name: 'Push 1',
          arabic: 'الدفع الأول',
          focus: 'الصدر العلوي + الكتف + الترايسبس',
          estMin: '60–70 د',
          exercises: [
            {
              id: 'v2_p1_db_incline',
              name: 'DB Incline Chest Press',
              arName: 'ضغط صدر علوي بالدمبل',
              muscle: 'الصدر العلوي',
              sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 150,
              lastWeight: '15 كجم', unitHint: 'كجم/يد', safety: 'safe',
              swap: { name: 'Incline Chest Press (Hammer)', arName: 'جهاز الصدر العلوي بالتارات', note: 'أأمن للكتف والجذع لو البنش الحر زحمة أو تقيل' },
              setup: 'البنش على 30° (تاني سنّة بعد المسطح — أوطى من النص). ارفع المقعد الصغير سنّة عشان ما تتزحلقش.',
              form: 'ثبّت كتافك لورا ولتحت، كوعك زاوية 45° مش مفتوح للجنب. انزل بالراحة في ثانيتين لحد مد مريح في أعلى صدرك، وادفع لفوق مع زفير سلس.',
              mistakes: 'ترفع البنش 45° (وقتها الكتف الأمامي بيسرق التمرين)، تفتح كوعك 90°، تنط بالوزن من تحت، أو تكتم نفسك.',
              progression: 'لما تجيب 3×12 بنظافة ونفس منتظم ← امسك الدمبل اللي بعده وابدأ من 8–10 عدات.',
              ytUrl: 'https://www.youtube.com/watch?v=QsYre__-aro'
            },
            {
              id: 'v2_p1_chest_press',
              name: 'Chest Press Machine',
              arName: 'جهاز ضغط الصدر',
              muscle: 'وسط الصدر',
              sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 120,
              lastWeight: '22.5 كجم', unitHint: 'كجم / بلاطة', safety: 'safe',
              swap: { name: 'Incline Hammer Strength', arName: 'ضغط صدر علوي تارات', note: 'لو عايز تركيز زيادة على أعلى الصدر' },
              setup: 'اظبط الكرسي بحيث المقابض تبقى عند نص/تحت صدرك بشوية (مش عند رقبتك).',
              form: 'ظهرك لازق بالمسند، ادفع للأمام بزفير سلس من غير ما تقفل كوعك بعنف، وارجع بالراحة.',
              mistakes: 'ترفع كتافك ناحية ودانك، تطلع راسك لقدام، أو تقوّس أسفل ظهرك.',
              progression: 'لما تجيب 3×12 بتحكم ← زوّد بلاطة واحدة أو أصغر زيادة متاحة.',
              ytUrl: 'https://www.youtube.com/watch?v=fGm-ef-4PVk'
            },
            {
              id: 'v2_p1_butterfly',
              name: 'Butterfly Machine (Pec Deck)',
              arName: 'جهاز الفراشة',
              muscle: 'عزل الصدر',
              sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1 RIR', restSec: 105,
              lastWeight: '52 كجم', unitHint: 'كجم / بلاطة', safety: 'safe',
              swap: { name: 'Cable Cross High to Low', arName: 'كابل كروس', note: 'بديل ممتاز لو الفراشة مشغولة' },
              setup: 'المقابض بمستوى صدرك، وكوعك فيه تَنية خفيفة ثابتة طول التمرين.',
              form: 'اعصر صدرك جوه لمدة ثانية كاملة، وارجع ببطء لمد مريح من غير ما يشد كتفك.',
              mistakes: 'ترجع لورا زيادة عن مرونة كتفك، أو تتني كوعك وتلعبها كأنها ضغط.',
              progression: '3×12 بعصر واضح ← زوّد بلاطة واحدة.',
              ytUrl: 'https://www.youtube.com/watch?v=O-OBCfyh9Fw'
            },
            {
              id: 'v2_p1_shoulder_press',
              name: 'DB Shoulder Press',
              arName: 'ضغط كتف بالدمبل جالس',
              muscle: 'الكتف الأمامي والجانبي',
              sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '2 RIR', restSec: 120,
              lastWeight: '', unitHint: 'كجم/يد', safety: 'safe',
              setup: 'ارفع البنش لـ 90° وبعدين نزّله سنّة واحدة لورا (75–80°). ظهرك مسنود تماماً.',
              form: 'خلي كوعك مايل لقدام حاجة بسيطة، انزل لحد مستوى ودانك وادفع لفوق مع زفير.',
              mistakes: 'تقوس أسفل ظهرك لورا، تخبط الدمبلز ببعض فوق راسك، أو تتهز.',
              progression: '3×12 بثبات تام ← زوّد أصغر دمبل متاح.',
              ytUrl: 'https://www.youtube.com/results?search_query=seated+dumbbell+shoulder+press+form+jeff+nippard'
            },
            {
              id: 'v2_p1_lateral_raise',
              name: 'Lateral Raise',
              arName: 'رفرفة جانبي بالدمبل',
              muscle: 'الكتف الجانبي',
              sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1 RIR', restSec: 90,
              lastWeight: '', unitHint: 'كجم/يد', safety: 'safe',
              setup: 'اقف مريح وميل بجذعك لقدام سنة خفيفة أوي (أو اقعد بظهر مسنود).',
              form: 'ارفع دراعك في زاوية مائلة لقدام شوية لحد مستوى كتفك بهدوء، وانزل في ثانيتين.',
              mistakes: 'تمسك وزن تقيل وتهز جسمك، أو ترفع رقبتك والترابيس لفوق.',
              progression: '3×12 بهدوء ← زوّد أقل وزن (أو وصل لـ 15 عدة الأول لو القفزة كبيرة).',
              ytUrl: 'https://www.youtube.com/watch?v=n5dsI9qQXwY'
            },
            {
              id: 'v2_p1_cable_overhead',
              name: 'Cable Overhead Triceps',
              arName: 'ترايسبس كابل فوق الرأس',
              muscle: 'الترايسبس (الرأس الطويل)',
              sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 90,
              lastWeight: '', unitHint: 'بلاطة', safety: 'safe',
              setup: 'البكرة عند مستوى الحوض، قدّم رجل قدام رجل عشان تبقى ثابت ومش شادت بطنك.',
              form: 'ثبّت كوعينك جنب راسك، انزل بالراحة لإطالة كاملة وافرد ساعدك لفوق بزفير.',
              mistakes: 'كوعك يفتح لبره، أو تقوّس ظهرك عشان تزق الوزن.',
              progression: '3×12 بثبات كوعين ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/watch?v=1u18yJELsh0'
            },
            {
              id: 'v2_p1_rope_pushdown',
              name: 'Rope Push Down',
              arName: 'دفع الحبل للأسفل (ترايسبس)',
              muscle: 'الترايسبس',
              sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 90,
              lastWeight: '', unitHint: 'بلاطة', safety: 'safe',
              setup: 'البكرة فوق خالص، كوعينك لازقين جنب ضلوعك ومش بيتحركوا.',
              form: 'افرد لتحت بالكامل وافتح طرفي الحبل سنة بسيطة، واطلع بالراحة فوق زاوية 90° شوية.',
              mistakes: 'كوعك يرجع ويطلع لقدام، أو تتني جسمك فوق الحبل.',
              progression: '3×12 بثبات كوعين ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/results?search_query=triceps+rope+pushdown+form+renaissance+periodization'
            },
            {
              id: 'v2_p1_abs',
              name: 'Abs Workout',
              arName: 'تمارين البطن',
              muscle: 'البطن',
              sets: 3, repMin: 10, repMax: 15, repText: '3 مجموعات', rir: 'حذر طبي', restSec: 60,
              lastWeight: '', unitHint: 'وزن جسم', safety: 'danger',
              safetyNote: '⚠ تنبيه أمان الجذع: تمارين البطن بترفع الضغط الداخلي في البطن ومنطقة الأربية. يفضل استشارة دكتور قبلها أو وقفها فوراً لو حسيت بأي شد أو حرقان.',
              swap: { name: 'تخطي / مشي خفيف 10 د', arName: 'راحة للبطن والأربية', note: 'أأمن لحالتك لحد التقييم الطبي' },
              setup: 'من غير أوزان إضافية وبهدوء تام.',
              form: 'زفير مستمر وقت الحركة وممنوع كتم النفس نهائياً.',
              mistakes: 'كتم النفس، العصر العنيف للبطن، أو تكملة التمرين مع وجود أي شد.',
              progression: 'لا تزوّد أوزان هنا بدون موافقة الطبيب.',
              ytUrl: 'https://www.youtube.com/results?search_query=core+breathing+brace+safe+exercises'
            }
          ]
        },
        {
          id: 'push2',
          name: 'Push 2',
          arabic: 'الدفع الثاني',
          focus: 'الصدر العلوي + كابل + كتف + ترايسبس',
          estMin: '55–65 د',
          exercises: [
            {
              id: 'v2_p2_db_incline',
              name: 'DB Incline Bench',
              arName: 'ضغط صدر علوي بالدمبل',
              muscle: 'الصدر العلوي',
              sets: 3, repMin: 8, repMax: 10, repText: '8–10', rir: '1–2 RIR', restSec: 150,
              lastWeight: '15 كجم', unitHint: 'كجم/يد', safety: 'safe',
              swap: { name: 'Incline Hammer Strength', arName: 'جهاز الصدر العلوي تارات', note: 'ثبات أعلى وتركيز حلو على أعلى الصدر' },
              setup: 'البنش 30° (تاني سنّة بعد المسطح).',
              form: 'نفس تكنيك Push 1، نزول هادي في ثانيتين وزفير وأنت بتدفع.',
              mistakes: 'زاوية 45°، فتح الكوع 90°، كتم النفس.',
              progression: '3×10 نظيف ← زوّد أصغر دمبل متاح.',
              ytUrl: 'https://www.youtube.com/watch?v=QsYre__-aro'
            },
            {
              id: 'v2_p2_cable_cross',
              name: 'Cable Cross High to Low',
              arName: 'كابل كروس من أعلى لأسفل',
              muscle: 'الصدر',
              sets: 3, repMin: 10, repMax: 15, repText: '10–15', rir: '1 RIR', restSec: 105,
              lastWeight: '', unitHint: 'بلاطة', safety: 'safe',
              setup: 'البكرتين فوق خالص. رجل قدام رجل للثبات.',
              form: 'انحناءة خفيفة في كوعك واسحب لتحت قدام وسطك مع عصر واضح، وارجع بالراحة.',
              mistakes: 'تزق بالكتف الأمامي كأنه ضغط، أو تحبس نفسك.',
              progression: '3×15 بعصر واضح ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/results?search_query=high+to+low+cable+fly+form+jeff+nippard'
            },
            {
              id: 'v2_p2_butterfly',
              name: 'Butterfly Machine',
              arName: 'جهاز الفراشة',
              muscle: 'عزل الصدر',
              sets: 3, repMin: 10, repMax: 15, repText: '10–15', rir: '1 RIR', restSec: 90,
              lastWeight: '52 كجم', unitHint: 'كجم / بلاطة', safety: 'safe',
              setup: 'المقابض في مستوى نص الصدر.',
              form: 'عصر ثانية بالداخل ورجوع بطيء.',
              mistakes: 'السرعة أو فتح الذراع لمدى يوجع الكتف.',
              progression: '3×15 بتحكم ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/watch?v=O-OBCfyh9Fw'
            },
            {
              id: 'v2_p2_front_raise',
              name: 'DB Front Raises',
              arName: 'رفرفة أمامي بالدمبل',
              muscle: 'الكتف الأمامي',
              sets: 3, repMin: 12, repMax: 12, repText: '12', rir: '2 RIR', restSec: 75,
              lastWeight: '', unitHint: 'كجم/يد', safety: 'safe',
              setup: 'اقعد بظهر مسنود على البنش عشان تمنع المرجحة وتريح جذعك.',
              form: 'ارفع لمستوى كتفك بهدوء وانزل ببطء.',
              mistakes: 'مرجحة الظهر، أو رفع الدمبل فوق دماغك.',
              progression: 'العبها بوزن خفيف نضيف وزوّد ببطء.',
              ytUrl: 'https://www.youtube.com/results?search_query=dumbbell+front+raise+form+renaissance+periodization'
            },
            {
              id: 'v2_p2_lateral_raise',
              name: 'Lateral Raises',
              arName: 'رفرفة جانبي بالدمبل',
              muscle: 'الكتف الجانبي',
              sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1 RIR', restSec: 90,
              lastWeight: '', unitHint: 'كجم/يد', safety: 'safe',
              setup: 'رقبة مسترخية، كتفك لتحت.',
              form: 'رفع لحد مستوى الكتف بهدوء ونزول متحكم فيه.',
              mistakes: 'هز الجسم ورفع الترابيس.',
              progression: '3×12 ← زوّد أقل وزن (أو وصل لـ 15 الأول).',
              ytUrl: 'https://www.youtube.com/watch?v=n5dsI9qQXwY'
            },
            {
              id: 'v2_p2_cable_overhead',
              name: 'Cable Overhead',
              arName: 'ترايسبس كابل فوق الرأس',
              muscle: 'الترايسبس',
              sets: 3, repMin: 12, repMax: 12, repText: '12', rir: '1–2 RIR', restSec: 90,
              lastWeight: '', unitHint: 'بلاطة', safety: 'safe',
              setup: 'رجل قدام رجل وكوعين جنب راسك.',
              form: 'مد كامل ورا الراس وبعدين فرد بزفير.',
              mistakes: 'تفتح كوعك أو تقوّس ظهرك.',
              progression: '3×12 ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/watch?v=1u18yJELsh0'
            },
            {
              id: 'v2_p2_rope_pushdown',
              name: 'Rope Push Down',
              arName: 'دفع الحبل للأسفل',
              muscle: 'الترايسبس',
              sets: 3, repMin: 12, repMax: 12, repText: '12', rir: '1–2 RIR', restSec: 90,
              lastWeight: '', unitHint: 'بلاطة', safety: 'safe',
              setup: 'كوعين جنب جسمك ثابتين.',
              form: 'فرد كامل لتحت مع فتح خفيف للحبل.',
              mistakes: 'تحريك الكوع أو الانحناء على الحبل.',
              progression: '3×12 ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/results?search_query=triceps+rope+pushdown+form+renaissance+periodization'
            }
          ]
        },
        {
          id: 'pull1',
          name: 'Pull 1',
          arabic: 'السحب الأول',
          focus: 'الظهر + الكتف الخلفي + البايسبس + الترابيس',
          estMin: '55–65 د',
          exercises: [
            {
              id: 'v2_pl1_lat_pulldown',
              name: 'Lat Pulldown',
              arName: 'سحب علوي للظهر',
              muscle: 'المجنص (Lats)',
              sets: 3, repMin: 10, repMax: 13, repText: '10–13', rir: '1–2 RIR', restSec: 135,
              lastWeight: '45 كجم', unitHint: 'كجم / بلاطة', safety: 'safe',
              setup: 'ثبّت فخدك تحت المخدة كويس من غير فراغ. قبضة أوسع من كتفك شوية.',
              form: 'اسحب البار لأعلى صدرك بإنك تنزل كوعك لتحت (استخدم Lifting Straps لو الساعد تعب قبل ظهرك)، واطلع بالراحة لإطالة كاملة.',
              mistakes: 'ترمي ظهرك لورا جامد وتلعب بالزخم، أو تسحب ورا الرقبة.',
              progression: '3×13 نضيف ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/results?search_query=lat+pulldown+form+jeff+nippard'
            },
            {
              id: 'v2_pl1_seated_row',
              name: 'Seated Row V-Bar',
              arName: 'سحب أرضي V-Bar',
              muscle: 'وسط الظهر والمجنص',
              sets: 3, repMin: 10, repMax: 13, repText: '10–13', rir: '1–2 RIR', restSec: 120,
              lastWeight: '', unitHint: 'بلاطة', safety: 'caution',
              safetyNote: '⚠ أمان الجذع: ثبت ظهرك مفرود ومش تتمرجح لقدام ولورا بقوة أو تكتم نفسك.',
              setup: 'ركبتك متنية سنة بسيطة، صدرك مرفوع وظهرك مفرود.',
              form: 'اسحب المقبض ناحية أسفل بطنك واعصر لوحي الكتف، وارجع بتحكم.',
              mistakes: 'المرجحة بأسفل الظهر، أو رفع كتافك ناحية ودانك.',
              progression: '3×13 بجذع ثابت ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/results?search_query=seated+cable+row+v+bar+form+renaissance+periodization'
            },
            {
              id: 'v2_pl1_back_ext',
              name: 'Back Extension',
              arName: 'تمرين أسفل الظهر',
              muscle: 'أسفل الظهر',
              sets: 3, repMin: 10, repMax: 13, repText: '10–13', rir: 'حذر طبي', restSec: 90,
              lastWeight: '', unitHint: 'وزن جسم', safety: 'danger',
              safetyNote: '⚠ تنبيه أمان الجذع: المخدة بتضغط على الحوض والبطن. لو حسيت بأي ضغط أو حرقان في الأربية أوقفه فوراً.',
              swap: { name: 'تخطي / Seated Row خفيف', arName: 'حماية للبطن والحوض', note: 'بدون ضغط على منطقة الحوض' },
              setup: 'المخدة تحت عظمة الحوض عشان الثني يبقى من مفصل الورك.',
              form: 'طلوع هادي لحد استقامة الظهر فقط مع زفير منتظم.',
              mistakes: 'تقوس زيادة لورا لفوق أو حمل وزن تقيل.',
              progression: 'لا تزود وزن بدون تقييم طبي.',
              ytUrl: 'https://www.youtube.com/results?search_query=45+degree+back+extension+form+jeff+nippard'
            },
            {
              id: 'v2_pl1_rear_delt',
              name: 'Rear Delt Fly Machine',
              arName: 'جهاز الكتف الخلفي',
              muscle: 'الكتف الخلفي',
              sets: 3, repMin: 10, repMax: 13, repText: '10–13', rir: '1 RIR', restSec: 90,
              lastWeight: '39 كجم', unitHint: 'كجم / بلاطة', safety: 'safe',
              setup: 'صدرك على المسند، والكرسي مظبوط بحيث كتفك على خط ذراع الجهاز.',
              form: 'افتح دراعك لورا بقوس واسع للتركيز على الكتف الخلفي من غير ما تعصر الترابيس.',
              mistakes: 'وزن تقيل يسرق الشغل للترابيس، أو هز الراس.',
              progression: '3×13 بدون تدخل الترابيس ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/results?search_query=reverse+pec+deck+rear+delt+fly+form+renaissance+periodization'
            },
            {
              id: 'v2_pl1_db_curl',
              name: 'Dumbbell Curl',
              arName: 'بايسبس بالدمبل',
              muscle: 'البايسبس',
              sets: 3, repMin: 10, repMax: 13, repText: '10–13', rir: '1–2 RIR', restSec: 90,
              lastWeight: '', unitHint: 'كجم/يد', safety: 'safe',
              setup: 'العبها قاعد بمسند ظهر عشان تمنع المرجحة وتخفف الحمل عن بطنك.',
              form: 'كوعك ثابت جنب جسمك، اطلع بسلاسة وانزل في ثانيتين لمد كامل.',
              mistakes: 'تتهز بظهرك أو تطلع كوعك لقدام.',
              progression: '3×13 بدون مرجحة ← زوّد أقل دمبل.',
              ytUrl: 'https://www.youtube.com/results?search_query=seated+dumbbell+curl+form+jeff+nippard'
            },
            {
              id: 'v2_pl1_rope_curl',
              name: 'Rope Curl',
              arName: 'بايسبس بالحبل',
              muscle: 'البايسبس والساعد',
              sets: 3, repMin: 10, repMax: 13, repText: '10–13', rir: '1–2 RIR', restSec: 90,
              lastWeight: '', unitHint: 'بلاطة', safety: 'safe',
              setup: 'البكرة تحت خالص، الإبهام لفوق (قبضة محايدة).',
              form: 'ثبت كوعينك جنب ضلوعك، اسحب لفوق وانزل بالراحة.',
              mistakes: 'تميل لورا أو تسيب الوزن يقع.',
              progression: '3×13 بتحكم ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/results?search_query=cable+rope+hammer+curl+form+rp'
            },
            {
              id: 'v2_pl1_shrugs',
              name: 'Shrugs',
              arName: 'ترابيس',
              muscle: 'الترابيس العلوية',
              sets: 3, repMin: 10, repMax: 13, repText: '10–13', rir: '2 RIR', restSec: 75,
              lastWeight: '', unitHint: 'كجم/يد', safety: 'caution',
              safetyNote: '⚠ أمان الجذع: بلاش أوزان مبالغ فيها تشد جذعك لتحت وتضطرك تكتم نفسك.',
              setup: 'وقوف مريح، الدمبل جنب الفخذين.',
              form: 'ارفع كتافك لفوق مستقيم (من غير ما تلفهم!)، اثبت ثانية وانزل بالراحة.',
              mistakes: 'لف الكتف دوائر، تني الكوع، أو كتم النفس.',
              progression: 'زوّد بهدوء مع نفس منتظم.',
              ytUrl: 'https://www.youtube.com/results?search_query=dumbbell+shrugs+form+renaissance+periodization'
            }
          ]
        },
        {
          id: 'pull2',
          name: 'Pull 2',
          arabic: 'السحب الثاني',
          focus: 'الظهر + البايسبس + الكتف الخلفي',
          estMin: '65–75 د',
          exercises: [
            {
              id: 'v2_pl2_seated_row',
              name: 'Seated Row Close Grip',
              arName: 'سحب أرضي قبضة ضيقة',
              muscle: 'وسط الظهر والمجنص',
              sets: 3, repMin: 8, repMax: 13, repText: '8–13', rir: '1–2 RIR', restSec: 120,
              lastWeight: '', unitHint: 'بلاطة', safety: 'caution',
              safetyNote: '⚠ حافظ على ظهرك ثابت وممنوع المرجحة أو كتم النفس.',
              setup: 'صدرك مرفوع، ركبتك متنية خفيف.',
              form: 'اسحب لأسفل البطن واعصر لوحي الكتف بزفير سلس.',
              mistakes: 'المرجحة بالظهر أو رفع الأكتاف.',
              progression: '3×13 بجذع ثابت ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/results?search_query=seated+cable+row+v+bar+form+renaissance+periodization'
            },
            {
              id: 'v2_pl2_lat_pulldown',
              name: 'Lat Pulldown',
              arName: 'سحب علوي للظهر',
              muscle: 'المجنص',
              sets: 3, repMin: 8, repMax: 13, repText: '8–13', rir: '1–2 RIR', restSec: 120,
              lastWeight: '45 كجم', unitHint: 'كجم / بلاطة', safety: 'safe',
              setup: 'الفخد مثبت كويس تحت المخدة.',
              form: 'اسحب لأعلى صدرك بقيادة الكوعين واطلع لمد كامل.',
              mistakes: 'المرجحة لورا أو السحب ورا الرقبة.',
              progression: '3×13 نضيف ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/results?search_query=lat+pulldown+form+jeff+nippard'
            },
            {
              id: 'v2_pl2_bent_over',
              name: 'Bent Over Row',
              arName: 'تجديف بالبار منحني',
              muscle: 'الظهر الكامل',
              sets: 3, repMin: 8, repMax: 10, repText: '8–10', rir: 'حذر طبي', restSec: 135,
              lastWeight: '', unitHint: 'كجم', safety: 'danger',
              safetyNote: '⚠ تنبيه أمان الجذع: التمرين ده بيرفع الضغط داخل البطن جداً. لو حسيت بأي شد في البطن أو الأربية بدّله فوراً بالسحب الأرضي.',
              swap: { name: 'Seated Row / Chest Supported Row', arName: 'سحب بمسند صدر أو أرضي', note: 'نفس عضلات الظهر بأمان أعلى بكتير على الجذع' },
              setup: 'ظهر مستقيم 45° وركبتين متنيتين.',
              form: 'سحب للبطن بدون ارتداد وبدون كتم نفس.',
              mistakes: 'تقويس أسفل الظهر أو المرجحة.',
              progression: 'الأمان أولاً — بدون زيادة وزن عند أي شد.',
              ytUrl: 'https://www.youtube.com/results?search_query=barbell+bent+over+row+form+jeff+nippard'
            },
            {
              id: 'v2_pl2_single_arm_row',
              name: 'Single Arm Dumbbell Row',
              arName: 'سحب دمبل يد واحدة',
              muscle: 'المجنص ووسط الظهر',
              sets: 3, repMin: 8, repMax: 10, repText: '8–10/يد', rir: '2 RIR', restSec: 90,
              lastWeight: '', unitHint: 'كجم/يد', safety: 'caution',
              safetyNote: '⚠ اسند ركبتك وإيدك الحرة كويس على البنش عشان تشيل الحمل من بطنك. لو فيه أي شد في الأربية بدله.',
              swap: { name: 'Seated Row (يد واحدة على الكابل)', arName: 'سحب كابل يد واحدة جالس', note: 'أسهل على الأربية والجذع' },
              setup: 'ركبة ويد مسنودين تماماً على البنش وظهرك مستوي.',
              form: 'اسحب الدمبل في قوس ناحية جيب بنطلونك (الورك)، وانزل بالراحة.',
              mistakes: 'لف الجذع لسرقة العدة أو السحب ناحية الكتف.',
              progression: '3×10 لكل يد بدون التواء ← زوّد أصغر دمبل.',
              ytUrl: 'https://www.youtube.com/results?search_query=single+arm+dumbbell+row+form+renaissance+periodization'
            },
            {
              id: 'v2_pl2_shrugs',
              name: 'Shrugs',
              arName: 'ترابيس',
              muscle: 'الترابيس',
              sets: 3, repMin: 12, repMax: 14, repText: '12–14', rir: '2 RIR', restSec: 75,
              lastWeight: '', unitHint: 'كجم/يد', safety: 'caution',
              safetyNote: '⚠ نفس منتظم ووزن معقول بدون شد في البطن.',
              setup: 'وقوف مريح.',
              form: 'رفع مستقيم لفوق وتوقف ثانية.',
              mistakes: 'تدوير الكتف.',
              progression: '3×14 ← زوّد بهدوء.',
              ytUrl: 'https://www.youtube.com/results?search_query=dumbbell+shrugs+form+renaissance+periodization'
            },
            {
              id: 'v2_pl2_biceps_ss',
              name: 'Biceps Superset',
              arName: 'سوبر ست بايسبس',
              muscle: 'البايسبس',
              sets: 2, repMin: 10, repMax: 12, repText: 'مجموعتان', rir: '1–2 RIR', restSec: 90,
              lastWeight: '', unitHint: 'كجم / بلاطة', safety: 'caution',
              safetyNote: '⚠ ما تكتمش نفسك مع التعب في السوبر ست.',
              setup: 'تمرينين خفاف ورا بعض (مثلاً دمبل + حبل).',
              form: 'مدى كامل وتنفس سلس.',
              mistakes: 'السرعة على حساب التكنيك.',
              progression: 'ثبّت نفس التمرينين لتتبع الأوزان.',
              ytUrl: 'https://www.youtube.com/results?search_query=biceps+curl+form+jeff+nippard'
            },
            {
              id: 'v2_pl2_face_pull',
              name: 'Face Pull',
              arName: 'سحب حبل للوجه',
              muscle: 'الكتف الخلفي والكفة المدورة',
              sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 90,
              lastWeight: '', unitHint: 'بلاطة', safety: 'safe',
              setup: 'البكرة بمستوى وشك.',
              form: 'اسحب الحبل ناحية جبهتك ولف ساعدك لبره كأنك بتستعرض البايسبس.',
              mistakes: 'تسحب لصدرك لتحت أو تميل لورا.',
              progression: '3×12 بدوران خارجي واضح ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/results?search_query=face+pull+proper+form+athleanx+jeff+nippard'
            },
            {
              id: 'v2_pl2_forearm',
              name: 'Forearm',
              arName: 'تمارين الساعد',
              muscle: 'الساعد والقبضة',
              sets: 2, repMin: 12, repMax: 15, repText: 'مجموعتان', rir: '1–2 RIR', restSec: 60,
              lastWeight: '', unitHint: 'كجم', safety: 'safe',
              setup: 'ساعدك مسنود على البنش أو ركبتك.',
              form: 'حركة كاملة للمعصم بتحكم.',
              mistakes: 'وزن تقيل يقصر المدى.',
              progression: 'وصل لـ 15 عدة قبل رفع الوزن.',
              ytUrl: 'https://www.youtube.com/results?search_query=wrist+curl+forearm+form+jeff+nippard'
            }
          ]
        },
        {
          id: 'legs',
          name: 'Legs',
          arabic: 'يوم الأرجل',
          focus: 'أمامي + خلفي + ضامة + مبعدة + سمانة',
          estMin: '50–60 د',
          exercises: [
            {
              id: 'v2_lg_ext',
              name: 'Leg Extension',
              arName: 'جهاز الفخذ الأمامي',
              muscle: 'الفخذ الأمامي',
              sets: 3, repMin: 10, repMax: 13, repText: '10–13', rir: '1–2 RIR', restSec: 120,
              lastWeight: '43 كجم', unitHint: 'كجم / بلاطة', safety: 'safe',
              setup: 'مسند الظهر مظبوط بحيث ركبتك تبقى قصاد مفصلة الجهاز بالظبط. (التمرين ده بيقوي صابونة الركبة!).',
              form: 'افرد لفوق بالكامل واثبت نص ثانية، وانزل بالراحة في ثانيتين.',
              mistakes: 'تركل بسرعة لفوق أو ترفع المؤخرة عن الكرسي.',
              progression: '3×13 بتحكم ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/results?search_query=leg+extension+form+renaissance+periodization'
            },
            {
              id: 'v2_lg_ham',
              name: 'Hamstring Curl',
              arName: 'جهاز الفخذ الخلفي',
              muscle: 'الفخذ الخلفي',
              sets: 3, repMin: 10, repMax: 13, repText: '10–13', rir: '1–2 RIR', restSec: 120,
              lastWeight: '43 كجم', unitHint: 'كجم / بلاطة', safety: 'safe',
              setup: 'المخدة تحت السمانة وفوق الكاحل مباشرة، وحوضك ثابت على الكرسي.',
              form: 'تني كامل بتحكم ثم رجوع بطيء مع زفير.',
              mistakes: 'ترفع حوضك لفوق أو ترمي الوزن.',
              progression: '3×13 ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/results?search_query=leg+curl+machine+form+renaissance+periodization'
            },
            {
              id: 'v2_lg_seated_calf',
              name: 'Seated Calf Machine',
              arName: 'سمانة جالس',
              muscle: 'السمانة',
              sets: 3, repMin: 10, repMax: 13, repText: '10–13', rir: '1–2 RIR', restSec: 75,
              lastWeight: '', unitHint: 'كجم', safety: 'safe',
              setup: 'أمشاط رجلك على الحافة والمخدة فوق ركبتك (أأمن بكتير للجذع من الواقف).',
              form: 'انزل للآخر واثبت ثانية، واطلع لفوق للآخر واثبت ثانية.',
              mistakes: 'النط السريع اللي بيضيع فايدة السمانة.',
              progression: '3×13 مع التوقفين ← زوّد أقل وزن.',
              ytUrl: 'https://www.youtube.com/results?search_query=seated+calf+raise+form+renaissance+periodization'
            },
            {
              id: 'v2_lg_standing_calf',
              name: 'Standing Calf Raise',
              arName: 'سمانة واقف',
              muscle: 'السمانة',
              sets: 3, repMin: 10, repMax: 13, repText: '10–13', rir: 'حذر طبي', restSec: 75,
              lastWeight: '', unitHint: 'بلاطة', safety: 'danger',
              safetyNote: '⚠ تنبيه أمان الجذع: الوزن العمودي على الكتف بينتقل مباشرة للبطن. الأفضل تبدّله بـ Seated Calf.',
              swap: { name: 'Seated Calf Machine (3 مجموعات زيادة)', arName: 'سمانة جالس', note: 'بدون أي ضغط عمودي على الجذع' },
              setup: 'ركبتك ثابتة بدون قفل عنيف.',
              form: 'نزول هادي وتوقف ثانية في الإطالة مع زفير سلس.',
              mistakes: 'كتم النفس أو النط.',
              progression: 'لا تبالغ في الوزن العمودي.',
              ytUrl: 'https://www.youtube.com/results?search_query=standing+calf+raise+form+jeff+nippard'
            },
            {
              id: 'v2_lg_adduction',
              name: 'Adduction',
              arName: 'جهاز الضامة',
              muscle: 'الضامة (داخل الفخذ)',
              sets: 3, repMin: 10, repMax: 13, repText: '10–13', rir: '1–2 RIR', restSec: 90,
              lastWeight: '', unitHint: 'بلاطة', safety: 'caution',
              safetyNote: '⚠ تنبيه منطقة الأربية: ممنوع تفتح رجلك بسرعة أو بمدى زيادة يفاجئ الأربية! افتح بالراحة لمدى مريح بس.',
              setup: 'ظهرك مسنود، ابدأ بمدى فتح متوسط مريح.',
              form: 'ضم الفخذين بتحكم وعصر ثانية، وافتح بالراحة جداً.',
              mistakes: 'تسيب الأوزان تخبط أو تفتح فجأة.',
              progression: '3×13 بدون أي شد ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/results?search_query=hip+adduction+machine+form+rp'
            },
            {
              id: 'v2_lg_abduction',
              name: 'Abduction',
              arName: 'جهاز المبعدة',
              muscle: 'الألوية الجانبية',
              sets: 3, repMin: 10, repMax: 13, repText: '10–13', rir: '1–2 RIR', restSec: 90,
              lastWeight: '', unitHint: 'بلاطة', safety: 'safe',
              setup: 'ظهرك لازق في المسند.',
              form: 'افتح لبره بسلاسة واثبت ثانية وارجع بالراحة.',
              mistakes: 'المرجحة بالجذع.',
              progression: '3×13 ← زوّد بلاطة.',
              ytUrl: 'https://www.youtube.com/results?search_query=hip+abduction+machine+form+rp'
            }
          ]
        }
      ]
    },

    vol3: {
      id: 'vol3',
      badge: 'البديل المعدّل الأخف على الجذع',
      title: 'PPL VOL.3',
      days: [
        {
          id: 'push1', name: 'Push 1', arabic: 'الدفع الأول (معدّل)', focus: '16 مجموعة متوازنة', estMin: '50–60 د',
          exercises: [
            { id: 'v3_p1_db_inc', name: 'DB Incline Chest Press (30°)', arName: 'ضغط صدر علوي بالدمبل', muscle: 'الصدر العلوي', sets: 3, repMin: 8, repMax: 10, repText: '8–10', rir: '1–2 RIR', restSec: 150, lastWeight: '15 كجم', unitHint: 'كجم/يد', safety: 'safe', setup: 'بنش 30°.', form: 'كوع 45° ونزول 2–3 ث.', mistakes: 'بنش 45°.', progression: '3×10 ← زوّد دمبل.', ytUrl: 'https://www.youtube.com/watch?v=QsYre__-aro' },
            { id: 'v3_p1_cp', name: 'Chest Press Machine', arName: 'جهاز ضغط الصدر', muscle: 'وسط الصدر', sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 120, lastWeight: '22.5 كجم', unitHint: 'كجم', safety: 'safe', setup: 'مقبض بمستوى نص الصدر.', form: 'دفع سلس بزفير.', mistakes: 'رفع الكتف.', progression: '3×12 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/watch?v=fGm-ef-4PVk' },
            { id: 'v3_p1_bfly', name: 'Butterfly Machine', arName: 'جهاز الفراشة', muscle: 'عزل الصدر', sets: 2, repMin: 12, repMax: 15, repText: '12–15', rir: '1 RIR', restSec: 90, lastWeight: '52 كجم', unitHint: 'كجم', safety: 'safe', setup: 'مقبض بمستوى الصدر.', form: 'عصر ثانية ورجوع هادي.', mistakes: 'مدى مؤلم.', progression: '2×15 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/watch?v=O-OBCfyh9Fw' },
            { id: 'v3_p1_shld', name: 'DB Shoulder Press (75°)', arName: 'ضغط كتف جالس', muscle: 'الكتف الأمامي', sets: 2, repMin: 10, repMax: 12, repText: '10–12', rir: '2 RIR', restSec: 120, lastWeight: '', unitHint: 'كجم/يد', safety: 'safe', setup: '90° ثم سنّة لورا.', form: 'كوع للأمام سنة.', mistakes: 'تقويس الظهر.', progression: '2×12 ← زوّد دمبل.', ytUrl: 'https://www.youtube.com/results?search_query=seated+dumbbell+shoulder+press+form' },
            { id: 'v3_p1_lat', name: 'Lateral Raise', arName: 'رفرفة جانبي', muscle: 'الكتف الجانبي', sets: 3, repMin: 12, repMax: 15, repText: '12–15', rir: '1 RIR', restSec: 75, lastWeight: '', unitHint: 'كجم/يد', safety: 'safe', setup: 'ميل خفيف للأمام.', form: 'ارفع لمستوى الكتف بهدوء.', mistakes: 'مرجحة.', progression: '3×15 ← زوّد وزن.', ytUrl: 'https://www.youtube.com/watch?v=n5dsI9qQXwY' },
            { id: 'v3_p1_oh', name: 'Cable Overhead Triceps', arName: 'ترايسبس فوق الرأس', muscle: 'الترايسبس', sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 90, lastWeight: '', unitHint: 'بلاطة', safety: 'safe', setup: 'كوعين جنب راسك.', form: 'إطالة كاملة وفرد.', mistakes: 'تقويس ظهر.', progression: '3×12 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/watch?v=1u18yJELsh0' }
          ]
        },
        {
          id: 'push2', name: 'Push 2', arabic: 'الدفع الثاني (معدّل)', focus: '15 مجموعة متوازنة', estMin: '50 د',
          exercises: [
            { id: 'v3_p2_db_inc', name: 'DB Incline Chest Press (30°)', arName: 'ضغط صدر علوي', muscle: 'الصدر العلوي', sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 150, lastWeight: '15 كجم', unitHint: 'كجم/يد', safety: 'safe', setup: 'بنش 30°.', form: 'تحكم في النزول.', mistakes: 'الارتداد.', progression: '3×12 ← زوّد دمبل.', ytUrl: 'https://www.youtube.com/watch?v=QsYre__-aro' },
            { id: 'v3_p2_cc', name: 'Cable Cross High to Low', arName: 'كابل كروس', muscle: 'الصدر', sets: 3, repMin: 12, repMax: 15, repText: '12–15', rir: '1 RIR', restSec: 90, lastWeight: '', unitHint: 'بلاطة', safety: 'safe', setup: 'رجل قدام رجل.', form: 'سحب لتحت وعصر.', mistakes: 'تحويله لضغط.', progression: '3×15 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/results?search_query=high+to+low+cable+fly+form' },
            { id: 'v3_p2_cp', name: 'Incline Hammer / Chest Press', arName: 'جهاز ضغط الصدر', muscle: 'الصدر', sets: 2, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 120, lastWeight: '22.5 كجم', unitHint: 'كجم', safety: 'safe', setup: 'مقبض بمستوى أعلى/نص الصدر.', form: 'حركة هادية.', mistakes: 'التسرع.', progression: '2×12 ← زوّد وزن.', ytUrl: 'https://www.youtube.com/watch?v=fGm-ef-4PVk' },
            { id: 'v3_p2_lat', name: 'Lateral Raise', arName: 'رفرفة جانبي', muscle: 'الكتف الجانبي', sets: 4, repMin: 12, repMax: 15, repText: '12–15', rir: '1 RIR', restSec: 75, lastWeight: '', unitHint: 'كجم/يد', safety: 'safe', setup: 'رقبة مسترخية.', form: 'تحكم سلس.', mistakes: 'مرجحة.', progression: '4×15 ← زوّد وزن.', ytUrl: 'https://www.youtube.com/watch?v=n5dsI9qQXwY' },
            { id: 'v3_p2_pd', name: 'Rope Push Down', arName: 'دفع الحبل للأسفل', muscle: 'الترايسبس', sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 90, lastWeight: '', unitHint: 'بلاطة', safety: 'safe', setup: 'كوعين جنب جسمك.', form: 'فرد كامل.', mistakes: 'تحريك الكوع.', progression: '3×12 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/results?search_query=triceps+rope+pushdown+form' }
          ]
        },
        {
          id: 'pull1', name: 'Pull 1', arabic: 'السحب الأول (معدّل)', focus: '13 مجموعة بدون إجهاد زائد', estMin: '45–50 د',
          exercises: [
            { id: 'v3_pl1_lp', name: 'Lat Pulldown', arName: 'سحب علوي', muscle: 'المجنص', sets: 4, repMin: 8, repMax: 12, repText: '8–12', rir: '1–2 RIR', restSec: 135, lastWeight: '45 كجم', unitHint: 'كجم', safety: 'safe', setup: 'فخد مثبت.', form: 'سحب لأعلى الصدر.', mistakes: 'مرجحة.', progression: '4×12 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/results?search_query=lat+pulldown+form+jeff+nippard' },
            { id: 'v3_pl1_sr', name: 'Seated Row V-Bar', arName: 'سحب أرضي V-Bar', muscle: 'وسط الظهر', sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 120, lastWeight: '', unitHint: 'بلاطة', safety: 'caution', setup: 'جذع ثابت.', form: 'سحب لأسفل البطن.', mistakes: 'انحناء مفرط.', progression: '3×12 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/results?search_query=seated+cable+row+v+bar+form' },
            { id: 'v3_pl1_rd', name: 'Rear Delt Fly Machine', arName: 'جهاز الكتف الخلفي', muscle: 'الكتف الخلفي', sets: 3, repMin: 12, repMax: 15, repText: '12–15', rir: '1 RIR', restSec: 90, lastWeight: '39 كجم', unitHint: 'كجم', safety: 'safe', setup: 'كتف على خط الذراع.', form: 'قوس واسع.', mistakes: 'تدخل الترابيس.', progression: '3×15 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/results?search_query=reverse+pec+deck+rear+delt+fly+form' },
            { id: 'v3_pl1_dc', name: 'Dumbbell Curl (جالس)', arName: 'بايسبس دمبل جالس', muscle: 'البايسبس', sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 90, lastWeight: '', unitHint: 'كجم/يد', safety: 'safe', setup: 'ظهر مسنود.', form: 'نزول بطيء.', mistakes: 'مرجحة.', progression: '3×12 ← زوّد دمبل.', ytUrl: 'https://www.youtube.com/results?search_query=seated+dumbbell+curl+form' }
          ]
        },
        {
          id: 'pull2', name: 'Pull 2', arabic: 'السحب الثاني (معدّل)', focus: '14 مجموعة متوازنة', estMin: '50 د',
          exercises: [
            { id: 'v3_pl2_sr', name: 'Seated Row Close Grip', arName: 'سحب أرضي ضيق', muscle: 'وسط الظهر', sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 120, lastWeight: '', unitHint: 'بلاطة', safety: 'caution', setup: 'ثبات الجذع.', form: 'سحب سلس.', mistakes: 'زخم الظهر.', progression: '3×12 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/results?search_query=seated+cable+row+form' },
            { id: 'v3_pl2_lp', name: 'Lat Pulldown', arName: 'سحب علوي', muscle: 'المجنص', sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 120, lastWeight: '45 كجم', unitHint: 'كجم', safety: 'safe', setup: 'فخد ثابت.', form: 'مد كامل.', mistakes: 'تقصير المدى.', progression: '3×12 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/results?search_query=lat+pulldown+form' },
            { id: 'v3_pl2_sa', name: 'Single Arm DB Row', arName: 'سحب دمبل يد واحدة', muscle: 'المجنص', sets: 2, repMin: 10, repMax: 12, repText: '10–12/يد', rir: '2 RIR', restSec: 90, lastWeight: '', unitHint: 'كجم/يد', safety: 'caution', setup: 'يد وركبة مسنودين.', form: 'سحب للورك.', mistakes: 'لف الجذع.', progression: '2×12 ← زوّد دمبل.', ytUrl: 'https://www.youtube.com/results?search_query=single+arm+dumbbell+row+form' },
            { id: 'v3_pl2_fp', name: 'Face Pull', arName: 'فيس بول', muscle: 'الكتف الخلفي', sets: 3, repMin: 12, repMax: 15, repText: '12–15', rir: '1–2 RIR', restSec: 90, lastWeight: '', unitHint: 'بلاطة', safety: 'safe', setup: 'بكرة بمستوى الوش.', form: 'دوران خارجي.', mistakes: 'وزن تقيل.', progression: '3×15 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/results?search_query=face+pull+form' },
            { id: 'v3_pl2_rc', name: 'Rope Curl', arName: 'بايسبس بالحبل', muscle: 'البايسبس', sets: 3, repMin: 10, repMax: 12, repText: '10–12', rir: '1–2 RIR', restSec: 90, lastWeight: '', unitHint: 'بلاطة', safety: 'safe', setup: 'قبضة محايدة.', form: 'نزول بطيء.', mistakes: 'ميل لورا.', progression: '3×12 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/results?search_query=cable+rope+hammer+curl+form' }
          ]
        },
        {
          id: 'legs', name: 'Legs', arabic: 'يوم الأرجل (معدّل)', focus: 'حجم أفضل للأرجل بأمان كامل', estMin: '50 د',
          exercises: [
            { id: 'v3_lg_ext', name: 'Leg Extension', arName: 'جهاز الفخذ الأمامي', muscle: 'الفخذ الأمامي', sets: 4, repMin: 10, repMax: 15, repText: '10–15', rir: '1–2 RIR', restSec: 120, lastWeight: '43 كجم', unitHint: 'كجم', safety: 'safe', setup: 'محور الجهاز على الركبة.', form: 'توقف بالأعلى ونزول بطيء.', mistakes: 'الركل.', progression: '4×15 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/results?search_query=leg+extension+form' },
            { id: 'v3_lg_ham', name: 'Hamstring Curl', arName: 'جهاز الفخذ الخلفي', muscle: 'الفخذ الخلفي', sets: 4, repMin: 10, repMax: 15, repText: '10–15', rir: '1–2 RIR', restSec: 120, lastWeight: '43 كجم', unitHint: 'كجم', safety: 'safe', setup: 'حوض ثابت.', form: 'ثني كامل.', mistakes: 'رفع الحوض.', progression: '4×15 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/results?search_query=leg+curl+machine+form' },
            { id: 'v3_lg_add', name: 'Adduction Machine', arName: 'جهاز الضامة', muscle: 'الضامة', sets: 3, repMin: 12, repMax: 15, repText: '12–15', rir: '1–2 RIR', restSec: 90, lastWeight: '', unitHint: 'بلاطة', safety: 'caution', setup: 'ظهر مدعوم.', form: 'فتح بطيء لمدى مريح.', mistakes: 'مد مفاجئ.', progression: '3×15 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/results?search_query=hip+adduction+machine+form' },
            { id: 'v3_lg_abd', name: 'Abduction Machine', arName: 'جهاز المبعدة', muscle: 'الألوية الجانبية', sets: 3, repMin: 12, repMax: 15, repText: '12–15', rir: '1–2 RIR', restSec: 90, lastWeight: '', unitHint: 'بلاطة', safety: 'safe', setup: 'ظهر مدعوم.', form: 'توقف ثانية عند الفتح.', mistakes: 'المرجحة.', progression: '3×15 ← زوّد بلاطة.', ytUrl: 'https://www.youtube.com/results?search_query=hip+abduction+machine+form' },
            { id: 'v3_lg_calf', name: 'Seated Calf Machine', arName: 'سمانة جالس', muscle: 'السمانة', sets: 3, repMin: 12, repMax: 15, repText: '12–15', rir: '1–2 RIR', restSec: 75, lastWeight: '', unitHint: 'كجم', safety: 'safe', setup: 'بدون حمل عمودي.', form: 'توقف بالأسفل والأعلى.', mistakes: 'النط.', progression: '3×15 ← زوّد وزن.', ytUrl: 'https://www.youtube.com/results?search_query=seated+calf+raise+form' }
          ]
        }
      ]
    }
  },

  schedule: [
    { time: '7:00 ص – 3:00 م', title: 'فترة الصيام المتقطع', desc: 'مياه + قهوة سادة أو شاي بدون سكر أو لبن. (ممنوع C-Zinc على معدة فاضية)' },
    { time: '3:00 م', title: 'وجبة 1 (في الشغل)', desc: 'الفطار من نظام الكوتش + حباية Omega-3 وسط الأكل.' },
    { time: '5:45 م', title: 'سناك قبل الجيم', desc: 'حاجة خفيفة من نفس النظام (توستة أو زبادي يوناني) + قهوة سادة لو حابب.' },
    { time: '7:00 – 8:30 م', title: 'الجيم + الكارديو الآمن', desc: 'تمرين PPL + 30 دقيقة كارديو آمن للركبة والجذع.' },
    { time: '9:00 – 9:30 م', title: 'وجبة 2 (بعد التمرين)', desc: 'الغداء الأساسي + سكوب Creatine 4–5 جم + حباية C-Zinc بعد الأكل.' },
    { time: '10:00 – 10:30 م', title: 'وجبة 3 (عشاء خفيف)', desc: 'جبنة قريش أو تونة بالسلطة عشان ما تنامش بمعدة تقيلة.' },
    { time: '12:00 ص – 7:00 ص', title: 'النوم (7 ساعات)', desc: 'هدّي المياه من 11 م عشان نومك ما يتقطعش.' }
  ],

  cardio: {
    kneeWarning: 'عند إنكلاين 12 مع وزن 104.7 كجم بيحصل احتكاك وتعب لصـابونة الركبة. البديل: إنكلاين 2–3 بالكتير + سرعة 5.0–5.5 أو عجلة ثابتة.',
    options: [
      { title: 'الخيار 1 — المشاية الآمنة للركبة', meta: '30 دقيقة | سرعة 5.0–5.5 | إنكلاين 2–3', kcal: '~260–290 سعرة', note: 'ممنوع تمسك في إيد المشاية (بيقلل الحرق 25–30%).' },
      { title: 'الخيار 2 — الدمج الأريح للمفاصل', meta: '15 د مشاية (سرعة 5.0، إنكلاين 2) + 15 د عجلة ثابتة', kcal: '~250–280 سعرة', note: 'العجلة بتزيّت الركبة بدون وزن جسمك عليها.' },
      { title: 'الخيار 3 — لو الركبة بتعمل صوت', meta: '30 دقيقة عجلة ثابتة (مقاومة متوسطة)', kcal: '~220–260 سعرة', note: 'أأمن حل مؤقت لحد ما الفخذ الأمامي يقوى.' }
    ]
  },

  supplements: [
    { name: 'Creatine (Limitless Alpha)', dose: '4–5 جم يومياً', when: 'مع وجبة 9 م بعد التمرين (كل يوم)', status: 'keep', label: 'أساسي' },
    { name: 'Omega-3', dose: 'حباية يومياً', when: 'وسط وجبة فيها دهون (3 م)', status: 'keep', label: 'كمل عليه' },
    { name: 'C-Zinc', dose: 'حباية يومياً', when: 'بعد الأكل مباشرة (مش صايم)', status: 'keep', label: 'كمل عليه' },
    { name: 'المياه', dose: '4 لتر+ يومياً', when: 'طول اليوم (مهم لمنع الإمساك)', status: 'keep', label: 'ضروري' },
    { name: 'Chromax Cut', dose: '1–2 كيس بالكتير', when: 'قبل أكتر وجبة بتجوع فيها + كوبين مياه', status: 'optional', label: 'اختياري' }
  ],

  gear: [
    { name: 'Lifting Straps (أربطة سحب)', desc: 'تخلي ظهرك يشيل الشغل كله في السحب قبل ما الساعد يتعب.', status: 'yes' },
    { name: 'ميزان أكل رقمي', desc: 'لوزن الرز المطبوخ وزيت الزيتون بدقة.', status: 'yes' },
    { name: 'حزام الظهر (Belt)', desc: 'تجنبه لأنه بيرفع الضغط داخل البطن.', status: 'no' }
  ],

  coreSafety: {
    avoid: ['تمارين البطن المباشرة (Abs Workout)', 'Bent Over Row', 'Back Extension', 'Squat و Leg Press', 'Standing Calf بأوزان على الكتف'],
    rules: [
      'ممنوع كتم النفس: شهيق في النزول، وزفير سلس وأنت بتدفع أو بتسحب.',
      'اترك 1–2 تكرار احتياطي (RIR) قبل العصر اللي يضطرك تكتم نفسك.',
      'في جهاز الضامة (Adduction): ممنوع تفتح بسرعة أو بمدى مفاجئ.',
      'لو حسيت بأي شد، حرقان، أو ثقل في الأربية ← وقف التمرين فوراً.'
    ],
    emergency: 'توجه للطوارئ فوراً لو ظهر ألم مفاجئ شديد ومتزايد، غثيان أو قيء، حمى، أو تحول أي بروز لصلب ومؤلم.',
    doctorQuestions: [
      'هل يُنصح بالتدخل الجراحي حالياً أم يمكنني الاستمرار في المقاومة بقيود؟',
      'هل يُسمح لي لاحقاً بتمارين الأرجل المركبة أو السحب بمسند للصدر؟',
      'هل المشي السريع على إنكلاين 2–3 والعجلة الثابتة مناسبين لحالتي؟'
    ]
  }
};
