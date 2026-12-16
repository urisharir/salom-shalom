/**
 * Complete Hebrew Alphabet (22 base letters + 5 final/sofit forms = 27 glyphs)
 * + Hebrew Niqqud vowel chart, grouped into 4 progressive stages so an Uzbek speaker
 * immediately reads & writes real Israeli words using ONLY unlocked letters!
 * Every letter includes normalized [0..100] stroke paths for BOTH Print (דפוס) & Cursive (כתב יד).
 */

export const HEBREW_STAGES = [
  {
    stage: 1,
    title: {
      en: 'Stage 1 · First 7 Letters',
      he: 'שלב 1 · 7 אותיות ראשונות',
      uz: { lat: '1-bosqich · Ilk 7 harf', cyr: '1-босқич · Илк 7 ҳарф' }
    },
    subtitle: {
      en: 'Right-to-left! Immediately read & write שָׁלוֹם, אַבָּא, לֹא, שֵׁם, שֶׁל!',
      he: 'כיוון מימין לשמאל! קוראים מיד שָׁלוֹם, אַבָּא, לֹא, שֵׁם.',
      uz: { lat: 'Oʻngdan chapga! Darhol שָׁלוֹם (salom), אַבָּא (ota), לֹא (yoʻq), שֵׁם (ism) oʻqing!', cyr: 'Ўнгдан чапга! Дарҳол שָׁלוֹם (салом), אַבָּא (ота), לֹא (йўқ), שֵׁם (исм) ўқинг!' }
    }
  },
  {
    stage: 2,
    title: {
      en: 'Stage 2 · Everyday Words',
      he: 'שלב 2 · מילות יומיום',
      uz: { lat: '2-bosqich · Kundalik soʻzlar', cyr: '2-босқич · Кундалик сўзлар' }
    },
    subtitle: {
      en: 'Unlocks תּוֹדָה, אִמָּא, מַיִם, אֲנִי, מָה, בַּיִת, בַּנָּנָה, לִימוֹן!',
      he: 'פותח תּוֹדָה, אִמָּא, מַיִם, אֲנִי, מָה, בַּיִת.',
      uz: { lat: 'תּוֹדָה (rahmat), אִמָּא (ona), מַיִם (suv), אֲנִי (men), לִימוֹן (limon) ochiladi!', cyr: 'תּוֹדָה (раҳмат), אִמָּא (она), מַיִם (сув), אֲנִי (мен), לִימוֹן (лимон) очилади!' }
    }
  },
  {
    stage: 3,
    title: {
      en: 'Stage 3 · Throat & Market Sounds',
      he: 'שלב 3 · אותיות גרוניות ויומיום',
      uz: { lat: '3-bosqich · Bozor va muhim harflar', cyr: '3-босқич · Бозор ва муҳим ҳарфлар' }
    },
    subtitle: {
      en: 'Unlocks כֵּן, לֶחֶם, חָלָב, בּוֹקֶר, כַּמָּה, דּוֹאַר, חֲבִילָה, מִכְתָּב!',
      he: 'פותח כֵּן, לֶחֶם, חָלָב, דּוֹאַר, חֲבִילָה.',
      uz: { lat: 'כֵּן (ha), לֶחֶם (non), חָלָב (sut), כַּמָּה (qancha), דּוֹאַר (pochta) ochiladi!', cyr: 'כֵּן (ҳа), לֶחֶם (нон), חָלָב (сут), כַּמָּה (қанча), דּוֹאַר (почта) очилади!' }
    }
  },
  {
    stage: 4,
    title: {
      en: 'Stage 4 · Full Hebrew Alphabet',
      he: 'שלב 4 · השלמת האלפבית',
      uz: { lat: '4-bosqich · Toʻliq ibroniy alifbosi', cyr: '4-босқич · Тўлиқ иброний алифбоси' }
    },
    subtitle: {
      en: 'Completes all 27 letters — read Israeli signs, supermarkets, pharmacies & post office!',
      he: 'משלימים את כל 27 האותיות כולל סופיות!',
      uz: { lat: 'Barcha 27 harf tugaydi — Isroildagi doʻkon, dorixona va pochta yozuvlarini oʻqing!', cyr: 'Барча 27 ҳарф тугайди — Исроилдаги дўкон, дорихона ва почта ёзувларини ўқинг!' }
    }
  }
];

export const HEBREW_NIQQUD = [
  {
    id: 'niq_a', sample: 'בָּ / בַּ', sound: 'a',
    name: { en: 'Kamatz / Patach', uz: { lat: 'Qamats / Patax (a)', cyr: 'Қамац / Патах (а)' } },
    example: 'אַבָּא (aba — ota)'
  },
  {
    id: 'niq_e', sample: 'בֶּ / בֵּ', sound: 'e',
    name: { en: 'Segol / Tzere', uz: { lat: 'Segol / Tsere (e)', cyr: 'Сегол / Цере (е)' } },
    example: 'שֵׁם (shem — ism)'
  },
  {
    id: 'niq_i', sample: 'בִּ', sound: 'i',
    name: { en: 'Chirik', uz: { lat: 'Xirik (i)', cyr: 'Хирик (и)' } },
    example: 'אֲנִי (ani — men)'
  },
  {
    id: 'niq_o', sample: 'בוֹ / בֹּ', sound: 'o',
    name: { en: 'Cholam', uz: { lat: 'Xolam (oʻ)', cyr: 'Холам (ў)' } },
    example: 'שָׁלוֹם (shalom — salom)'
  },
  {
    id: 'niq_u', sample: 'בוּ / בֻּ', sound: 'u',
    name: { en: 'Shuruk / Kubutz', uz: { lat: 'Shuruk / Kubuts (u)', cyr: 'Шурук / Кубуц (у)' } },
    example: 'סֻכָּר (sukar — shakar)'
  },
  {
    id: 'niq_shva', sample: 'בְּ', sound: 'e / —',
    name: { en: 'Shva (silent or short e)', uz: { lat: 'Shva (qisqa e / sukun)', cyr: 'Шва (қисқа е / сукун)' } },
    example: 'סְלִיחָה (slicha — kechirasiz)'
  }
];

export const HEBREW_ALPHABET = [
  // ==================== STAGE 1: א, ב, ל, מ, ם, ש, ו ====================
  {
    id: 'he_alef', stage: 1, glyph: 'א',
    name: { en: 'Alef', he: 'אָלֶף', uz: { lat: 'Alef', cyr: 'Алеф' } },
    soundUz: { lat: 'tovushsiz (unli tashuvchi)', cyr: 'товушсиз (унли ташувчи)' },
    soundEn: 'silent / vowel carrier',
    ttsText: 'אָלֶף',
    sampleWord: 'אַבָּא', sampleWordId: 'w_aba',
    tip: {
      en: 'Silent letter that carries whichever vowel mark sits beneath it (like "a" in אַבָּא).',
      uz: { lat: 'Oʻzi tovush bermaydi — ostidagi unli belgini (a, e, i, o, u) oʻqishga yordam beradi. Masalan: אַבָּא (aba — ota).', cyr: 'Ўзи товуш бермайди — остидаги унли белгини (а, э, и, о, у) ўқишга ёрдам беради. Масалан: אַבָּא (аба — ота).' }
    },
    strokesPrint: [[[26, 24], [74, 78]], [[72, 24], [68, 42], [52, 52]], [[44, 52], [30, 62], [26, 78]]],
    strokesCursive: [[[34, 24], [50, 36], [52, 52], [44, 68], [30, 78]], [[68, 24], [68, 78]]]
  },
  {
    id: 'he_bet', stage: 1, glyph: 'ב',
    name: { en: 'Bet / Vet', he: 'בֵּית', uz: { lat: 'Bet / Vet', cyr: 'Бет / Вет' } },
    soundUz: { lat: 'b (בּ) / v (ב)', cyr: 'б (בּ) / в (ב)' },
    soundEn: 'b (with dot) / v',
    ttsText: 'בֶּת',
    sampleWord: 'בַּיִת', sampleWordId: 'w_house',
    tip: {
      en: 'With a dot inside (בּ) = "b" (like בַּיִת bayit); without dot (ב) = "v" (like טוֹב tov).',
      uz: { lat: 'Ichida nuqta boʻlsa (בּ) = "b", nuqtasiz (ב) = "v" oʻqiladi. Masalan: אַבָּא (aba), טוֹב (tov — yaxshi).', cyr: 'Ичида нуқта бўлса (בּ) = "б", нуқтасиз (ב) = "в" ўқилади. Масалан: אַבָּא (аба), טוֹב (тов — яхши).' }
    },
    strokesPrint: [[[28, 26], [68, 26], [68, 76]], [[24, 76], [78, 76]]],
    strokesCursive: [[[30, 26], [62, 26], [70, 44], [62, 68], [30, 76]]]
  },
  {
    id: 'he_lamed', stage: 1, glyph: 'ל',
    name: { en: 'Lamed', he: 'לָמֶד', uz: { lat: 'Lamed', cyr: 'Ламед' } },
    soundUz: { lat: 'l', cyr: 'л' },
    soundEn: 'l (lemon)',
    ttsText: 'לָמֶד',
    sampleWord: 'לֹא', sampleWordId: 'w_no',
    tip: {
      en: 'Tallest Hebrew letter — rises above the line! Pronounced "l" as in שָׁלוֹם (shalom) and לֹא (lo = no).',
      uz: { lat: 'Eng baland harf — chiziqdan tepaga chiqib turadi! "l" tovushi: שָׁלוֹם (shalom), לֹא (lo — yoʻq).', cyr: 'Энг баланд ҳарф — чизиқдан тепага чиқиб туради! "л" товуши: שָׁלוֹם (шалом), לֹא (ло — йўқ).' }
    },
    strokesPrint: [[[34, 14], [34, 38], [72, 38], [64, 62], [44, 80]]],
    strokesCursive: [[[44, 16], [34, 34], [52, 46], [68, 58], [58, 76], [36, 80]]]
  },
  {
    id: 'he_mem', stage: 1, glyph: 'מ',
    name: { en: 'Mem', he: 'מֵם', uz: { lat: 'Mem', cyr: 'Мем' } },
    soundUz: { lat: 'm', cyr: 'м' },
    soundEn: 'm (water)',
    ttsText: 'מֵם',
    sampleWord: 'מַיִם', sampleWordId: 'w_water',
    tip: {
      en: '"m" at the start or middle of a word. At the end of a word, it becomes square final ם!',
      uz: { lat: 'Soʻz boshi va oʻrtasida "m" tovushi (מַיִם — suv). Soʻz oxirida yopiq ם shakliga oʻtadi!', cyr: 'Сўз боши ва ўртасида "м" товуши (מַיִם — сув). Сўз охирида ёпиқ ם шаклига ўтади!' }
    },
    strokesPrint: [[[34, 28], [68, 28], [72, 76], [42, 76]], [[28, 22], [28, 76]]],
    strokesCursive: [[[30, 26], [30, 74], [46, 36], [64, 32], [72, 54], [72, 76]]]
  },
  {
    id: 'he_mem_sofit', stage: 1, glyph: 'ם', isFinal: true,
    name: { en: 'Final Mem (Sofit)', he: 'מֵם סוֹפִית', uz: { lat: 'Oxirgi Mem (Sofit)', cyr: 'Охирги Мем (Софит)' } },
    soundUz: { lat: 'm (soʻz oxirida)', cyr: 'м (сўз охирида)' },
    soundEn: 'm (end of word)',
    ttsText: 'מֵם סוֹפִית',
    sampleWord: 'שָׁלוֹם', sampleWordId: 'w_salom',
    tip: {
      en: 'Always used when "m" is the LAST letter of a word — like שָׁלוֹם (shalom) and שֵׁם (shem).',
      uz: { lat: '"m" tovushi soʻz OXIRIDA kelganda har doim shu yopiq kvadrat ם yoziladi: שָׁלוֹם (shalom), שֵׁם (shem — ism)!', cyr: '"м" товуши сўз ОХИРИДА келганда ҳар доим шу ёпиқ квадрат ם ёзилади: שָׁלוֹם (шалом), שֵׁם (шем — исм)!' }
    },
    strokesPrint: [[[28, 26], [72, 26], [72, 76], [28, 76], [28, 26]]],
    strokesCursive: [[[52, 24], [30, 38], [28, 62], [48, 76], [70, 62], [68, 36], [52, 24]]]
  },
  {
    id: 'he_shin', stage: 1, glyph: 'ש',
    name: { en: 'Shin / Sin', he: 'שִׁין', uz: { lat: 'Shin / Sin', cyr: 'Шин / Син' } },
    soundUz: { lat: 'sh (שׁ) / s (שׂ)', cyr: 'ш (שׁ) / с (שׂ)' },
    soundEn: 'sh (usually) / s',
    ttsText: 'שִׁן',
    sampleWord: 'שֵׁם', sampleWordId: 'w_name',
    tip: {
      en: 'Looks just like Cyrillic Ш! Dot on top-right (שׁ) = "sh" (שָׁלוֹם shalom). Dot on top-left (שׂ) = "s".',
      uz: { lat: 'Kirilldagi Ш harfiga juda oʻxshaydi! Oʻng ustida nuqta (שׁ) = "sh" (שָׁלוֹם — salom), chapda (שׂ) = "s".', cyr: 'Кириллдаги Ш ҳарфига жуда ўхшайди! Ўнг устида нуқта (שׁ) = "ш" (שָׁלוֹם — салом), чапда (שׂ) = "с".' }
    },
    strokesPrint: [[[24, 24], [26, 74], [74, 74], [76, 24]], [[50, 26], [50, 72]]],
    strokesCursive: [[[70, 26], [36, 30], [26, 52], [44, 74], [72, 68], [72, 46], [42, 46]]]
  },
  {
    id: 'he_vav', stage: 1, glyph: 'ו',
    name: { en: 'Vav', he: 'וָו', uz: { lat: 'Vav', cyr: 'Вав' } },
    soundUz: { lat: 'oʻ (וֹ) / u (וּ) / v', cyr: 'ў (וֹ) / у (וּ) / в' },
    soundEn: 'o / u / v',
    ttsText: 'וָו',
    sampleWord: 'בּוֹא', sampleWordId: 'w_come',
    tip: {
      en: 'A simple vertical line that acts as "o" (וֹ), "u" (וּ), or consonant "v". Seen in שָׁלוֹם (shalom)!',
      uz: { lat: 'Oddiy tik chiziq! Tepasida nuqta (וֹ) = "oʻ", yonida (וּ) = "u", baʼzan "v" tovushi. Masalan: שָׁלוֹם (shalom).', cyr: 'Оддий тик чизиқ! Тепасида нуқта (וֹ) = "ў", ёнида (וּ) = "у", баъзан "в" товуши. Масалан: שָׁלוֹם (шалом).' }
    },
    strokesPrint: [[[44, 24], [54, 24], [54, 78]]],
    strokesCursive: [[[50, 24], [50, 78]]]
  },

  // ==================== STAGE 2: ה, י, נ, ן, ת, ד ====================
  {
    id: 'he_he', stage: 2, glyph: 'ה',
    name: { en: 'He', he: 'הֵא', uz: { lat: 'He', cyr: 'Ҳе' } },
    soundUz: { lat: 'h (soʻz oxirida a)', cyr: 'ҳ (сўз охирида а)' },
    soundEn: 'h (or silent -a at end)',
    ttsText: 'הֵיי',
    sampleWord: 'הַיּוֹם', sampleWordId: 'w_today',
    tip: {
      en: 'Notice the tiny gap at the top-left! Sounds like soft "h" (הַיּוֹם hayom), or silent "-a" at word ends (תּוֹדָה toda).',
      uz: { lat: 'Chap tepasida ochiq joy bor! Soʻz boshida yumshoq "h" (הַיּוֹם — bugun), soʻz oxirida koʻpincha "a" tugashi: תּוֹדָה (toda — rahmat).', cyr: 'Чап тепасида очиқ жой бор! Сўз бошида юмшоқ "ҳ" (הַיּוֹם — бугун), сўз охирида кўпинча "а" тугаши: תּוֹדָה (тода — раҳмат).' }
    },
    strokesPrint: [[[26, 26], [72, 26], [72, 78]], [[30, 42], [30, 78]]],
    strokesCursive: [[[28, 30], [56, 24], [72, 42], [70, 78]], [[32, 44], [32, 76]]]
  },
  {
    id: 'he_yod', stage: 2, glyph: 'י',
    name: { en: 'Yod', he: 'יוֹד', uz: { lat: 'Yod', cyr: 'Йод' } },
    soundUz: { lat: 'y / i', cyr: 'й / и' },
    soundEn: 'y / ee',
    ttsText: 'יוֹד',
    sampleWord: 'אֲנִי', sampleWordId: 'w_men',
    tip: {
      en: 'The smallest Hebrew letter — floats at the top! Sounds like "y" or "ee" (אֲנִי ani = I, מַיִם mayim = water).',
      uz: { lat: 'Eng kichik harf — tepada osilib turadi! "y" yoki "i" tovushi: אֲנִי (ani — men), מַיִם (mayim — suv).', cyr: 'Энг кичик ҳарф — тепада осилиб туради! "й" ёки "и" товуши: אֲנִי (ани — мен), מַיִם (майим — сув).' }
    },
    strokesPrint: [[[44, 24], [56, 24], [56, 44]]],
    strokesCursive: [[[50, 24], [48, 42]]]
  },
  {
    id: 'he_nun', stage: 2, glyph: 'נ',
    name: { en: 'Nun', he: 'נוּן', uz: { lat: 'Nun', cyr: 'Нун' } },
    soundUz: { lat: 'n', cyr: 'н' },
    soundEn: 'n (noon)',
    ttsText: 'נוּן',
    sampleWord: 'בַּנָּנָה', sampleWordId: 'w_banana',
    tip: {
      en: 'Narrower than Bet (ב). Pronounced "n" as in אֲנִי (ani) and בַּנָּנָה (banana).',
      uz: { lat: 'ב harfidan ingichkaroq! "n" tovushi: אֲנִי (ani — men), בַּנָּנָה (banana).', cyr: 'ב ҳарфидан ингичкароқ! "н" товуши: אֲנִי (ани — мен), בַּנָּנָה (банана).' }
    },
    strokesPrint: [[[46, 26], [58, 26], [58, 76], [34, 76]]],
    strokesCursive: [[[54, 24], [52, 62], [38, 76]]]
  },
  {
    id: 'he_nun_sofit', stage: 2, glyph: 'ן', isFinal: true,
    name: { en: 'Final Nun (Sofit)', he: 'נוּן סוֹפִית', uz: { lat: 'Oxirgi Nun (Sofit)', cyr: 'Охирги Нун (Софит)' } },
    soundUz: { lat: 'n (soʻz oxirida)', cyr: 'н (сўз охирида)' },
    soundEn: 'n (end of word)',
    ttsText: 'נוּן סוֹפִית',
    sampleWord: 'לִימוֹן', sampleWordId: 'w_limon',
    tip: {
      en: 'Long vertical line extending BELOW the baseline! Used when "n" ends a word: לִימוֹן (limon), כֵּן (ken = yes).',
      uz: { lat: 'Pastki chiziqdan ham pastga tushadigan uzun tayoqcha! Soʻz oxiridagi "n": לִימוֹן (limon), כֵּן (ken — ha).', cyr: 'Пастки чизиқдан ҳам пастга тушадиган узун таёқча! Сўз охиридаги "н": לִימוֹן (лимон), כֵּן (кен — ҳа).' }
    },
    strokesPrint: [[[44, 24], [54, 24], [54, 92]]],
    strokesCursive: [[[50, 24], [50, 92]]]
  },
  {
    id: 'he_tav', stage: 2, glyph: 'ת',
    name: { en: 'Tav', he: 'תָּו', uz: { lat: 'Tav', cyr: 'Тав' } },
    soundUz: { lat: 't', cyr: 'т' },
    soundEn: 't (toda)',
    ttsText: 'תָו',
    sampleWord: 'תּוֹדָה', sampleWordId: 'w_thanks',
    tip: {
      en: 'Has a little "foot" sticking out at the bottom left! Always "t", as in תּוֹדָה (toda = thank you) and בַּיִת (bayit = house).',
      uz: { lat: 'Chap pastida kichik "oyogʻi" bor! Har doim "t": תּוֹדָה (toda — rahmat), בַּיִת (bayit — uy).', cyr: 'Чап пастида кичик "оёғи" бор! Ҳар доим "т": תּוֹדָה (тода — раҳмат), בַּיִת (байит — уй).' }
    },
    strokesPrint: [[[30, 26], [72, 26], [72, 78]], [[32, 26], [32, 72], [20, 78]]],
    strokesCursive: [[[32, 26], [62, 26], [72, 48], [68, 78]], [[34, 26], [34, 72], [22, 78]]]
  },
  {
    id: 'he_dalet', stage: 2, glyph: 'ד',
    name: { en: 'Dalet', he: 'דָּלֶת', uz: { lat: 'Dalet', cyr: 'Далет' } },
    soundUz: { lat: 'd', cyr: 'д' },
    soundEn: 'd (door)',
    ttsText: 'דָלֶת',
    sampleWord: 'דּוֹאַר', sampleWordId: 'w_post',
    tip: {
      en: 'Sharp top-right corner with a tiny overhang! Sounds like "d" (תּוֹדָה toda, יָד yad = hand, דּוֹאַר do\'ar = post office).',
      uz: { lat: 'Oʻng burchagi biroz chiqib turadi! "d" tovushi: תּוֹדָה (toda — rahmat), דּוֹאַר (doar — pochta).', cyr: 'Ўнг бурчаги бироз чиқиб туради! "д" товуши: תּוֹדָה (тода — раҳмат), דּוֹאַר (доар — почта).' }
    },
    strokesPrint: [[[26, 26], [76, 26]], [[64, 26], [64, 78]]],
    strokesCursive: [[[30, 26], [66, 26], [62, 76], [48, 78], [56, 62]]]
  },

  // ==================== STAGE 3: כ, ך, ח, ר, ק, ע ====================
  {
    id: 'he_kaf', stage: 3, glyph: 'כ',
    name: { en: 'Kaf / Khaf', he: 'כַּף', uz: { lat: 'Kaf / Xaf', cyr: 'Каф / Хаф' } },
    soundUz: { lat: 'k (כּ) / x (כ)', cyr: 'к (כּ) / х (כ)' },
    soundEn: 'k (with dot) / kh (like Uzbek X)',
    ttsText: 'כַּף',
    sampleWord: 'כֵּן', sampleWordId: 'w_yes',
    tip: {
      en: 'Rounded like a C facing left! With dot (כּ) = "k" (כֵּן ken = yes, כַּמָּה kama = how much). Without dot (כ) = Uzbek "x"!',
      uz: { lat: 'Dumaloq burchakli! Nuqtali (כּ) = "k" (כֵּן — ha, כַּמָּה — qancha). Nuqtasiz (כ) = oʻzbekcha "x" (מִכְתָּב — mixtav, xat)!', cyr: 'Думалоқ бурчакли! Нуқтали (כּ) = "к" (כֵּן — ҳа, כַּמָּה — қанча). Нуқтасиз (כ) = ўзбекча "х" (מִכְתָּב — михтав, хат)!' }
    },
    strokesPrint: [[[28, 26], [62, 26], [72, 38], [72, 64], [62, 76], [28, 76]]],
    strokesCursive: [[[30, 26], [64, 28], [72, 50], [64, 74], [30, 76]]]
  },
  {
    id: 'he_kaf_sofit', stage: 3, glyph: 'ך', isFinal: true,
    name: { en: 'Final Khaf (Sofit)', he: 'כַּף סוֹפִית', uz: { lat: 'Oxirgi Xaf (Sofit)', cyr: 'Охирги Хаф (Софит)' } },
    soundUz: { lat: 'x (soʻz oxirida)', cyr: 'х (сўз охирида)' },
    soundEn: 'kh (end of word)',
    ttsText: 'כַּף סוֹפִית',
    sampleWord: 'צָרִיךְ', sampleWordId: 'w_needed',
    tip: {
      en: 'Drops below the line like a long right-angle hook. Sounds like Uzbek "x" at word ends (e.g. צָרִיךְ tzarich = need).',
      uz: { lat: 'Pastga tushadigan uzun chiziq. Soʻz oxirida oʻzbekcha "x" tovushini beradi: צָרִיךְ (tsarix — kerak).', cyr: 'Пастга тушадиган узун чизиқ. Сўз охирида ўзбекча "х" товушини беради: צָרִיךְ (царих — керак).' }
    },
    strokesPrint: [[[28, 26], [70, 26], [70, 92]]],
    strokesCursive: [[[34, 28], [64, 26], [64, 92]]]
  },
  {
    id: 'he_chet', stage: 3, glyph: 'ח',
    name: { en: 'Chet', he: 'חֵית', uz: { lat: 'Xet', cyr: 'Хет' } },
    soundUz: { lat: 'x (oʻzbekcha X!)', cyr: 'х (ўзбекча Х!)' },
    soundEn: 'kh (exact Uzbek X)',
    ttsText: 'חֶת',
    sampleWord: 'לֶחֶם', sampleWordId: 'w_non',
    tip: {
      en: 'Closed top-left corner (unlike ה!). Exact same sound as Uzbek X: לֶחֶם (lechem = bread), חָלָב (chalav = milk).',
      uz: { lat: 'ה harfidan farqli — chap tepasi YOPIQ! Oʻzbekcha "X" tovushi bilan bir xil: לֶחֶם (lexem — non), חָלָב (xalav — sut)!', cyr: 'ה ҳарфидан фарқли — чап тепаси ЁПИҚ! Ўзбекча "Х" товуши билан бир хил: לֶחֶם (лехем — нон), חָלָב (халав — сут)!' }
    },
    strokesPrint: [[[28, 78], [28, 26], [72, 26], [72, 78]]],
    strokesCursive: [[[28, 78], [28, 26], [68, 28], [72, 78]]]
  },
  {
    id: 'he_resh', stage: 3, glyph: 'ר',
    name: { en: 'Resh', he: 'רֵישׁ', uz: { lat: 'Resh', cyr: 'Реш' } },
    soundUz: { lat: 'r (oʻzbekcha Gʻ ga yaqin!)', cyr: 'р (ўзбекча Ғ га яқин!)' },
    soundEn: 'r (soft throat r, like Uzbek Gʻ)',
    ttsText: 'רֶשׁ',
    sampleWord: 'רֹאשׁ', sampleWordId: 'w_head',
    tip: {
      en: 'Smooth rounded corner (unlike Dalet ד). Modern Israeli Resh sounds very close to Uzbek Gʻ!',
      uz: { lat: 'Burchagi yumaloq (ד dan farqli). Zamonaviy Isroil ibroniychasida ר oʻzbekcha Gʻ tovushiga juda yaqin! Masalan: בּוֹקֶר (boker — tong).', cyr: 'Бурчаги юмалоқ (ד дан фарқли). Замонавий Исроил ибронийчасида ר ўзбекча Ғ товушига жуда яқин! Масалан: בּוֹקֶר (бокер — тонг).' }
    },
    strokesPrint: [[[28, 26], [62, 26], [72, 38], [72, 78]]],
    strokesCursive: [[[28, 26], [62, 28], [70, 50], [70, 78]]]
  },
  {
    id: 'he_qof', stage: 3, glyph: 'ק',
    name: { en: 'Qof', he: 'קוֹף', uz: { lat: 'Kof', cyr: 'Коф' } },
    soundUz: { lat: 'k', cyr: 'к' },
    soundEn: 'k (coffee)',
    ttsText: 'קוּף',
    sampleWord: 'בּוֹקֶר', sampleWordId: 'w_morning',
    tip: {
      en: 'Left leg drops below the baseline! In modern Israel pronounced like clean "k" (בּוֹקֶר boker = morning, קַר kar = cold).',
      uz: { lat: 'Chap oyogʻi pastga tushadi! Zamonaviy ibroniychada "k" oʻqiladi: בּוֹקֶר (boker — tong), קַר (kar — sovuq).', cyr: 'Чап оёғи пастга тушади! Замонавий ибронийчада "к" ўқилади: בּוֹקֶר (бокер — тонг), קַר (кар — совуқ).' }
    },
    strokesPrint: [[[26, 26], [74, 26], [74, 54], [56, 62]], [[32, 42], [32, 92]]],
    strokesCursive: [[[32, 26], [32, 92]], [[44, 28], [72, 28], [72, 54], [52, 62]]]
  },
  {
    id: 'he_ayin', stage: 3, glyph: 'ע',
    name: { en: 'Ayin', he: 'עַיִן', uz: { lat: 'Ayin', cyr: 'Айин' } },
    soundUz: { lat: 'tovushsiz (unli tashuvchi)', cyr: 'товушсиз (унли ташувчи)' },
    soundEn: 'silent / vowel carrier',
    ttsText: 'עַיִן',
    sampleWord: 'עֶרֶב', sampleWordId: 'w_evening',
    tip: {
      en: 'Like Alef, in everyday modern Israeli Hebrew Ayin carries the vowel sound (עֶרֶב erev = evening).',
      uz: { lat: 'Alef kabi, bugungi Isroil ibroniychasida unlini tashuvchi harf: עֶרֶב (erev — kechqurun), עִבְרִית (ivrit — ibroniy tili).', cyr: 'Алеф каби, бугунги Исроил ибронийчасида унлини ташувчи ҳарф: עֶרֶב (эрев — кечқурун), עִבְרִית (иврит — иброний тили).' }
    },
    strokesPrint: [[[30, 26], [36, 64], [72, 76]], [[68, 26], [64, 62]]],
    strokesCursive: [[[32, 26], [32, 54], [54, 64], [72, 48], [68, 28], [58, 74], [38, 86]]]
  },

  // ==================== STAGE 4: ס, ט, פ, ף, צ, ץ, ג, ז ====================
  {
    id: 'he_samekh', stage: 4, glyph: 'ס',
    name: { en: 'Samekh', he: 'סָמֶךְ', uz: { lat: 'Samex', cyr: 'Самех' } },
    soundUz: { lat: 's', cyr: 'с' },
    soundEn: 's (sugar)',
    ttsText: 'סָמֶךְ',
    sampleWord: 'סְלִיחָה', sampleWordId: 'w_sorry',
    tip: {
      en: 'Round O-shape! Always "s" — super common: סְלִיחָה (slicha = excuse me), סֻכָּר (sukar = sugar), סַבּוֹן (sabon = soap)!',
      uz: { lat: 'Dumaloq shakl! Har doim "s": סְלִיחָה (slixa — kechirasiz), סֻכָּר (sukar — shakar), סַבּוֹן (sabon — sovun)!', cyr: 'Думалоқ шакл! Ҳар доим "с": סְלִיחָה (слиха — кечирасиз), סֻכָּר (сукар — шакар), סַבּוֹן (сабон — совун)!' }
    },
    strokesPrint: [[[26, 26], [74, 26], [74, 58], [50, 78], [26, 58], [26, 26]]],
    strokesCursive: [[[50, 24], [26, 40], [28, 66], [50, 78], [72, 64], [70, 38], [50, 24]]]
  },
  {
    id: 'he_tet', stage: 4, glyph: 'ט',
    name: { en: 'Tet', he: 'טֵית', uz: { lat: 'Tet', cyr: 'Тет' } },
    soundUz: { lat: 't', cyr: 'т' },
    soundEn: 't (good)',
    ttsText: 'טֶת',
    sampleWord: 'טוֹב', sampleWordId: 'w_good',
    tip: {
      en: 'Looks like a little basket! Pronounced "t" (same as Tav) — seen in טוֹב (tov = good) and כַּרְטִיס (kartis = card).',
      uz: { lat: 'Savatga oʻxshaydi! "t" tovushi: טוֹב (tov — yaxshi), כַּרְטִיס (kartis — karta).', cyr: 'Саватга ўхшайди! "т" товуши: טוֹב (тов — яхши), כַּרְטִיס (картис — карта).' }
    },
    strokesPrint: [[[28, 24], [28, 76], [70, 76], [74, 46], [62, 26], [52, 34]]],
    strokesCursive: [[[30, 24], [30, 74], [64, 74], [74, 50], [60, 34], [48, 42]]]
  },
  {
    id: 'he_pe', stage: 4, glyph: 'פ',
    name: { en: 'Pe / Fe', he: 'פֵּא', uz: { lat: 'Pe / Fe', cyr: 'Пе / Фе' } },
    soundUz: { lat: 'p (פּ) / f (פ)', cyr: 'п (פּ) / ф (פ)' },
    soundEn: 'p (with dot) / f',
    ttsText: 'פֵּיי',
    sampleWord: 'אֵיפֹה', sampleWordId: 'w_where',
    tip: {
      en: 'Has a little "nose" curling inside! With dot (פּ) = "p" (קֻפָּה kupa = checkout); without dot (פ) = "f" (אֵיפֹה eifo = where).',
      uz: { lat: 'Ichkariga qayrilgan! Nuqtali (פּ) = "p" (קֻפָּה — kassa), nuqtasiz (פ) = "f" (אֵיפֹה — qayerda, תְּרוּפָה — dori).', cyr: 'Ичкарига қайрилган! Нуқтали (פּ) = "п" (קֻפָּה — касса), нуқтасиз (פ) = "ф" (אֵיפֹה — қаерда, תְּרוּפָה — дори).' }
    },
    strokesPrint: [[[44, 44], [30, 44], [30, 26], [70, 26], [72, 76], [28, 76]]],
    strokesCursive: [[[44, 48], [52, 38], [34, 26], [24, 50], [36, 76], [68, 74], [74, 46], [58, 24]]]
  },
  {
    id: 'he_pe_sofit', stage: 4, glyph: 'ף', isFinal: true,
    name: { en: 'Final Fe (Sofit)', he: 'פֵּא סוֹפִית', uz: { lat: 'Oxirgi Fe (Sofit)', cyr: 'Охирги Фе (Софит)' } },
    soundUz: { lat: 'f (soʻz oxirida)', cyr: 'ф (сўз охирида)' },
    soundEn: 'f (end of word)',
    ttsText: 'פֵּא סוֹפִית',
    sampleWord: 'כֶּסֶף', sampleWordId: 'w_money',
    tip: {
      en: 'Drops below the baseline! Always "f" at the end of a word — like כֶּסֶף (kesef = money)!',
      uz: { lat: 'Pastga tushadi va soʻz oxirida har doim "f" oʻqiladi: כֶּסֶף (kesef — pul)!', cyr: 'Пастга тушади ва сўз охирида ҳар доим "ф" ўқилади: כֶּסֶף (кесеф — пул)!' }
    },
    strokesPrint: [[[46, 46], [30, 46], [30, 26], [70, 26], [70, 92]]],
    strokesCursive: [[[38, 26], [64, 28], [62, 72], [44, 90], [30, 74], [48, 56]]]
  },
  {
    id: 'he_tzadi', stage: 4, glyph: 'צ',
    name: { en: 'Tzadi', he: 'צָדִי', uz: { lat: 'Tsadi', cyr: 'Цади' } },
    soundUz: { lat: 'ts (צ)', cyr: 'ц (צ)' },
    soundEn: 'ts (cats)',
    ttsText: 'צָדִי',
    sampleWord: 'רוֹצֶה', sampleWordId: 'w_want',
    tip: {
      en: 'Always "ts" (as in "cats" or Cyrillic Ц)! Seen in רוֹצֶה (rotze = want) and צָרִיךְ (tzarich = need).',
      uz: { lat: 'Kirilldagi "Ц" (ts) tovushi! Juda koʻp uchraydi: רוֹצֶה (rotse — xohlayman), צָרִיךְ (tsarix — kerak).', cyr: 'Кириллдаги "Ц" (тс) товуши! Жуда кўп учрайди: רוֹצֶה (роце — хоҳлайман), צָרִיךְ (царих — керак).' }
    },
    strokesPrint: [[[28, 26], [64, 76], [26, 76]], [[72, 26], [50, 56]]],
    strokesCursive: [[[32, 24], [32, 74], [58, 76], [70, 62], [58, 48], [34, 52]]]
  },
  {
    id: 'he_tzadi_sofit', stage: 4, glyph: 'ץ', isFinal: true,
    name: { en: 'Final Tzadi (Sofit)', he: 'צָדִי סוֹפִית', uz: { lat: 'Oxirgi Tsadi (Sofit)', cyr: 'Охирги Цади (Софит)' } },
    soundUz: { lat: 'ts (soʻz oxirida)', cyr: 'ц (сўз охирида)' },
    soundEn: 'ts (end of word)',
    ttsText: 'צָדִי סוֹפִית',
    sampleWord: 'מִיץ',
    tip: {
      en: 'Final form of "ts" extending below the line — like מִיץ (mitz = juice) and אֶרֶץ (eretz = land).',
      uz: { lat: 'Soʻz oxiridagi "ts" (ц) harfi: מִיץ (mits — sharbat), אֶרֶץ (erets — mamlakat).', cyr: 'Сўз охиридаги "тс" (ц) ҳарфи: מִיץ (миц — шарбат), אֶרֶץ (эрец — мамлакат).' }
    },
    strokesPrint: [[[34, 24], [34, 92]], [[72, 24], [36, 56]]],
    strokesCursive: [[[58, 22], [38, 32], [56, 48], [36, 66], [42, 92]]]
  },
  {
    id: 'he_gimel', stage: 4, glyph: 'ג',
    name: { en: 'Gimel', he: 'גִּימֶל', uz: { lat: 'Gimel', cyr: 'Гимел' } },
    soundUz: { lat: 'g', cyr: 'г' },
    soundEn: 'g (go)',
    ttsText: 'גִימֶל',
    sampleWord: 'גְּבִינָה', sampleWordId: 'w_cheese',
    tip: {
      en: 'Looks like a walking person with a leg kicking left! Always hard "g" (גְּבִינָה gvina = cheese, גַּם gam = also).',
      uz: { lat: 'Chapga qadam tashlayotgan odamga oʻxshaydi! "g" tovushi: גְּבִינָה (gvina — pishloq).', cyr: 'Чапга қадам ташлаётган одамга ўхшайди! "г" товуши: גְּבִינָה (гвина — пишлоқ).' }
    },
    strokesPrint: [[[34, 26], [58, 26], [58, 78]], [[58, 56], [30, 78]]],
    strokesCursive: [[[34, 24], [60, 48], [62, 74], [40, 78], [52, 62]]]
  },
  {
    id: 'he_zayin', stage: 4, glyph: 'ז',
    name: { en: 'Zayin', he: 'זַיִן', uz: { lat: 'Zayin', cyr: 'Зайин' } },
    soundUz: { lat: 'z', cyr: 'з' },
    soundEn: 'z (zoo)',
    ttsText: 'זַיִן',
    sampleWord: 'זֶה', sampleWordId: 'w_this',
    tip: {
      en: 'Short top bar with a centered stem! Always "z" — super useful in זֶה (ze = this) and מְזֻמָּן (mezuman = cash).',
      uz: { lat: '"z" tovushi — juda kerakli soʻzlarda bor: זֶה (ze — bu), מְזֻמָּן (mezuman — naqd pul).', cyr: '"з" товуши — жуда керакли сўзларда бор: זֶה (зе — бу), מְזֻמָּן (мезуман — нақд пул).' }
    },
    strokesPrint: [[[34, 26], [66, 26]], [[50, 26], [50, 78]]],
    strokesCursive: [[[32, 26], [64, 26], [42, 50], [64, 62], [54, 80], [32, 78]]]
  }
];

export function getHebrewLetterById(id) {
  return HEBREW_ALPHABET.find((l) => l.id === id);
}
