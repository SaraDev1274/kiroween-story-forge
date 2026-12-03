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
      footer:       'Stories are assembled in your browser from pre-written fragments — no AI runs at story time.',
    },
    ja: {
      title:        'キロウィン・ストーリーフォージ',
      tagline:      '素材を選んで、呪われた物語を紡ぎ出そう。',
      labelSetting: '舞台',
      labelProtag:  '主人公',
      labelItem:    'アイテム',
      labelMood:    '雰囲気',
      btnRandom:    '🎲 おまかせ',
      btnForge:     '🔮 物語を紡ぐ',
      btnCopy:      '📋 コピー',
      copyOk:       'コピー完了！',
      copyFail:     'コピー失敗',
      emptyState:   '🕯️ 上の素材を選んで、物語を紡ごう…',
      footer:       '物語は、あらかじめ用意された断片からブラウザの中で組み上げられます ― 生成時にAIは動いていません。',
    },
  };

  /* ============================================================
     2. INGREDIENTS
     Fields:
       label     — short text for <option>
       phrase    — first-mention, with article (en) or particle framing (ja)
       short     — later mentions, definite (en "the X", ja「Xは/を/に」ready stem)
       title     — title-case form for use in story titles
       detail    — (setting only) one sensory sentence used in opening beat
       threshold — (setting only) where protagonist stands at the opening
       nook      — (setting only) where the item is discovered
     ============================================================ */
  var INGREDIENTS = {
    setting: [
      {
        id: 'graveyard',
        label:     { en: 'Graveyard',           ja: '墓地' },
        phrase:    { en: 'the fog-drowned graveyard',       ja: '霧に沈む墓地' },
        short:     { en: 'the graveyard',                   ja: '墓地' },
        title:     { en: 'the Fog-Drowned Graveyard',       ja: '霧に沈む墓地' },
        detail:    {
          en: 'Cracked headstones jutted from the earth like rotten teeth, and the fog swallowed everything beyond ten paces.',
          ja: '割れた墓石が腐った歯のように土から突き出し、霧が十歩先のすべてを飲み込んでいた。',
        },
        threshold: {
          en: 'at the rusted iron gate',
          ja: '錆びた鉄柵のそばに',
        },
        nook:      {
          en: 'in the shadow of the oldest headstone, half-sunken in soft earth',
          ja: 'もっとも古い墓石の影',
        },
      },
      {
        id: 'haunted_manor',
        label:     { en: 'Haunted Manor',        ja: '呪われた屋敷' },
        phrase:    { en: 'the crumbling haunted manor',     ja: '崩れゆく呪われた屋敷' },
        short:     { en: 'the manor',                       ja: '屋敷' },
        title:     { en: 'the Haunted Manor',               ja: '呪われた屋敷' },
        detail:    {
          en: 'The manor loomed at the ridge\'s edge, every window black save one that pulsed with a faint amber glow.',
          ja: '屋敷は尾根の縁にそびえ立ち、一枚の窓だけが琥珀色にかすかに脈打っていた。',
        },
        threshold: {
          en: 'before the warped front door',
          ja: 'ゆがんだ正面扉の前に',
        },
        nook:      {
          en: 'on the mantelpiece of the cold front parlour, beneath a portrait whose eyes had been painted over',
          ja: '目を塗りつぶされた肖像画の下、冷え切った応接間の暖炉棚の上',
        },
      },
      {
        id: 'dark_forest',
        label:     { en: 'Dark Forest',          ja: '暗い森' },
        phrase:    { en: 'the whispering dark forest',      ja: 'ささやき声の絶えない暗い森' },
        short:     { en: 'the forest',                      ja: '森' },
        title:     { en: 'the Whispering Forest',           ja: '暗い森' },
        detail:    {
          en: 'The trees pressed close, bare branches interlocking overhead until no star could pass through.',
          ja: '木々が身を寄せ合い、枝が頭上で絡み合い、星の光さえも届かなかった。',
        },
        threshold: {
          en: 'where the last path dissolved into roots and darkness',
          ja: '最後の小道が根と闇に溶け込んだ場所に',
        },
        nook:      {
          en: 'in a split in an ancient oak, at chest height',
          ja: '胸の高さほどにある、古い樫の幹の裂け目',
        },
      },
      {
        id: 'abandoned_mill',
        label:     { en: 'Abandoned Mill',       ja: '廃れた水車小屋' },
        phrase:    { en: 'the rust-eaten abandoned mill',   ja: '錆に喰われた水車小屋' },
        short:     { en: 'the mill',                        ja: '水車小屋' },
        title:     { en: 'the Abandoned Mill',              ja: '廃れた水車小屋' },
        detail:    {
          en: 'The waterwheel had not turned in forty years, yet something deep inside the mill still groaned with slow, rhythmic effort.',
          ja: '水車は四十年間止まっていた。それでも小屋の奥深くで、何かがゆっくりと規則正しくうめき声をあげていた。',
        },
        threshold: {
          en: 'at the foot of the sagging timber doorframe',
          ja: 'たわんだ木の扉枠の下に',
        },
        nook:      {
          en: 'on the sill of the broken upper window, coated in pale dust',
          ja: '白い埃の積もった、壊れた上窓の桟',
        },
      },
      {
        id: 'sunken_village',
        label:     { en: 'Sunken Village',       ja: '沈んだ村' },
        phrase:    { en: 'the half-drowned sunken village', ja: '水没した村の残骸' },
        short:     { en: 'the village',                     ja: '村' },
        title:     { en: 'the Sunken Village',              ja: '沈んだ村' },
        detail:    {
          en: 'The drought had pulled the reservoir low enough to expose the old church steeple and the memory of cobblestoned streets below.',
          ja: '干ばつで貯水池の水位が下がり、古い教会の尖塔と石畳の記憶が水面から顔を出した。',
        },
        threshold: {
          en: 'at the waterline, where wet mud gave way to dry cobblestone',
          ja: '湿った泥が乾いた石畳に変わる水際に',
        },
        nook:      {
          en: 'inside the bell tower, resting in a dry corner above the watermark',
          ja: '鐘楼の内側、水の跡よりも高い乾いた片隅',
        },
      },
      {
        id: 'carnival',
        label:     { en: 'Deserted Carnival',    ja: '廃れた遊園地' },
        phrase:    { en: 'the long-deserted carnival grounds',  ja: '廃れた遊園地の跡地' },
        short:     { en: 'the carnival',                    ja: '遊園地' },
        title:     { en: 'the Deserted Carnival',           ja: '廃れた遊園地' },
        detail:    {
          en: 'Rust-flecked rides stood frozen mid-motion, and somewhere a calliope piped a tune that no living hand was playing.',
          ja: '錆びた乗り物が動きの途中で止まり、どこからか誰も弾いていないカリオペの音楽が流れていた。',
        },
        threshold: {
          en: 'beneath the arch of the ticket booth, its painted grin faded to a smear',
          ja: '笑顔の絵が滲んで消えかけた、切符売り場のアーチの下に',
        },
        nook:      {
          en: 'inside the prize booth, hidden under a stack of moth-eaten stuffed animals',
          ja: '景品小屋の奥、虫食いのぬいぐるみの山の下',
        },
      },
      {
        id: 'lighthouse',
        label:     { en: 'Ruined Lighthouse',    ja: '廃灯台' },
        phrase:    { en: 'the storm-battered ruined lighthouse', ja: '嵐に打たれた廃灯台' },
        short:     { en: 'the lighthouse',                  ja: '灯台' },
        title:     { en: 'the Ruined Lighthouse',           ja: '廃灯台' },
        detail:    {
          en: 'The lighthouse had been dark for a decade, yet tonight its beam swept the sea as though the keeper still stood watch.',
          ja: '灯台の灯は十年間消えていた。それでも今夜、まるで番人が見張りに立つように、光が海を照らしていた。',
        },
        threshold: {
          en: 'at the foot of the spiral stair, where salt air pooled in the dark',
          ja: '螺旋階段の下、塩気を帯びた空気が暗がりに溜まる場所に',
        },
        nook:      {
          en: 'on the highest step, directly beneath the dead lamp housing',
          ja: '消えた灯火の真下、いちばん上の段',
        },
      },
    ],

    protagonist: [
      {
        id: 'witch',
        label:  { en: 'Witch',              ja: '魔女' },
        phrase: { en: 'the wandering witch',    ja: '彷徨う魔女' },
        short:  { en: 'the witch',              ja: '魔女' },
        title:  { en: 'the Wandering Witch',    ja: '魔女' },
      },
      {
        id: 'ghost',
        label:  { en: 'Ghost',              ja: '幽霊' },
        phrase: { en: 'the restless ghost',     ja: '安らぎを知らない幽霊' },
        short:  { en: 'the ghost',              ja: '幽霊' },
        title:  { en: 'the Restless Ghost',     ja: '幽霊' },
      },
      {
        id: 'skeleton',
        label:  { en: 'Skeleton',           ja: '骸骨' },
        phrase: { en: 'the dancing skeleton',   ja: '踊る骸骨' },
        short:  { en: 'the skeleton',           ja: '骸骨' },
        title:  { en: 'the Dancing Skeleton',   ja: '骸骨' },
      },
      {
        id: 'black_cat',
        label:  { en: 'Black Cat',          ja: '黒猫' },
        phrase: { en: 'the sly black cat',      ja: '狡猾な黒猫' },
        short:  { en: 'the cat',                ja: '黒猫' },
        title:  { en: 'the Black Cat',          ja: '黒猫' },
      },
      {
        id: 'vampire',
        label:  { en: 'Vampire',            ja: '吸血鬼' },
        phrase: { en: 'the ancient vampire',    ja: '年経た吸血鬼' },
        short:  { en: 'the vampire',            ja: '吸血鬼' },
        title:  { en: 'the Ancient Vampire',    ja: '吸血鬼' },
      },
      {
        id: 'scarecrow',
        label:  { en: 'Scarecrow',          ja: 'かかし' },
        phrase: { en: 'the awakened scarecrow', ja: '目覚めたかかし' },
        short:  { en: 'the scarecrow',          ja: 'かかし' },
        title:  { en: 'the Awakened Scarecrow', ja: 'かかし' },
      },
      {
        id: 'werewolf',
        label:  { en: 'Werewolf',           ja: '狼男' },
        phrase: { en: 'the tormented werewolf', ja: '苦悩する狼男' },
        short:  { en: 'the werewolf',           ja: '狼男' },
        title:  { en: 'the Tormented Werewolf', ja: '狼男' },
      },
    ],

    item: [
      {
        id: 'lantern',
        label:  { en: 'Lantern',            ja: 'ランタン' },
        phrase: { en: 'a flickering lantern',   ja: 'ちらつくランタン' },
        short:  { en: 'the lantern',            ja: 'ランタン' },
        title:  { en: 'the Flickering Lantern', ja: 'ランタン' },
      },
      {
        id: 'spellbook',
        label:  { en: 'Spell Book',         ja: '魔法書' },
        phrase: { en: 'a crumbling spell book',  ja: 'ぼろぼろの魔法書' },
        short:  { en: 'the spell book',          ja: '魔法書' },
        title:  { en: 'the Crumbling Spell Book', ja: '魔法書' },
      },
      {
        id: 'crystal_ball',
        label:  { en: 'Crystal Ball',       ja: '水晶球' },
        phrase: { en: 'a clouded crystal ball',  ja: '曇った水晶球' },
        short:  { en: 'the crystal ball',        ja: '水晶球' },
        title:  { en: 'the Clouded Crystal Ball', ja: '水晶球' },
      },
      {
        id: 'silver_key',
        label:  { en: 'Silver Key',         ja: '銀の鍵' },
        phrase: { en: 'an icy silver key',       ja: '冷たい銀の鍵' },
        short:  { en: 'the silver key',          ja: '銀の鍵' },
        title:  { en: 'the Silver Key',          ja: '銀の鍵' },
      },
      {
        id: 'black_rose',
        label:  { en: 'Black Rose',         ja: '黒い薔薇' },
        phrase: { en: 'a perfect black rose',    ja: '完璧な黒い薔薇' },
        short:  { en: 'the black rose',          ja: '黒い薔薇' },
        title:  { en: 'the Black Rose',          ja: '黒い薔薇' },
      },
      {
        id: 'hourglass',
        label:  { en: 'Hourglass',          ja: '砂時計' },
        phrase: { en: 'a cracked hourglass',     ja: '割れた砂時計' },
        short:  { en: 'the hourglass',           ja: '砂時計' },
        title:  { en: 'the Cracked Hourglass',   ja: '砂時計' },
      },
      {
        id: 'mirror',
        label:  { en: 'Cursed Mirror',      ja: '呪いの鏡' },
        phrase: { en: 'a cursed mirror',         ja: '呪いの鏡' },
        short:  { en: 'the mirror',              ja: '鏡' },
        title:  { en: 'the Cursed Mirror',       ja: '呪いの鏡' },
      },
    ],

    mood: [
      { id: 'eerie',      label: { en: 'Eerie',      ja: '不気味' } },
      { id: 'whimsical',  label: { en: 'Whimsical',  ja: 'ふしぎ' } },
      { id: 'melancholy', label: { en: 'Melancholy',  ja: '物悲しい' } },
      { id: 'mischief',   label: { en: 'Mischief',    ja: 'いたずら' } },
    ],
  };

  /* ============================================================
     3. STORY TEMPLATES
     Token reference:
       {setting}    — first mention of setting, with article/phrase (opening beat only)
       {place}      — later mentions of setting (short form)
       {protagonist}— first mention of protagonist (opening or encounter beat)
       {hero}       — later mentions of protagonist (short form)
       {Hero}       — later mentions, capitalised (English only)
       {item}       — first mention of item (discovery beat only)
       {thing}      — later mentions of item (short form)
       {Thing}      — later mentions of item, capitalised (English only)
       {detail}     — sensory sentence about the setting
       {threshold}  — where the protagonist stands at the opening
       {nook}       — where the item is found
       {settingTitle}, {protagonistTitle}, {itemTitle} — title forms
     ============================================================ */
  var STORY = {
    en: {
      /* ── Titles ── natural English, no "The Night of Ruined Lighthouse" ─ */
      title: [
        'One Night at {settingTitle}',
        '{protagonistTitle} and {itemTitle}',
        'What Was Found at {settingTitle}',
        'The Strange Business of {itemTitle}',
        '{protagonistTitle} at {settingTitle}',
      ],

      /* ── Opening: introduces setting and protagonist (first-mention tokens) ── */
      opening: [
        'Nobody ventured near {setting} after dark — not anyone who spoke of it afterwards. Yet there stood {protagonist}, {threshold}, as the last light drained from the sky. {detail}',
        'The stories about {setting} had circulated for years without a single soul bold enough to test them. On this particular October night, {protagonist} had decided that stories were only the living\'s way of warning one another. {detail}',
        'Even the birds avoided {setting} once the sun went down. {Protagonist} had not heard that particular piece of local wisdom in time, and so stood {threshold}, alone and perhaps slightly underprepared. {detail}',
      ],

      /* ── Encounter: hero moves through place, senses a presence ── */
      encounter: [
        'Deep inside {place}, {hero} first sensed the other presence — a coldness that moved, a shadow that breathed. Whatever it was, it knew the terrain far better than any visitor.',
        'Halfway through {place}, {hero} stopped walking. The silence had changed quality, the way silence does when something else has stopped moving to listen.',
        '{Hero} had come too far into {place} to turn back comfortably, and something in {place} seemed to know it. The path behind looked subtly different from the path ahead, and both looked wrong.',
      ],

      /* ── Discovery: hero finds the item ({item} first mention, {nook} used) ── */
      discovery: [
        'That was when {hero} noticed {item}, {nook}. Its surface caught what little light remained. Picking it up felt like a decision that could not be undone.',
        '{Item} was waiting {nook} — an offering, or perhaps a trap. {Hero} reached for it before reason could intervene.',
        'And there, {nook}, lay {item}, as though someone had set it down only moments ago and left in a hurry.',
      ],

      /* ── Twist: mood-specific ── */
      twist: {
        eerie: [
          'The moment {hero} touched {thing}, the world tipped sideways. Familiar paths rearranged themselves, and somewhere in the distance a voice called a name that only {hero} had ever known.',
          'A coldness spread from {thing} and settled over {hero}, and with it came the certain knowledge that something had been watching the entire time, waiting for exactly this moment.',
        ],
        whimsical: [
          '{Thing} began to hum a tune that {hero} half-remembered from a dream, and then it floated gently upward, clearly expecting to be followed.',
          'To the considerable surprise of {hero}, {thing} spoke in a small, polite voice and asked whether they had come for the tour — there was apparently a ten o\'clock showing.',
        ],
        melancholy: [
          'As {hero} held {thing}, the sadness in it became impossible to ignore — a grief that had been waiting decades for someone to finally understand it.',
          '{Thing} showed {hero} not what was, but what had been: laughter in {place}, children who had long since grown old and forgotten.',
        ],
        mischief: [
          '{Thing} was, it turned out, an extremely sophisticated practical joke, and whoever had left it there had extremely good timing, because {hero} screamed loud enough to wake the whole neighbourhood.',
          'The moment {hero} picked up {thing}, a chain of events was set in motion that would result in three overturned buckets, one very startled owl, and a legend that has been embellished slightly with every retelling.',
        ],
      },

      /* ── Ending: mood-specific ── */
      ending: {
        eerie: [
          '{Hero} left {place} before dawn, carrying {thing} and something else that had no name — a feeling that the boundary between then and now had developed a crack through which things occasionally passed.',
          'By morning, {hero} had returned to ordinary streets and ordinary light. But {place} cast a shadow further than any sun could reach, and {thing} sat on the shelf and never quite stayed still.',
        ],
        whimsical: [
          '{Hero} and {thing} parted ways at the edge of {place} with an agreement to meet again next October. {Hero} was not entirely sure the agreement would hold, but felt strangely optimistic.',
          'The whole affair turned out to be far less frightening and considerably more absurd than {hero} had anticipated, which, all things considered, was the best possible outcome.',
        ],
        melancholy: [
          '{Hero} set {thing} back where it had been found, understanding at last that some things need a witness more than a rescuer. The long walk home was quiet and full of thought.',
          'Nothing in {place} could be fixed or carried away. {Hero} left it as it was, returned to the living world, and spent the following weeks remembering a sadness that did not belong to them but had asked, very gently, to be felt.',
        ],
        mischief: [
          'By the time {hero} worked out what had actually happened in {place}, the culprit was three counties away and had already started setting up the next one. {Thing} still sits on the mantelpiece as evidence.',
          '{Hero} told the story at every opportunity after that, embellishing freely, and {thing} became something of a prop — though it refused, on occasion, to behave like a prop at all.',
        ],
      },
    },

    ja: {
      /* ── タイトル ── */
      title: [
        '{settingTitle}の{itemTitle}',
        '{protagonistTitle}と{itemTitle}の夜',
        '{settingTitle}で起きたこと',
        '{protagonistTitle}が見つけたもの',
        '{itemTitle}の行方',
      ],

      /* ── 導入：舞台と主人公の初登場 ── */
      opening: [
        '日が落ちてから{setting}に近づく者はなかった――少なくとも、そのあとで語れる者は。それでも{protagonist}が{threshold}立っていたのは、空の最後の光が消えゆく頃のことだった。{detail}',
        '{setting}にまつわる話は何年もかけて広まっていたが、それを確かめる勇気のある者はついぞ現れなかった。この十月の夜、{protagonist}は、そういう話というのは生者が互いに発する警告にすぎないと決めた。{detail}',
        '日没後は鳥さえも{setting}を避ける。{protagonist}がその土地の知恵を聞いたのは、すでに{threshold}立ったあとのことだった。連れもなく、心構えも少しばかり足りなかった。{detail}',
      ],

      /* ── 遭遇：場所の奥で何かを感じる ── */
      encounter: [
        '{place}の奥深くに差し掛かったとき、{hero}は初めてそれを感じた――動く冷たさ、息をする影。その何かは、どんな訪問者よりもこの場所を知り尽くしていた。',
        '{place}の中ほどで、{hero}は足を止めた。沈黙の質が変わっていた――何かが耳を澄ますために動くのを止めたときに生まれる、あの種の沈黙に。',
        '{hero}は{place}の奥へ入り込みすぎていた。引き返すにはもう遠い。そして{place}の何かが、それを知っているようだった。来た道も行く道も、どこかが少しずつ違って見えた。',
      ],

      /* ── 発見：アイテムとの遭遇（{item}は初登場） ── */
      discovery: [
        '{hero}が気づいたのはそのときだった――{nook}に、{item}があった。その表面が、残り少ない光をかすかに受けていた。手に取れば、もう後戻りはできない気がした。',
        '{nook}で、{item}が待っていた。贈り物か、それとも罠か。{hero}は理性が止めるより先に手を伸ばしていた。',
        'そして{nook}に、{item}はあった。ついさっき誰かがそこに置いて、急いで立ち去ったかのように。',
      ],

      /* ── 転換：雰囲気ごと ── */
      twist: {
        eerie: [
          '{hero}が{thing}に触れた瞬間、世界が傾いた。見慣れた道が並び替えられ、遠くから、{hero}だけが知っているある名前を呼ぶ声が聞こえた。',
          '{thing}から腕を伝い、{hero}の全身に冷たさが広がった。それとともに確信が生まれた――何かがずっと見ていた。まさにこの瞬間を待ちながら。',
        ],
        whimsical: [
          '{thing}は{hero}が夢でうっすら覚えているような曲を口ずさみ始め、やがてふわりと浮き上がった。明らかに、ついてきてほしそうだった。',
          '{hero}が大いに驚いたことに、{thing}は小さく丁寧な声で話しかけてきた――見学ツアーのお客さまですか、と。どうやら夜十時の回があるらしかった。',
        ],
        melancholy: [
          '{hero}が{thing}を手にすると、その悲しみが無視できないほど伝わってきた――何十年もの間、ただわかってくれる誰かを待ち続けていた悲嘆が。',
          '{thing}が{hero}に見せたのは、今の姿ではなく、かつての姿だった。{place}に響いていた笑い声。とうの昔に老いて、忘れてしまった子供たち。',
        ],
        mischief: [
          '{thing}は、実のところ非常に手の込んだいたずらだった。しかも仕掛けた者のタイミングは完璧で、{hero}は近所じゅうを起こすほどの悲鳴をあげた。',
          '{hero}が{thing}を拾い上げた瞬間、一連の出来事が始まった。バケツが三つひっくり返り、フクロウが一羽ひどく驚き、語り継がれるたびに少しずつ盛られていく伝説が生まれた。',
        ],
      },

      /* ── 結末：雰囲気ごと ── */
      ending: {
        eerie: [
          '{hero}は夜明け前に{place}を後にした。{thing}と、名前のない何かを持って――今と過去の境に、ものが時折通り抜ける亀裂が生じた感覚を。',
          '朝になると{hero}は日常の通りと日常の光の中に戻っていた。しかし{place}の影はどんな太陽も届かないところまで伸び、{thing}は棚の上でじっとしているようでいて、決して静止していなかった。',
        ],
        whimsical: [
          '{hero}と{thing}は{place}の外れで別れを告げ、来年の十月にまた会う約束をした。{hero}はその約束が守られるか少々疑わしかったが、なぜか妙に楽観的な気持ちだった。',
          'この一件は{hero}が思っていたよりずっと恐ろしくなく、はるかに滑稽なものだった。すべてを考えれば、これ以上ない結末と言えた。',
        ],
        melancholy: [
          '{hero}は{thing}を見つけた場所に戻した。ある種のものには、救い出す者よりも、ただ証人が必要なのだと悟って。家への長い帰り道は、静かで、思いに満ちていた。',
          '{place}に残るものを直すことも、持ち去ることもできなかった。{hero}はそのままにして生者の世界に戻り、その後何週間も、自分のものではないのに優しく感じてほしいと頼んできた悲しみを思い返した。',
        ],
        mischief: [
          '{place}で本当に何が起きたのか{hero}が理解した頃には、仕掛けた者は三つ先の町にいて、すでに次のいたずらの準備を始めていた。{thing}は今も、証拠として暖炉の上に鎮座している。',
          '{hero}はその後、あらゆる機会にこの話をした。自由に脚色しながら、{thing}を小道具として使って――もっとも{thing}は時折、小道具らしく振る舞うことを断固として拒否したが。',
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
   * @param {function} [rng] - random source, default Math.random
   */
  function pick(max, rng) {
    rng = rng || Math.random;
    return Math.floor(rng() * max);
  }

  /**
   * Replace {token} and {Token} (capitalised first letter) in template.
   * Throws when an unknown token is encountered.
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
      // Capitalised token form {Token} → capitalise first letter of value
      var firstChar = key.charAt(0);
      if (firstChar === firstChar.toUpperCase() && firstChar !== firstChar.toLowerCase()) {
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
   *
   * Token mapping:
   *   {setting}         → S.phrase[lang]  (first mention, opening only)
   *   {place}           → S.short[lang]   (later mentions)
   *   {protagonist}     → P.phrase[lang]  (first mention, opening/encounter)
   *   {hero} / {Hero}   → P.short[lang]   (later mentions)
   *   {item}            → I.phrase[lang]  (first mention, discovery only)
   *   {thing} / {Thing} → I.short[lang]   (later mentions)
   *   {detail}          → S.detail[lang]
   *   {threshold}       → S.threshold[lang]
   *   {nook}            → S.nook[lang]
   *   {settingTitle}    → S.title[lang]
   *   {protagonistTitle}→ P.title[lang]
   *   {itemTitle}       → I.title[lang]
   *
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

    /* Title vars — dedicated title-case forms */
    var titleVars = {
      settingTitle:     S.title[lang],
      protagonistTitle: P.title[lang],
      itemTitle:        I.title[lang],
    };

    /* Shared story vars — first-mention tokens + short forms + setting-specific nouns */
    var vars = {
      /* First-mention (used exactly once each in designated beat) */
      setting:     S.phrase[lang],
      protagonist: P.phrase[lang],
      item:        I.phrase[lang],
      /* Short / later-mention forms */
      place:       S.short[lang],
      hero:        P.short[lang],
      thing:       I.short[lang],
      /* Setting-specific */
      detail:      S.detail[lang],
      threshold:   S.threshold[lang],
      nook:        S.nook[lang],
    };

    var titleTpl     = L.title[seed.title      % L.title.length];
    var openingTpl   = L.opening[seed.opening  % L.opening.length];
    var encounterTpl = L.encounter[seed.encounter % L.encounter.length];
    var discoveryTpl = L.discovery[seed.discovery % L.discovery.length];

    var moodTwists  = L.twist[M.id];
    var moodEndings = L.ending[M.id];
    var twistTpl    = moodTwists[seed.twist   % moodTwists.length];
    var endingTpl   = moodEndings[seed.ending % moodEndings.length];

    var storyTitle = fill(titleTpl, titleVars);
    /* Titles may start with an article form ("the Black Cat…"): capitalise the first letter */
    storyTitle = storyTitle.charAt(0).toUpperCase() + storyTitle.slice(1);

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
    INGREDIENTS:      INGREDIENTS,
    makeSeed:         makeSeed,
    forgeStory:       forgeStory,
    storyToPlainText: storyToPlainText,
  };

  /* ============================================================
     5. DOM LAYER
     ============================================================ */

  /* ── State ────────────────────────────────────────────────── */
  var state = {
    lang:      'en',
    selection: null,  /* { setting, protagonist, item, mood } */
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
    var currentId = selectEl.value;
    while (selectEl.firstChild) selectEl.removeChild(selectEl.firstChild);
    var list = INGREDIENTS[category];
    for (var i = 0; i < list.length; i++) {
      var opt = document.createElement('option');
      opt.value = list[i].id;
      opt.textContent = list[i].label[lang];
      selectEl.appendChild(opt);
    }
    if (currentId) selectEl.value = currentId;
  }

  /* ── Apply language ───────────────────────────────────────── */
  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;

    el.langEn.setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');
    el.langJa.setAttribute('aria-pressed', lang === 'ja' ? 'true' : 'false');

    var u = UI[lang];
    el.title.textContent        = u.title;
    el.tagline.textContent      = u.tagline;
    el.labelSetting.textContent = u.labelSetting;
    el.labelProtag.textContent  = u.labelProtag;
    el.labelItem.textContent    = u.labelItem;
    el.labelMood.textContent    = u.labelMood;
    el.btnRandom.textContent    = u.btnRandom;
    el.btnForge.textContent     = u.btnForge;
    el.btnCopy.textContent      = u.btnCopy;
    el.footerNote.textContent   = u.footer;

    buildOptions(el.selectSetting, 'setting',     lang);
    buildOptions(el.selectProtag,  'protagonist', lang);
    buildOptions(el.selectItem,    'item',        lang);
    buildOptions(el.selectMood,    'mood',        lang);

    if (!state.story) {
      el.storyEmpty.textContent = u.emptyState;
    }

    /* Re-render the existing story in the new language */
    if (state.seed && state.selection) {
      state.story = forgeStory(state.selection, state.seed, lang);
      renderStory(state.story);
    }
  }

  /* ── Render story ─────────────────────────────────────────── */
  function renderStory(story) {
    el.storyEmpty.hidden       = true;
    el.storyTitle.hidden       = false;
    el.storyBody.hidden        = false;
    el.storyActions.hidden     = false;

    el.storyTitle.textContent = story.title;

    while (el.storyBody.firstChild) el.storyBody.removeChild(el.storyBody.firstChild);
    for (var i = 0; i < story.paragraphs.length; i++) {
      var p = document.createElement('p');
      p.textContent = story.paragraphs[i];
      p.style.setProperty('--i', String(i));
      el.storyBody.appendChild(p);
    }

    /* Force animation restart on title */
    el.storyTitle.style.animation = 'none';
    void el.storyTitle.offsetHeight; /* reflow */
    el.storyTitle.style.animation = '';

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

  /* ── Forge action ─────────────────────────────────────────── */
  function doForge() {
    state.selection = readSelection();
    state.seed      = makeSeed();
    state.story     = forgeStory(state.selection, state.seed, state.lang);
    renderStory(state.story);
  }

  /* ── Surprise me ──────────────────────────────────────────── */
  function doRandom() {
    el.selectSetting.selectedIndex = pick(el.selectSetting.options.length);
    el.selectProtag.selectedIndex  = pick(el.selectProtag.options.length);
    el.selectItem.selectedIndex    = pick(el.selectItem.options.length);
    el.selectMood.selectedIndex    = pick(el.selectMood.options.length);
    doForge();
  }

  /* ── Copy ─────────────────────────────────────────────────── */
  function doCopy() {
    if (!state.story) return;
    var text = storyToPlainText(state.story);

    function onSuccess() {
      /* Use state.lang at callback time, not at doCopy() call time */
      var u = UI[state.lang];
      el.btnCopy.textContent    = u.copyOk;
      el.copyStatus.textContent = u.copyOk;
      setTimeout(function () {
        var uLate = UI[state.lang];
        el.btnCopy.textContent    = uLate.btnCopy;
        el.copyStatus.textContent = '';
      }, 2000);
    }

    function onFail() {
      var u = UI[state.lang];
      el.btnCopy.textContent    = u.copyFail;
      el.copyStatus.textContent = u.copyFail;
      setTimeout(function () {
        var uLate = UI[state.lang];
        el.btnCopy.textContent    = uLate.btnCopy;
        el.copyStatus.textContent = '';
      }, 2000);
    }

    function fallbackCopy() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.top      = '-9999px';
        ta.style.left     = '-9999px';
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

  /* ── Init ─────────────────────────────────────────────────── */
  function init() {
    buildOptions(el.selectSetting, 'setting',     'en');
    buildOptions(el.selectProtag,  'protagonist', 'en');
    buildOptions(el.selectItem,    'item',        'en');
    buildOptions(el.selectMood,    'mood',        'en');

    /* Random preselection */
    el.selectSetting.selectedIndex = pick(el.selectSetting.options.length);
    el.selectProtag.selectedIndex  = pick(el.selectProtag.options.length);
    el.selectItem.selectedIndex    = pick(el.selectItem.options.length);
    el.selectMood.selectedIndex    = pick(el.selectMood.options.length);

    applyLanguage('en');

    el.langEn.addEventListener('click', function () { applyLanguage('en'); });
    el.langJa.addEventListener('click', function () { applyLanguage('ja'); });
    el.btnForge.addEventListener('click', doForge);
    el.btnRandom.addEventListener('click', doRandom);
    el.btnCopy.addEventListener('click', doCopy);

    el.btnCopy.disabled = true;
  }

  /* ── Boot ─────────────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

}());
