/**
 * Complete Uzbek Alphabet (29 letters + tutuq belgisi ʼ) in Latin & Cyrillic,
 * grouped into 4 progressive learning stages so learners build real words right away.
 * Every letter includes normalized [0..100] tracing stroke coordinates for both scripts.
 */

export const UZBEK_STAGES = [
  {
    stage: 1,
    title: { en: 'Stage 1 · First 8 Letters', he: 'שלב 1 · 8 אותיות ראשונות', uz: { lat: '1-bosqich · Ilk 8 harf', cyr: '1-босқич · Илк 8 ҳарф' } },
    subtitle: { en: 'Read salom, non, olma, ona, ota, ism, limon, soat!', he: 'קוראים מיד: salom, non, olma, ona, ota, ism, limon, soat!', uz: { lat: 'Asosiy harflar', cyr: 'Асосий ҳарфлар' } }
  },
  {
    stage: 2,
    title: { en: 'Stage 2 · Everyday Core', he: 'שלב 2 · ליבת היומיום', uz: { lat: '2-bosqich · Asosiy harflar', cyr: '2-босқич · Асосий ҳарфлар' } },
    subtitle: { en: 'Unlocks men, sen, sut, dori, kitob, kerak, karta, bir, ikki!', he: 'פותח: men, sen, sut, dori, kitob, kerak, karta, bir, ikki!', uz: { lat: 'Kundalik harflar', cyr: 'Кундалик ҳарфлар' } }
  },
  {
    stage: 3,
    title: { en: 'Stage 3 · Unique Uzbek Sounds', he: 'שלב 3 · הצלילים המיוחדים של אוזבקית', uz: { lat: '3-bosqich · Oʻzbekcha maxsus tovushlar', cyr: '3-босқич · Ўзбекча махсус товушлар' } },
    subtitle: { en: 'Master Oʻ, Gʻ, Q, X, H, Sh, Ch — with Hebrew sound bridges!', he: 'שולטים ב-Oʻ, Gʻ, Q, X, H, Sh, Ch — עם דמיון ישיר לעברית (ח, ה, ר, ש, ק)!', uz: { lat: 'Maxsus harflar', cyr: 'Махсус ҳарфлар' } }
  },
  {
    stage: 4,
    title: { en: 'Stage 4 · Complete Alphabet', he: 'שלב 4 · השלמת האלפבית', uz: { lat: '4-bosqich · Toʻliq alifbo', cyr: '4-босқич · Тўлиқ алифбо' } },
    subtitle: { en: 'Master V, Z, P, G, F, J, Ng & ʼ to read any Uzbek sign or message!', he: 'משלימים את V, Z, P, G, F, J, Ng ו-ʼ כדי לקרוא כל מילה באוזבקית!', uz: { lat: 'Qolgan harflar', cyr: 'Қолган ҳарфлар' } }
  }
];

export const UZBEK_ALPHABET = [
  // ==================== STAGE 1: S, A, L, O, M, N, I, T ====================
  {
    id: 'uz_s', stage: 1, key: 's',
    lat: 'S s', latCap: 'S', cyr: 'С с', cyrCap: 'С',
    soundEn: 's (sun)', soundHe: 'ס (סוֹלוֹ)', ipa: '/s/',
    letterName: 'es',
    sampleWord: 'salom', sampleWordId: 'w_salom',
    ttsText: 'es',
    tip: {
      en: 'Always pronounced like "s" in "sun" — never like "z". Notice in Cyrillic it looks like "C"!',
      he: 'תמיד נהגה כמו ס׳ בעברית (למשל במילה salom — שלום!). שימו לב שבקירילית האות נראית כמו C.'
    },
    strokesLat: [[[72, 28], [58, 20], [38, 22], [30, 34], [38, 46], [62, 54], [72, 66], [62, 78], [40, 80], [28, 72]]],
    strokesCyr: [[[72, 28], [56, 20], [38, 25], [28, 42], [28, 58], [38, 75], [56, 80], [72, 72]]]
  },
  {
    id: 'uz_a', stage: 1, key: 'a',
    lat: 'A a', latCap: 'A', cyr: 'А а', cyrCap: 'А',
    soundEn: 'a (cat / father)', soundHe: 'אַ / אָ', ipa: '/æ~a/',
    letterName: 'a',
    sampleWord: 'ona', sampleWordId: 'w_ima',
    ttsText: 'a',
    tip: {
      en: 'A light, bright "a" (between "cat" and "father"). Same shape in both Latin and Cyrillic!',
      he: 'תנועת "אַ" קלילה וברורה (כמו פתח בעברית). זהה בצורתה בלטינית ובקירילית!'
    },
    strokesLat: [[[50, 20], [26, 80]], [[50, 20], [74, 80]], [[34, 58], [66, 58]]],
    strokesCyr: [[[50, 20], [26, 80]], [[50, 20], [74, 80]], [[34, 58], [66, 58]]]
  },
  {
    id: 'uz_l', stage: 1, key: 'l',
    lat: 'L l', latCap: 'L', cyr: 'Л л', cyrCap: 'Л',
    soundEn: 'l (lemon)', soundHe: 'ל (לִימוֹן)', ipa: '/l/',
    letterName: 'el',
    sampleWord: 'limon', sampleWordId: 'w_limon',
    ttsText: 'el',
    tip: {
      en: 'Clean "l" sound like "lemon". In Cyrillic, Л looks like a little peaked doorway.',
      he: 'צליל ל׳ רגיל ונקי (כמו במילה limon — לימון!). בקירילית האות נראית כמו שער מחודד: Л.'
    },
    strokesLat: [[[34, 20], [34, 80], [72, 80]]],
    strokesCyr: [[[26, 80], [36, 56], [44, 22], [68, 22], [68, 80]]]
  },
  {
    id: 'uz_o', stage: 1, key: 'o',
    lat: 'O o', latCap: 'O', cyr: 'О о', cyrCap: 'О',
    soundEn: 'aw (law / broad o)', soundHe: 'אוֹ פתוחה (כמו אָ/וֹ)', ipa: '/ɒ/',
    letterName: 'o',
    sampleWord: 'olma', sampleWordId: 'w_olma',
    ttsText: 'o',
    tip: {
      en: 'Important! Plain Uzbek "O" is an open "aw" sound (like British "hot" or "law"). That is why "salom" sounds slightly open, like "sa-lawm".',
      he: 'חשוב! האות O הרגילה באוזבקית נהגית כ־"אוֹ" פתוחה (בין קמץ לחולם, כמו "אולמה" = תפוח). בהמשך נכיר את Oʻ הסגורה יותר.'
    },
    strokesLat: [[[50, 20], [32, 26], [24, 50], [32, 74], [50, 80], [68, 74], [76, 50], [68, 26], [50, 20]]],
    strokesCyr: [[[50, 20], [32, 26], [24, 50], [32, 74], [50, 80], [68, 74], [76, 50], [68, 26], [50, 20]]]
  },
  {
    id: 'uz_m', stage: 1, key: 'm',
    lat: 'M m', latCap: 'M', cyr: 'М м', cyrCap: 'М',
    soundEn: 'm (mama)', soundHe: 'מ (מַיִם)', ipa: '/m/',
    letterName: 'em',
    sampleWord: 'ism', sampleWordId: 'w_name',
    ttsText: 'em',
    tip: {
      en: 'Standard "m" sound, identical in Latin and Cyrillic.',
      he: 'צליל מ׳ רגיל, זהה לחלוטין בלטינית ובקירילית.'
    },
    strokesLat: [[[24, 80], [24, 22]], [[24, 22], [50, 58], [76, 22]], [[76, 22], [76, 80]]],
    strokesCyr: [[[24, 80], [24, 22]], [[24, 22], [50, 58], [76, 22]], [[76, 22], [76, 80]]]
  },
  {
    id: 'uz_n', stage: 1, key: 'n',
    lat: 'N n', latCap: 'N', cyr: 'Н н', cyrCap: 'Н',
    soundEn: 'n (noon)', soundHe: 'נ (נֵר)', ipa: '/n/',
    letterName: 'en',
    sampleWord: 'non', sampleWordId: 'w_non',
    ttsText: 'en',
    tip: {
      en: 'Standard "n" sound (as in "non" = bread!). Watch out: in Cyrillic, Н looks like an English H!',
      he: 'צליל נ׳ רגיל (כמו במילה non = לחם). שימו לב: בקירילית האות נראית כמו H אנגלית (Н)!'
    },
    strokesLat: [[[28, 80], [28, 22]], [[28, 22], [72, 80]], [[72, 80], [72, 22]]],
    strokesCyr: [[[28, 22], [28, 80]], [[72, 22], [72, 80]], [[28, 50], [72, 50]]]
  },
  {
    id: 'uz_i', stage: 1, key: 'i',
    lat: 'I i', latCap: 'I', cyr: 'И и', cyrCap: 'И',
    soundEn: 'ee / i (machine)', soundHe: 'אִי (חִירִיק)', ipa: '/i/',
    letterName: 'i',
    sampleWord: 'ism', sampleWordId: 'w_name',
    ttsText: 'i',
    tip: {
      en: 'Pronounced "ee" / short "i" as in "ism" (name). In Cyrillic it looks like a backwards N (И).',
      he: 'תנועת חיריק "אִי" (כמו במילה ism = שֵׁם). בקירילית האות היא И.'
    },
    strokesLat: [[[50, 22], [50, 80]], [[36, 22], [64, 22]], [[36, 80], [64, 80]]],
    strokesCyr: [[[28, 22], [28, 80]], [[28, 80], [72, 22]], [[72, 22], [72, 80]]]
  },
  {
    id: 'uz_t', stage: 1, key: 't',
    lat: 'T t', latCap: 'T', cyr: 'Т т', cyrCap: 'Т',
    soundEn: 't (top)', soundHe: 'ת / ט', ipa: '/t/',
    letterName: 'te',
    sampleWord: 'ota', sampleWordId: 'w_aba',
    ttsText: 'te',
    tip: {
      en: 'Crisp "t" sound (as in "ota" = father). Identical in Latin and Cyrillic!',
      he: 'צליל ת׳/ט׳ ברור (כמו במילה ota = אבא). זהה בלטינית ובקירילית!'
    },
    strokesLat: [[[24, 22], [76, 22]], [[50, 22], [50, 80]]],
    strokesCyr: [[[24, 22], [76, 22]], [[50, 22], [50, 80]]]
  },

  // ==================== STAGE 2: E, U, R, B, K, D, Y ====================
  {
    id: 'uz_e', stage: 2, key: 'e',
    lat: 'E e', latCap: 'E', cyr: 'Э / Е', cyrCap: 'Э',
    soundEn: 'e (bet)', soundHe: 'אֶ (סֶגוֹל)', ipa: '/e/',
    letterName: 'e',
    sampleWord: 'men', sampleWordId: 'w_men',
    ttsText: 'e',
    tip: {
      en: 'Clean "eh" sound as in "men" (I). In Cyrillic, Э is used at the start of words and Е after consonants.',
      he: 'תנועת סגול/צירה "אֶ" (כמו במילה men = אני). בקירילית כותבים Э בתחילת מילה ו־Е באמצע.'
    },
    strokesLat: [[[68, 22], [30, 22], [30, 80], [68, 80]], [[30, 50], [60, 50]]],
    strokesCyr: [[[30, 26], [52, 20], [70, 32], [74, 50], [70, 68], [52, 80], [30, 74]], [[42, 50], [72, 50]]]
  },
  {
    id: 'uz_u', stage: 2, key: 'u',
    lat: 'U u', latCap: 'U', cyr: 'У у', cyrCap: 'У',
    soundEn: 'oo (moon)', soundHe: 'אוּ (שׁוּרוּק)', ipa: '/u/',
    letterName: 'u',
    sampleWord: 'sut', sampleWordId: 'w_milk',
    ttsText: 'u',
    tip: {
      en: 'Always "oo" as in "sut" (milk) or "bu" (this). In Cyrillic, У looks like a Y!',
      he: 'תמיד תנועת שורוק "אוּ" (כמו במילה sut = חלב). בקירילית האות נראית כמו Y (У)!'
    },
    strokesLat: [[[28, 22], [28, 62], [38, 77], [50, 80], [62, 77], [72, 62], [72, 22]]],
    strokesCyr: [[[26, 22], [50, 54]], [[74, 22], [44, 80], [30, 82]]]
  },
  {
    id: 'uz_r', stage: 2, key: 'r',
    lat: 'R r', latCap: 'R', cyr: 'Р р', cyrCap: 'Р',
    soundEn: 'rolled r (tap)', soundHe: 'ר׳ מתגלגלת (לשון)', ipa: '/r/',
    letterName: 'er',
    sampleWord: 'bir', sampleWordId: 'n_1',
    ttsText: 'er',
    tip: {
      en: 'Lightly rolled/tapped at the front of the tongue (like Spanish/Russian r). In Cyrillic it looks like P (Р)!',
      he: 'ר׳ קדמית מתגלגלת בקצה הלשון (שונה מה־ר׳ הגרונית הישראלית!). בקירילית האות נראית כמו P (Р).'
    },
    strokesLat: [[[30, 22], [30, 80]], [[30, 22], [60, 22], [70, 34], [60, 50], [30, 50]], [[48, 50], [72, 80]]],
    strokesCyr: [[[32, 22], [32, 80]], [[32, 22], [62, 22], [72, 36], [62, 52], [32, 52]]]
  },
  {
    id: 'uz_b', stage: 2, key: 'b',
    lat: 'B b', latCap: 'B', cyr: 'Б б', cyrCap: 'Б',
    soundEn: 'b (book)', soundHe: 'בּ (בַּיִת)', ipa: '/b/',
    letterName: 'be',
    sampleWord: 'banan', sampleWordId: 'w_banana',
    ttsText: 'be',
    tip: {
      en: 'Standard "b" sound (as in "bir" = one, "bor" = there is).',
      he: 'צליל בּ׳ דגושה (כמו במילה bir = אחד, bor = יש).'
    },
    strokesLat: [[[30, 22], [30, 80]], [[30, 22], [58, 22], [68, 34], [58, 48], [30, 48]], [[30, 48], [62, 48], [72, 64], [60, 80], [30, 80]]],
    strokesCyr: [[[70, 22], [30, 22], [30, 80]], [[30, 48], [62, 48], [72, 64], [60, 80], [30, 80]]]
  },
  {
    id: 'uz_k', stage: 2, key: 'k',
    lat: 'K k', latCap: 'K', cyr: 'К к', cyrCap: 'К',
    soundEn: 'k (key)', soundHe: 'כּ / ק (קַל)', ipa: '/k/',
    letterName: 'ka',
    sampleWord: 'kitob', sampleWordId: 'w_book',
    ttsText: 'ka',
    tip: {
      en: 'Front "k" sound like English "key" (as in "kitob" = book — cognate with Hebrew ktav!).',
      he: 'צליל כּ׳ קדמי ורך (כמו במילה kitob = ספר — קרובת משפחה של "כתב" בעברית!).'
    },
    strokesLat: [[[30, 22], [30, 80]], [[70, 22], [32, 52]], [[44, 44], [72, 80]]],
    strokesCyr: [[[30, 22], [30, 80]], [[70, 22], [32, 52]], [[44, 44], [72, 80]]]
  },
  {
    id: 'uz_d', stage: 2, key: 'd',
    lat: 'D d', latCap: 'D', cyr: 'Д д', cyrCap: 'Д',
    soundEn: 'd (door)', soundHe: 'ד (דֶּלֶת)', ipa: '/d/',
    letterName: 'de',
    sampleWord: 'dori', sampleWordId: 'w_medicine',
    ttsText: 'de',
    tip: {
      en: 'Standard "d" sound (as in "dori" = medicine).',
      he: 'צליל ד׳ רגיל (כמו במילה dori = תרופה).'
    },
    strokesLat: [[[30, 22], [30, 80]], [[30, 22], [56, 24], [72, 40], [72, 60], [56, 78], [30, 80]]],
    strokesCyr: [[[34, 70], [42, 24], [66, 24], [66, 70]], [[22, 70], [78, 70]], [[24, 70], [24, 84]], [[76, 70], [76, 84]]]
  },
  {
    id: 'uz_y', stage: 2, key: 'y',
    lat: 'Y y', latCap: 'Y', cyr: 'Й й', cyrCap: 'Й',
    soundEn: 'y (yes)', soundHe: 'י (יָם)', ipa: '/j/',
    letterName: 'ye',
    sampleWord: 'yaxshi', sampleWordId: 'w_good',
    ttsText: 'ye',
    tip: {
      en: 'Always a consonant "y" as in "yes" — never a vowel! (e.g. "yaxshi" = good, "choy" = tea).',
      he: 'תמיד עיצור י׳ (כמו "יוֹם") — אף פעם לא תנועה! למשל yaxshi = טוב, choy = תה.'
    },
    strokesLat: [[[26, 22], [50, 52]], [[74, 22], [50, 52], [50, 80]]],
    strokesCyr: [[[28, 30], [28, 80]], [[28, 80], [72, 30]], [[72, 30], [72, 80]], [[40, 18], [50, 24], [60, 18]]]
  },

  // ==================== STAGE 3: H, X, Q, Oʻ, Gʻ, Sh, Ch ====================
  {
    id: 'uz_h', stage: 3, key: 'h',
    lat: 'H h', latCap: 'H', cyr: 'Ҳ ҳ', cyrCap: 'Ҳ',
    soundEn: 'soft h (hello)', soundHe: 'ה (הַר)', ipa: '/h/',
    letterName: 'he',
    sampleWord: 'ha', sampleWordId: 'w_yes',
    ttsText: 'he',
    tip: {
      en: 'Soft, breathy "h" (like "hello" or Hebrew ה). Used in "ha" (yes) and "rahmat" (thank you).',
      he: 'ה׳ רכה ואוורירית — בדיוק כמו ה׳ בעברית! מופיעה במילים ha (כן) ו־rahmat (תודה).'
    },
    strokesLat: [[[28, 22], [28, 80]], [[72, 22], [72, 80]], [[28, 50], [72, 50]]],
    strokesCyr: [[[28, 22], [70, 76]], [[70, 22], [28, 76]], [[68, 76], [76, 86]]]
  },
  {
    id: 'uz_x', stage: 3, key: 'x',
    lat: 'X x', latCap: 'X', cyr: 'Х х', cyrCap: 'Х',
    soundEn: 'kh (Bach / chutzpah)', soundHe: 'ח / כ (חַם)', ipa: '/χ/',
    letterName: 'xe',
    sampleWord: 'xayr', sampleWordId: 'w_goodbye',
    ttsText: 'xe',
    tip: {
      en: 'NOT "ks"! Uzbek X is the throat "kh" sound — identical to Hebrew ח/כ (e.g. "xayr" = goodbye, "xat" = letter).',
      he: 'קלי קלות לדוברי עברית! האות X באוזבקית היא בדיוק ח׳ / כ׳ רפה בעברית (למשל xayr = להתראות, xat = מכתב).'
    },
    strokesLat: [[[26, 22], [74, 80]], [[74, 22], [26, 80]]],
    strokesCyr: [[[26, 22], [74, 80]], [[74, 22], [26, 80]]]
  },
  {
    id: 'uz_q', stage: 3, key: 'q',
    lat: 'Q q', latCap: 'Q', cyr: 'Қ қ', cyrCap: 'Қ',
    soundEn: 'deep k (back of throat)', soundHe: 'ק׳ עמוקה (גרונית)', ipa: '/q/',
    letterName: 'qe',
    sampleWord: 'qancha', sampleWordId: 'w_how_much',
    ttsText: 'qe',
    tip: {
      en: 'A deeper "k" pronounced further back in the throat (like Arabic qaf). Used in "qancha" (how much?) and "yoʻq" (no).',
      he: 'כמו ק׳ מסורתית עמוקה באחורי הגרון (בשונה מ־K הקדמית). מופיעה במילים qancha (כמה?) ו־yoʻq (לא).'
    },
    strokesLat: [[[50, 20], [30, 30], [26, 52], [34, 72], [50, 78], [68, 70], [74, 50], [66, 28], [50, 20]], [[56, 62], [78, 84]]],
    strokesCyr: [[[28, 22], [28, 80]], [[68, 22], [30, 52]], [[44, 44], [70, 76]], [[68, 76], [76, 86]]]
  },
  {
    id: 'uz_o_okina', stage: 3, key: 'oʻ',
    lat: 'Oʻ oʻ', latCap: 'Oʻ', cyr: 'Ў ў', cyrCap: 'Ў',
    soundEn: 'rounded o (go)', soundHe: 'אוֹ סגורה (חֹלָם)', ipa: '/o/',
    letterName: 'oʻ',
    sampleWord: 'yoʻq', sampleWordId: 'w_no',
    ttsText: 'oʻ',
    tip: {
      en: 'Rounded, closed "o" like English "go" (whereas plain "O" is open "aw"). Used in "yoʻq" (no), "doʻkon" (shop), "Oʻzbekiston"!',
      he: 'תנועת "אוֹ" סגורה ועגולה (כמו חולם מלא מדויק). בניגוד ל־O הרגילה הפתוחה. מופיעה ב־yoʻq (לא) ו־Oʻzbekiston!'
    },
    strokesLat: [[[42, 24], [24, 34], [20, 54], [28, 74], [44, 78], [60, 70], [64, 50], [56, 30], [42, 24]], [[78, 22], [72, 34]]],
    strokesCyr: [[[26, 30], [50, 58]], [[74, 30], [44, 82], [30, 84]], [[38, 16], [50, 22], [62, 16]]]
  },
  {
    id: 'uz_g_okina', stage: 3, key: 'gʻ',
    lat: 'Gʻ gʻ', latCap: 'Gʻ', cyr: 'Ғ ғ', cyrCap: 'Ғ',
    soundEn: 'voiced gh (French r)', soundHe: 'ר׳ ישראלית (או ע׳/ע׳ין)', ipa: '/ʁ/',
    letterName: 'gʻe',
    sampleWord: 'ogʻriq', sampleWordId: 'w_pain',
    ttsText: 'gʻe',
    tip: {
      en: 'Voiced throat friction — almost identical to Modern Israeli Hebrew ר (resh) or French R! Used in "ogʻriq" (pain).',
      he: 'טריק מדהים לדוברי עברית: Gʻ נשמעת כמעט זהה ל־ר׳ הישראלית המודרנית שלנו! (למשל ogʻriq = כאב).'
    },
    strokesLat: [[[62, 30], [48, 22], [30, 30], [22, 52], [30, 74], [48, 80], [62, 72], [62, 54], [46, 54]], [[78, 22], [72, 34]]],
    strokesCyr: [[[34, 80], [34, 24], [72, 24]], [[24, 52], [62, 52]]]
  },
  {
    id: 'uz_sh', stage: 3, key: 'sh',
    lat: 'Sh sh', latCap: 'Sh', cyr: 'Ш ш', cyrCap: 'Ш',
    soundEn: 'sh (shop)', soundHe: 'שׁ (שָׁלוֹם)', ipa: '/ʃ/',
    letterName: 'she',
    sampleWord: 'shakar', sampleWordId: 'w_sugar',
    ttsText: 'she',
    tip: {
      en: 'Always "sh" as in "shakar" (sugar — cognate with Hebrew sukar!) and "yaxshi" (good). Cyrillic Ш looks just like Hebrew ש!',
      he: 'בדיוק כמו שׁ׳ בעברית (למשל shakar = סוכר, yaxshi = טוב). ובונוס: בקירילית Ш אפילו נראית בדיוק כמו ש׳!'
    },
    strokesLat: [[[44, 30], [32, 24], [20, 32], [28, 46], [42, 58], [32, 76], [18, 72]], [[56, 22], [56, 80]], [[56, 50], [72, 46], [80, 58], [80, 80]]],
    strokesCyr: [[[24, 24], [24, 78]], [[50, 24], [50, 78]], [[76, 24], [76, 78]], [[24, 78], [76, 78]]]
  },
  {
    id: 'uz_ch', stage: 3, key: 'ch',
    lat: 'Ch ch', latCap: 'Ch', cyr: 'Ч ч', cyrCap: 'Ч',
    soundEn: 'ch (chai / chair)', soundHe: 'צ׳ (צִ׳יפְּס)', ipa: '/tʃ/',
    letterName: 'che',
    sampleWord: 'choy', sampleWordId: 'w_tea',
    ttsText: 'che',
    tip: {
      en: 'Crisp "ch" as in "choy" (tea) and "qancha" (how much?). Cyrillic Ч looks like an upside-down chair.',
      he: 'צליל צ׳ כמו במילה choy (תה) או qancha (כמה?). בקירילית האות היא Ч.'
    },
    strokesLat: [[[44, 28], [30, 24], [18, 38], [18, 62], [30, 76], [44, 72]], [[56, 22], [56, 80]], [[56, 50], [72, 46], [80, 58], [80, 80]]],
    strokesCyr: [[[28, 22], [28, 48], [40, 56], [70, 56]], [[70, 22], [70, 80]]]
  },

  // ==================== STAGE 4: V, Z, P, G, F, J, Ng, ʼ ====================
  {
    id: 'uz_v', stage: 4, key: 'v',
    lat: 'V v', latCap: 'V', cyr: 'В в', cyrCap: 'В',
    soundEn: 'v / w (water)', soundHe: 'ו / ב (וֶרֶד)', ipa: '/v~w/',
    letterName: 've',
    sampleWord: 'suv', sampleWordId: 'w_water',
    ttsText: 've',
    tip: {
      en: 'Soft "v" (sometimes slightly lip-rounded like "w", as in "suv" = water, "sovun" = soap). In Cyrillic В looks like B!',
      he: 'צליל ו׳/ב׳ רפה (למשל suv = מים, sovun = סבון). שימו לב: בקירילית האות В נראית כמו B!'
    },
    strokesLat: [[[24, 22], [50, 80]], [[76, 22], [50, 80]]],
    strokesCyr: [[[30, 22], [30, 80]], [[30, 22], [58, 22], [68, 34], [58, 48], [30, 48]], [[30, 48], [62, 48], [72, 64], [60, 80], [30, 80]]]
  },
  {
    id: 'uz_z', stage: 4, key: 'z',
    lat: 'Z z', latCap: 'Z', cyr: 'З з', cyrCap: 'З',
    soundEn: 'z (zoo)', soundHe: 'ז (זְמַן)', ipa: '/z/',
    letterName: 'ze',
    sampleWord: 'tuz', sampleWordId: 'w_salt',
    ttsText: 'ze',
    tip: {
      en: 'Standard "z" sound (as in "siz" = polite you, "tuz" = salt). In Cyrillic З looks like the number 3.',
      he: 'צליל ז׳ רגיל (כמו siz = את/אתה בנימוס, tuz = מלח). בקירילית З נראית כמו הספרה 3.'
    },
    strokesLat: [[[26, 24], [74, 24], [26, 78], [74, 78]]],
    strokesCyr: [[[30, 28], [48, 20], [68, 30], [64, 44], [46, 50]], [[46, 50], [68, 56], [72, 70], [52, 80], [30, 74]]]
  },
  {
    id: 'uz_p', stage: 4, key: 'p',
    lat: 'P p', latCap: 'P', cyr: 'П п', cyrCap: 'П',
    soundEn: 'p (post)', soundHe: 'פּ (פֹּה)', ipa: '/p/',
    letterName: 'pe',
    sampleWord: 'pochta', sampleWordId: 'w_post',
    ttsText: 'pe',
    tip: {
      en: 'Standard "p" sound (as in "pochta" = post office, "pul" = money). In Cyrillic П looks like a doorway.',
      he: 'צליל פּ׳ דגושה (כמו pochta = דואר, pul = כסף). בקירילית П נראית כמו ח׳.'
    },
    strokesLat: [[[32, 22], [32, 80]], [[32, 22], [62, 22], [72, 36], [62, 52], [32, 52]]],
    strokesCyr: [[[28, 80], [28, 24], [72, 24], [72, 80]]]
  },
  {
    id: 'uz_g', stage: 4, key: 'g',
    lat: 'G g', latCap: 'G', cyr: 'Г г', cyrCap: 'Г',
    soundEn: 'hard g (go)', soundHe: 'ג (גַּן)', ipa: '/ɡ/',
    letterName: 'ge',
    sampleWord: 'bugun', sampleWordId: 'w_today',
    ttsText: 'ge',
    tip: {
      en: 'Always hard "g" as in "go" (e.g. "menga" = to me, "goʻsht" = meat). Unlike Gʻ, there is no apostrophe!',
      he: 'תמיד ג׳ רגילה (כמו menga = לי). בלי אפוסטרוף — בניגוד ל־Gʻ.'
    },
    strokesLat: [[[70, 30], [54, 20], [34, 28], [24, 50], [34, 74], [54, 80], [72, 72], [72, 52], [52, 52]]],
    strokesCyr: [[[34, 80], [34, 24], [72, 24]]]
  },
  {
    id: 'uz_f', stage: 4, key: 'f',
    lat: 'F f', latCap: 'F', cyr: 'Ф ф', cyrCap: 'Ф',
    soundEn: 'f (phone)', soundHe: 'פ (פֶּלָאפוֹן)', ipa: '/f/',
    letterName: 'ef',
    sampleWord: 'telefon', sampleWordId: 'w_phone',
    ttsText: 'ef',
    tip: {
      en: 'Standard "f" sound (as in "telefon", "kofe").',
      he: 'צליל פ׳ רפה (כמו telefon = טלפון).'
    },
    strokesLat: [[[70, 22], [32, 22], [32, 80]], [[32, 50], [62, 50]]],
    strokesCyr: [[[50, 18], [50, 82]], [[50, 30], [28, 36], [24, 50], [30, 64], [50, 70], [70, 64], [76, 50], [70, 36], [50, 30]]]
  },
  {
    id: 'uz_j', stage: 4, key: 'j',
    lat: 'J j', latCap: 'J', cyr: 'Ж ж', cyrCap: 'Ж',
    soundEn: 'j (jam)', soundHe: 'ג׳ (ג׳וּס)', ipa: '/dʒ/',
    letterName: 'je',
    sampleWord: 'joʻnatma', sampleWordId: 'w_package',
    ttsText: 'je',
    tip: {
      en: 'Usually pronounced "j" as in "jam" (e.g. "joʻnatma" = package, "juda" = very).',
      he: 'נהגה ג׳ כמו ב"ג׳ינס" (למשל joʻnatma = חבילה, juda = מאוד).'
    },
    strokesLat: [[[62, 22], [62, 64], [52, 78], [36, 78], [26, 68]]],
    strokesCyr: [[[50, 20], [50, 80]], [[24, 24], [76, 76]], [[76, 24], [24, 76]]]
  },
  {
    id: 'uz_ng', stage: 4, key: 'ng',
    lat: 'Ng ng', latCap: 'Ng', cyr: 'Нг нг', cyrCap: 'Нг',
    soundEn: 'ng (sing)', soundHe: 'נג מאונפף (כמו sing)', ipa: '/ŋ/',
    letterName: 'eng',
    sampleWord: 'xayrli tong', sampleWordId: 'p_good_morning',
    ttsText: 'eng',
    tip: {
      en: 'A single nasal sound like "ng" in "sing" — heard constantly in "mening" (my) and "ismingiz" (your name)!',
      he: 'צליל נג מאונפף אחד (כמו בסוף המילה האנגלית sing). מופיע המון בסיומות שייכות כמו mening (שלי) ו־ismingiz (שמך).'
    },
    strokesLat: [[[18, 76], [18, 26]], [[18, 26], [44, 76]], [[44, 76], [44, 26]], [[80, 44], [68, 38], [56, 48], [58, 66], [70, 72], [80, 62], [80, 44], [80, 82], [66, 88], [56, 84]]],
    strokesCyr: [[[18, 26], [18, 76]], [[44, 26], [44, 76]], [[18, 50], [44, 50]], [[58, 76], [58, 26], [84, 26]]]
  },
  {
    id: 'uz_tutuq', stage: 4, key: 'ʼ',
    lat: 'ʼ (Tutuq)', latCap: 'ʼ', cyr: 'ъ', cyrCap: 'ъ',
    soundEn: 'brief pause', soundHe: 'עצירה קלה (כמו א׳)', ipa: '/ʔ/',
    letterName: 'tutuq belgisi',
    sampleWord: 'maʼlumot',
    ttsText: 'tutuq belgisi',
    tip: {
      en: 'The "tutuq belgisi" (glottal stop) makes a brief pause or lengthens the preceding vowel, just like Hebrew alef (א) inside a word.',
      he: 'סימן עצירה קצר (טוטוק) — דומה לעצירה של א׳ באמצע מילה בעברית (למשל maʼlumot = מידע).'
    },
    strokesLat: [[[54, 22], [46, 44]]],
    strokesCyr: [[[26, 26], [42, 26], [42, 76]], [[42, 52], [66, 52], [74, 64], [64, 76], [42, 76]]]
  }
];

export function getUzbekLetterById(id) {
  return UZBEK_ALPHABET.find((l) => l.id === id);
}
