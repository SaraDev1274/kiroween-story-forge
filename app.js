/* ============================================================
   KIROWEEN STORY FORGE — app.js
   Classic script, IIFE, 'use strict', no ES modules.
   ============================================================ */
(function () {
  'use strict';

  /* ============================================================
     1. UI STRINGS
     ============================================================ */
  var UI = {
    en: {
      title:        'Kiroween Story Forge',
      tagline:      'Choose your ingredients and forge a haunted tale.',
      labelSetting: 'Setting',
      labelProtag:  'Protagonist',
      labelItem:    'Item',
      labelMood:    'Mood',
      btnRandom:    '🎲 Surprise me',
      btnForge:     '🔮 Forge story',
      btnCopy:      '📋 Copy',
      copyOk:       'Copied!',
      copyFail:     'Copy failed',
      emptyState:   '🕯️ Choose your ingredients above, then forge your story…',
      footer:       'Stories are assembled from hand-written fragments — no AI runs at story time.',
    },
    ja: {
      title:        '怪ろうぃん物語の窯',
      tagline:      '素材を選んで、呪われた物語を鍛え上げよう。',
      labelSetting: '舞台',
      labelProtag:  '主人公',
      labelItem:    'アイテム',
      labelMood:    '雰囲気',
      btnRandom:    '🎲 おまかせ',
      btnForge:     '🔮 物語を鍛える',
      btnCopy:      '📋 コピー',
      copyOk:       'コピー完了！',
      copyFail:     'コピー失敗',
      emptyState:   '🕯️ 上の素材を選んで、物語を鍛えよう…',
      footer:       'この物語は手書きの断片から組み上げられています — 実行時にAIは動いていません。',
    },
  };

  /* ============================================================
     2. INGREDIENTS
     ============================================================ */
  var INGREDIENTS = {
    setting: [
      {
        id: 'graveyard',
        label:  { en: 'Graveyard',         ja: '墓地' },
        phrase: { en: 'the fog-drowned graveyard',  ja: '霧に沈む墓地' },
        detail: {
          en: 'Cracked headstones jutted from the earth like rotten teeth, and the fog made everything beyond ten paces vanish.',
          ja: '割れた墓石が腐った歯のように土から突き出し、霧が十歩先のすべてを飲み込んでいた。',
        },
      },
      {
        id: 'haunted_manor',
        label:  { en: 'Haunted Manor',     ja: '呪われた屋敷' },
        phrase: { en: 'the crumbling haunted manor', ja: '崩れゆく呪われた屋敷' },
        detail: {
          en: 'The manor loomed at the ridge\'s edge, every window black save one that pulsed with a faint amber glow.',
          ja: '屋敷は尾根の縁に佇み、一枚の窓だけが琥珀色にかすかに脈打っていた。',
        },
      },
      {
        id: 'dark_forest',
        label:  { en: 'Dark Forest',       ja: '暗い森' },
        phrase: { en: 'the whispering dark forest',  ja: 'ささやき声の絶えない暗い森' },
        detail: {
          en: 'The trees pressed close, their bare branches interlocking overhead until no star could pass through.',
          ja: '木々が身を寄せ合い、枝が頭上で絡み合い、星の光さえも届かなかった。',
        },
      },
      {
        id: 'abandoned_mill',
        label:  { en: 'Abandoned Mill',    ja: '廃工場' },
        phrase: { en: 'the rust-eaten abandoned mill', ja: '錆に喰われた廃工場' },
        detail: {
          en: 'The waterwheel had not turned in forty years, yet something deep in the mill still groaned with slow, rhythmic effort.',
          ja: '水車は四十年間止まっていた。それでも工場の奥深くで、何かがゆっくりと規則正しくうめいていた。',
        },
      },
      {
        id: 'sunken_village',
        label:  { en: 'Sunken Village',    ja: '沈んだ村' },
        phrase: { en: 'the half-drowned sunken village', ja: '水没した村の残骸' },
        detail: {
          en: 'The drought had pulled the reservoir low enough to expose the old church steeple and the memory of cobblestoned streets below.',
          ja: '干ばつで貯水池の水位が下がり、古い教会の尖塔と石畳の記憶が水面から顔を出した。',
        },
      },
      {
        id: 'carnival',
        label:  { en: 'Deserted Carnival', ja: '廃れた遊園地' },
        phrase: { en: 'the long-deserted carnival grounds', ja: '廃れた遊園地の跡地' },
        detail: {
          en: 'Rust-flecked rides stood frozen mid-motion, and somewhere a calliope piped a tune that no living hand was playing.',
          ja: '錆びた乗り物が動きの途中で止まり、どこからか誰も弾いていないカリオペの音楽が流れていた。',
        },
      },
      {
        id: 'lighthouse',
        label:  { en: 'Ruined Lighthouse',  ja: '廃灯台' },
        phrase: { en: 'the storm-battered ruined lighthouse', ja: '嵐に打たれた廃灯台' },
        detail: {
          en: 'The lighthouse had been dark for a decade, yet tonight its beam swept the sea as if the keeper still stood watch.',
          ja: '灯台の灯は十年間消えていた。それでも今夜、まるで番人が見張りに立つように、光が海を照らしていた。',
        },
      },
    ],

    protagonist: [
      {
        id: 'witch',
        label:  { en: 'Witch',              ja: '魔女' },
        phrase: { en: 'the wandering witch', ja: '彷徨う魔女' },
      },
      {
        id: 'ghost',
        label:  { en: 'Ghost',              ja: '幽霊' },
        phrase: { en: 'the restless ghost',  ja: '安らぎを知らない幽霊' },
      },
      {
        id: 'skeleton',
        label:  { en: 'Skeleton',           ja: '骸骨' },
        phrase: { en: 'the dancing skeleton', ja: '踊る骸骨' },
      },
      {
        id: 'black_cat',
        label:  { en: 'Black Cat',          ja: '黒猫' },
        phrase: { en: 'the sly black cat',   ja: '狡猾な黒猫' },
      },
      {
        id: 'vampire',
        label:  { en: 'Vampire',            ja: '吸血鬼' },
        phrase: { en: 'the ancient vampire', ja: '古代の吸血鬼' },
      },
      {
        id: 'scarecrow',
        label:  { en: 'Scarecrow',          ja: 'かかし' },
        phrase: { en: 'the awakened scarecrow', ja: '目覚めたかかし' },
      },
      {
        id: 'werewolf',
        label:  { en: 'Werewolf',           ja: '狼男' },
        phrase: { en: 'the tormented werewolf', ja: '苦悩する狼男' },
      },
    ],

    item: [
      {
        id: 'lantern',
        label:  { en: 'Lantern',            ja: 'ランタン' },
        phrase: { en: 'a flickering lantern', ja: 'ちらつくランタン' },
      },
      {
        id: 'spellbook',
        label:  { en: 'Spell Book',         ja: '魔法書' },
        phrase: { en: 'a crumbling spell book', ja: 'ぼろぼろの魔法書' },
      },
      {
        id: 'crystal_ball',
        label:  { en: 'Crystal Ball',       ja: '水晶球' },
        phrase: { en: 'a clouded crystal ball', ja: '曇った水晶球' },
      },
      {
        id: 'silver_key',
        label:  { en: 'Silver Key',         ja: '銀の鍵' },
        phrase: { en: 'an icy silver key',   ja: '冷たい銀の鍵' },
      },
      {
        id: 'black_rose',
        label:  { en: 'Black Rose',         ja: '黒い薔薇' },
        phrase: { en: 'a perfect black rose', ja: '完璧な黒い薔薇' },
      },
      {
        id: 'hourglass',
        label:  { en: 'Hourglass',          ja: '砂時計' },
        phrase: { en: 'a cracked hourglass', ja: '割れた砂時計' },
      },
      {
        id: 'mirror',
        label:  { en: 'Cursed Mirror',      ja: '呪いの鏡' },
        phrase: { en: 'a cursed mirror',     ja: '呪いの鏡' },
      },
    ],

    mood: [
      { id: 'eerie',      label: { en: 'Eerie',      ja: '不気味' } },
      { id: 'whimsical',  label: { en: 'Whimsical',  ja: 'ひょうきん' } },
      { id: 'melancholy', label: { en: 'Melancholy',  ja: '物悲しい' } },
      { id: 'mischief',   label: { en: 'Mischief',    ja: 'いたずら' } },
    ],
  };

  /* ============================================================
     3. STORY TEMPLATES
     ============================================================ */
  var STORY = {
    en: {
      title: [
        'The {item} of {setting}',
        '{Protagonist} and the {item}',
        'The Night of {setting}',
        'What {Protagonist} Found',
      ],
      opening: [
        'No one visited {setting} after dark — no one who spoke of it afterwards, at least. Yet there {protagonist} stood at the iron gate as the last light drained from the sky. {detail}',
        'The rumours about {setting} had circulated for years without a single soul brave enough to test them. On this particular October night, {protagonist} decided that rumours were only the living\'s way of warning one another. {detail}',
      ],
      encounter: [
        'It was deep inside {setting} that {protagonist} first sensed the other presence — a coldness that moved, a shadow that breathed. Whatever it was, it knew the terrain far better than any visitor.',
        'Halfway through {setting}, {protagonist} stopped walking. The silence had changed quality, the way silence does when something else has stopped moving to listen.',
      ],
      discovery: [
        'That was when {protagonist} noticed {item} half-buried in the earth, its surface catching what little light remained. Picking it up felt like a decision that could not be undone.',
        'Beneath a hollow root, {item} waited as if left there deliberately — an offering, or perhaps a trap. {Protagonist} reached for it before reason could intervene.',
      ],
      twist: {
        eerie: [
          'The moment {protagonist} touched {item}, the world tipped sideways. Familiar paths rearranged themselves, and somewhere in the distance a voice called a name that only {protagonist} knew.',
          'A coldness spread from {item} up through the arms of {protagonist}, and with it came the certain knowledge that something had been watching the entire time, waiting for exactly this moment.',
        ],
        whimsical: [
          '{Item} began to hum a tune that {protagonist} half-remembered from a dream, and then it started to float gently upward, clearly expecting to be followed.',
          'To the considerable surprise of {protagonist}, {item} spoke in a small, polite voice and asked whether they had come for the tour — there was apparently a ten o\'clock showing.',
        ],
        melancholy: [
          'As {protagonist} held {item}, the sadness in it became impossible to ignore — a grief that had been waiting decades for someone to finally understand it.',
          '{Item} showed {protagonist} not what was, but what had been: laughter in the same dark place, children who had long since grown old and forgotten.',
        ],
        mischief: [
          '{Item} was, it turned out, an extremely sophisticated practical joke, and whoever had left it there had extremely good timing, because {protagonist} screamed loud enough to wake the whole neighbourhood.',
          'The moment {protagonist} picked up {item}, a chain of events was set in motion that would result in three overturned buckets, one very startled owl, and a legend that has been embellished slightly with every retelling.',
        ],
      },
      ending: {
        eerie: [
          '{Protagonist} left {setting} before dawn, carrying {item} and something else that had no name — a feeling that the boundary between then and now had developed a crack through which things occasionally passed.',
          'By morning, {protagonist} had returned to ordinary streets and ordinary light. But the shadow of {setting} stretched further than any sun could reach, and {item} sat on the shelf and never quite stayed still.',
        ],
        whimsical: [
          '{Protagonist} and {item} parted ways at the edge of {setting} with an agreement to meet again next October. {Protagonist} was not entirely sure the agreement would hold, but felt strangely optimistic.',
          'The whole affair turned out to be far less frightening and considerably more absurd than {protagonist} had anticipated, which, all things considered, was the best possible outcome.',
        ],
        melancholy: [
          '{Protagonist} set {item} back where it had been found, understanding at last that some things need a witness more than a rescuer. The long walk home was quiet and full of thought.',
          'Nothing in {setting} could be fixed or carried away. {Protagonist} left it as it was, returned to the living world, and spent the following weeks remembering a sadness that did not belong to them but had asked, very gently, to be felt.',
        ],
        mischief: [
          'By the time {protagonist} worked out what had actually happened in {setting}, the culprit was three counties away and had already started setting up the next one. {Item} still sits on the mantelpiece as evidence.',
          '{Protagonist} told the story at every opportunity after that, embellishing freely, and {item} became something of a prop — though it refused, on occasion, to behave like a prop at all.',
        ],
      },
    },

    ja: {
      title: [
        '{setting}の{item}',
        '{protagonist}と{item}の夜',
        '{setting}で起きたこと',
        '{protagonist}が見つけたもの',
      ],
      opening: [
        '日が落ちてから{setting}に近づく者はいなかった——少なくとも、その後で語れる者は。それでも{protagonist}は、空から最後の光が消えゆく頃、鉄の門の前に立っていた。{detail}',
        '{setting}にまつわる噂は何年も前から流れていたが、それを確かめる勇気を持つ者は一人もいなかった。この十月の夜、{protagonist}は噂というものが生者の互いへの警告にすぎないと決めた。{detail}',
      ],
      encounter: [
        '{setting}の奥深くに差し掛かったとき、{protagonist}は初めてそれを感じた——動く冷たさ、息をする影。その何かは、どんな訪問者よりもこの場所を知り尽くしていた。',
        '{setting}の中ほどで、{protagonist}は足を止めた。沈黙の質が変わっていた——何かが耳を澄ますために動くのを止めたときに生まれる、あの種の沈黙に。',
      ],
      discovery: [
        'そのとき{protagonist}は、{item}が土に半分埋まっているのに気づいた。残り少ない光を表面に受けていた。手に取ることは、取り消せない決断だと感じた。',
        '根の空洞の下に、{item}は待っていた——まるでわざわざ置かれたように。贈り物か、罠か。{protagonist}は理性が止める前に手を伸ばした。',
      ],
      twist: {
        eerie: [
          '{protagonist}が{item}に触れた瞬間、世界が傾いた。見慣れた道が並び替えられ、遠くから、{protagonist}だけが知っているある名前を呼ぶ声が聞こえた。',
          '{item}から腕を伝い、{protagonist}の全身に冷たさが広がった。それとともに確信が生まれた——何かがずっと見ていた。まさにこの瞬間を待ちながら。',
        ],
        whimsical: [
          '{item}は{protagonist}が夢でうっすら覚えているような曲を口ずさみ始め、やがてふわりと浮き上がった。明らかに、ついてきてほしそうだった。',
          '{protagonist}が大いに驚いたことに、{item}は小さく丁寧な声で話しかけてきた。見学ツアーのために来たのか、と。夜十時のガイドがあるらしかった。',
        ],
        melancholy: [
          '{protagonist}が{item}を手にすると、その悲しみが無視できないほど伝わってきた——何十年もの間、わかってくれる誰かをただ待ち続けていた悲嘆が。',
          '{item}が{protagonist}に見せたのは、今の姿ではなく、かつての姿だった。同じ暗い場所での笑い声。とうの昔に老いて、忘れてしまった子供たち。',
        ],
        mischief: [
          '{item}は、実のところ非常に手の込んだいたずらだった。しかも仕掛けた者のタイミングは完璧で、{protagonist}は近所全体を起こしてしまうほど大声で叫んだ。',
          '{protagonist}が{item}を拾い上げた瞬間、一連の出来事が始まった。バケツが三つひっくり返り、フクロウが一羽ひどく驚き、語り継がれるたびに少しずつ盛られていく伝説が生まれた。',
        ],
      },
      ending: {
        eerie: [
          '{protagonist}は夜明け前に{setting}を後にした。{item}と、名前のない何かを持って——今と過去の境に、ものが時折通り抜ける亀裂が生まれた感覚を。',
          '朝になると{protagonist}は日常の通りと日常の光の中に戻っていた。しかし{setting}の影はどんな太陽も届かないところまで伸び、{item}は棚の上でじっとしているようでいて、決して静止していなかった。',
        ],
        whimsical: [
          '{protagonist}と{item}は{setting}の外れで別れを告げ、来年の十月にまた会う約束をした。{protagonist}はその約束が守られるか少々疑問だったが、なぜか妙に楽観的な気持ちだった。',
          'この一件は{protagonist}が思っていたよりずっと恐ろしくなく、はるかに滑稽だった。それはすべてを考えれば、最良の結末と言えた。',
        ],
        melancholy: [
          '{protagonist}は{item}を見つけた場所に戻した。ある種のものには、救い出す者よりも、ただ証人が必要なのだと悟って。家への長い帰り道は、静かで、思いに満ちていた。',
          '{setting}に残るものを直すことも、持ち去ることもできなかった。{protagonist}はそのままにして生者の世界に戻り、その後何週間も、自分のものではないのに優しく感じてほしいと頼んできた悲しみを思い返した。',
        ],
        mischief: [
          '{setting}で本当に何が起きたのか{protagonist}が理解した頃には、仕掛けた者は三つ先の郡にいて、すでに次のいたずらの準備を始めていた。{item}は今もマントルピースの上に証拠として鎮座している。',
          '{protagonist}はその後、あらゆる機会にこの話をした。自由に脚色しながら、{item}を小道具として使って——もっとも{item}は時折、小道具らしく振る舞うことを断固として拒否したが。',
        ],
      },
    },
  };

  /* ============================================================
     4. PURE HELPERS
     ============================================================ */

  /**
   * Pick a random integer in [0, max).
   * @param {number} max
   * @param {function} rng - random source, default Math.random
   */
  function pick(max, rng) {
    rng = rng || Math.random;
    return Math.floor(rng() * max);
  }

  /**
   * Replace {token} and {Token} (capitalized first letter) in template.
   * Throws in development when an unknown token is found.
   * @param {string} template
   * @param {Object} vars - map of token name (lowercase) → replacement string
   */
  function fill(template, vars) {
    return template.replace(/\{([A-Za-z_]+)\}/g, function (match, key) {
      var lower = key.charAt(0).toLowerCase() + key.slice(1);
      if (!(lower in vars)) {
        throw new Error('Unknown template token: ' + match);
      }
      var value = vars[lower];
      // Capitalized token form {Token} → capitalise first letter of value
      if (key.charAt(0) === key.charAt(0).toUpperCase() && key.charAt(0) !== key.charAt(0).toLowerCase()) {
        return value.charAt(0).toUpperCase() + value.slice(1);
      }
      return value;
    });
  }

  /**
   * Build a seed object with random variant indexes for each story beat.
   * @param {function} [rng] - random source
   */
  function makeSeed(rng) {
    rng = rng || Math.random;
    return {
      title:     pick(100, rng),
      opening:   pick(100, rng),
      encounter: pick(100, rng),
      discovery: pick(100, rng),
      twist:     pick(100, rng),
      ending:    pick(100, rng),
    };
  }

  /**
   * Resolve an ingredient by id from a category, falling back to index 0.
   * @param {string} category - 'setting' | 'protagonist' | 'item' | 'mood'
   * @param {string} id
   */
  function resolveIngredient(category, id) {
    var list = INGREDIENTS[category];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  /**
   * Forge a complete story.
   * @param {{ setting: string, protagonist: string, item: string, mood: string }} selection
   * @param {{ title, opening, encounter, discovery, twist, ending }} seed
   * @param {'en'|'ja'} lang
   * @returns {{ title: string, paragraphs: string[] }}
   */
  function forgeStory(selection, seed, lang) {
    var S = resolveIngredient('setting',     selection.setting);
    var P = resolveIngredient('protagonist', selection.protagonist);
    var I = resolveIngredient('item',        selection.item);
    var M = resolveIngredient('mood',        selection.mood);
    var L = STORY[lang];

    var vars = {
      setting:     S.phrase[lang],
      protagonist: P.phrase[lang],
      item:        I.phrase[lang],
      detail:      S.detail[lang],
    };

    var titleTpl     = L.title[seed.title % L.title.length];
    // For title templates, use label (title-cased short form)
    var titleVars = {
      setting:     S.label[lang],
      protagonist: P.label[lang],
      item:        I.label[lang],
    };
    var storyTitle   = fill(titleTpl, titleVars);

    var openingTpl   = L.opening[seed.opening     % L.opening.length];
    var encounterTpl = L.encounter[seed.encounter  % L.encounter.length];
    var discoveryTpl = L.discovery[seed.discovery  % L.discovery.length];

    var moodTwists   = L.twist[M.id];
    var moodEndings  = L.ending[M.id];
    var twistTpl     = moodTwists[seed.twist   % moodTwists.length];
    var endingTpl    = moodEndings[seed.ending % moodEndings.length];

    var paragraphs = [
      fill(openingTpl,   vars),
      fill(encounterTpl, vars),
      fill(discoveryTpl, vars),
      fill(twistTpl,     vars),
      fill(endingTpl,    vars),
    ];

    return { title: storyTitle, paragraphs: paragraphs };
  }

  /**
   * Convert a story object to plain text for clipboard.
   * @param {{ title: string, paragraphs: string[] }} story
   */
  function storyToPlainText(story) {
    return story.title + '\n\n' + story.paragraphs.join('\n\n');
  }

  /* Expose pure API for smoke testing */
  window.StoryForge = {
    INGREDIENTS:     INGREDIENTS,
    makeSeed:        makeSeed,
    forgeStory:      forgeStory,
    storyToPlainText: storyToPlainText,
  };

  /* ============================================================
     5. DOM LAYER
     ============================================================ */

  /* ── State ────────────────────────────────────────────────── */
  var state = {
    lang:      'en',
    selection: null,  // { setting, protagonist, item, mood }
    seed:      null,
    story:     null,
  };

  /* ── Element references ───────────────────────────────────── */
  var el = {
    langEn:          document.getElementById('lang-en'),
    langJa:          document.getElementById('lang-ja'),
    title:           document.getElementById('title'),
    tagline:         document.getElementById('tagline'),
    selectSetting:   document.getElementById('select-setting'),
    selectProtag:    document.getElementById('select-protagonist'),
    selectItem:      document.getElementById('select-item'),
    selectMood:      document.getElementById('select-mood'),
    labelSetting:    document.getElementById('label-setting'),
    labelProtag:     document.getElementById('label-protagonist'),
    labelItem:       document.getElementById('label-item'),
    labelMood:       document.getElementById('label-mood'),
    btnRandom:       document.getElementById('btn-random'),
    btnForge:        document.getElementById('btn-forge'),
    story:           document.getElementById('story'),
    storyEmpty:      document.getElementById('story-empty'),
    storyTitle:      document.getElementById('story-title'),
    storyBody:       document.getElementById('story-body'),
    storyActions:    document.getElementById('story-actions'),
    btnCopy:         document.getElementById('btn-copy'),
    copyStatus:      document.getElementById('copy-status'),
    footerNote:      document.getElementById('footer-note'),
  };

  /* ── Build <option> lists ─────────────────────────────────── */
  function buildOptions(selectEl, category, lang) {
    // Remember current selection id
    var currentId = selectEl.value;
    // Clear
    while (selectEl.firstChild) selectEl.removeChild(selectEl.firstChild);
    // Rebuild
    var list = INGREDIENTS[category];
    for (var i = 0; i < list.length; i++) {
      var opt = document.createElement('option');
      opt.value = list[i].id;
      opt.textContent = list[i].label[lang];
      selectEl.appendChild(opt);
    }
    // Restore or leave at first item
    if (currentId) selectEl.value = currentId;
  }

  /* ── Apply language ───────────────────────────────────────── */
  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;

    // Toggle button pressed state
    el.langEn.setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');
    el.langJa.setAttribute('aria-pressed', lang === 'ja' ? 'true' : 'false');

    var u = UI[lang];
    el.title.textContent       = u.title;
    el.tagline.textContent     = u.tagline;
    el.labelSetting.textContent = u.labelSetting;
    el.labelProtag.textContent  = u.labelProtag;
    el.labelItem.textContent    = u.labelItem;
    el.labelMood.textContent    = u.labelMood;
    el.btnRandom.textContent   = u.btnRandom;
    el.btnForge.textContent    = u.btnForge;
    el.btnCopy.textContent     = u.btnCopy;
    el.footerNote.textContent  = u.footer;

    // Rebuild option labels (preserving selections)
    buildOptions(el.selectSetting,  'setting',     lang);
    buildOptions(el.selectProtag,   'protagonist', lang);
    buildOptions(el.selectItem,     'item',        lang);
    buildOptions(el.selectMood,     'mood',        lang);

    // Update empty state text
    if (!state.story) {
      el.storyEmpty.textContent = u.emptyState;
    }

    // Re-render story if one exists
    if (state.seed && state.selection) {
      state.story = forgeStory(state.selection, state.seed, lang);
      renderStory(state.story);
    }
  }

  /* ── Render story ─────────────────────────────────────────── */
  function renderStory(story) {
    // Show/hide elements
    el.storyEmpty.hidden = true;
    el.storyTitle.hidden = false;
    el.storyBody.hidden  = false;
    el.storyActions.hidden = false;

    // Title
    el.storyTitle.textContent = story.title;

    // Paragraphs — clear and rebuild
    while (el.storyBody.firstChild) el.storyBody.removeChild(el.storyBody.firstChild);
    for (var i = 0; i < story.paragraphs.length; i++) {
      var p = document.createElement('p');
      p.textContent = story.paragraphs[i];
      p.style.setProperty('--i', String(i));
      // Force animation replay by removing and re-appending
      el.storyBody.appendChild(p);
    }

    // Force animation restart on title
    el.storyTitle.style.animation = 'none';
    // eslint-disable-next-line no-unused-expressions
    el.storyTitle.offsetHeight; // reflow
    el.storyTitle.style.animation = '';

    // Enable copy
    el.btnCopy.disabled = false;
  }

  /* ── Read current ingredient selections ──────────────────── */
  function readSelection() {
    return {
      setting:     el.selectSetting.value,
      protagonist: el.selectProtag.value,
      item:        el.selectItem.value,
      mood:        el.selectMood.value,
    };
  }

  /* ── Forge action ────────────────────────────────────────── */
  function doForge() {
    state.selection = readSelection();
    state.seed      = makeSeed();
    state.story     = forgeStory(state.selection, state.seed, state.lang);
    renderStory(state.story);
  }

  /* ── Surprise me ─────────────────────────────────────────── */
  function doRandom() {
    el.selectSetting.selectedIndex  = pick(el.selectSetting.options.length);
    el.selectProtag.selectedIndex   = pick(el.selectProtag.options.length);
    el.selectItem.selectedIndex     = pick(el.selectItem.options.length);
    el.selectMood.selectedIndex     = pick(el.selectMood.options.length);
    doForge();
  }

  /* ── Copy ────────────────────────────────────────────────── */
  function doCopy() {
    if (!state.story) return;
    var text = storyToPlainText(state.story);
    var u = UI[state.lang];

    function onSuccess() {
      el.btnCopy.textContent = u.copyOk;
      el.copyStatus.textContent = u.copyOk;
      setTimeout(function () {
        el.btnCopy.textContent = u.btnCopy;
        el.copyStatus.textContent = '';
      }, 2000);
    }

    function onFail() {
      el.btnCopy.textContent = u.copyFail;
      el.copyStatus.textContent = u.copyFail;
      setTimeout(function () {
        el.btnCopy.textContent = u.btnCopy;
        el.copyStatus.textContent = '';
      }, 2000);
    }

    function fallbackCopy() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.left = '-9999px';
        ta.setAttribute('aria-hidden', 'true');
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) { onSuccess(); } else { onFail(); }
      } catch (e) {
        onFail();
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess, function () {
        fallbackCopy();
      });
    } else {
      fallbackCopy();
    }
  }

  /* ── Init ────────────────────────────────────────────────── */
  function init() {
    // Build initial option lists
    buildOptions(el.selectSetting,  'setting',     'en');
    buildOptions(el.selectProtag,   'protagonist', 'en');
    buildOptions(el.selectItem,     'item',        'en');
    buildOptions(el.selectMood,     'mood',        'en');

    // Random preselection
    el.selectSetting.selectedIndex = pick(el.selectSetting.options.length);
    el.selectProtag.selectedIndex  = pick(el.selectProtag.options.length);
    el.selectItem.selectedIndex    = pick(el.selectItem.options.length);
    el.selectMood.selectedIndex    = pick(el.selectMood.options.length);

    // Apply language (also sets UI text)
    applyLanguage('en');

    // Event listeners
    el.langEn.addEventListener('click', function () { applyLanguage('en'); });
    el.langJa.addEventListener('click', function () { applyLanguage('ja'); });
    el.btnForge.addEventListener('click', doForge);
    el.btnRandom.addEventListener('click', doRandom);
    el.btnCopy.addEventListener('click', doCopy);

    // Disable copy until story exists
    el.btnCopy.disabled = true;
  }

  /* ── Boot ──────────────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

}());
