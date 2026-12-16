/**
 * Extended Units 7–16 (40 new lessons per direction: 30 scenario/grammar lessons + 10 Mini-Dialogue Stories)
 * taking learners from survival basics to solid A1–A2 everyday conversation in Israel & Uzbekistan!
 */

export const COURSE_SECTIONS = [
  {
    id: 'sec_1',
    startUnit: 0,
    endUnit: 5,
    title: {
      en: 'Section 1 · Foundations & Essentials',
      he: 'חלק 1 · יסודות והישרדות יומיומית',
      uz: { lat: '1-qism · Asoslar va kundalik zaruratlar', cyr: '1-қисм · Асослар ва кундалик заруратлар' }
    },
    subtitle: {
      en: 'Full alphabet, numbers, greetings, supermarket, pharmacy & post office',
      he: 'אלפבית מלא, מספרים, ברכות, סופרמרקט, בית מרקחת ודואר',
      uz: { lat: 'Toʻliq alifbo, raqamlar, salomlashish, supermarket, dorixona va pochta', cyr: 'Тўлиқ алифбо, рақамлар, саломлашиш, супермаркет, дорихона ва почта' }
    }
  },
  {
    id: 'sec_2',
    startUnit: 6,
    endUnit: 11,
    title: {
      en: 'Section 2 · Daily Life in Israel',
      he: 'חלק 2 · חיי יומיום בישראל',
      uz: { lat: '2-qism · Isroilda kundalik hayot', cyr: '2-қисм · Исроилда кундалик ҳаёт' }
    },
    subtitle: {
      en: 'Scheduling, buses & directions, cafés, home life, family & work',
      he: 'זמנים ופגישות, תחבורה והכוונה, אוכל וקפה, בית, משפחה ועבודה',
      uz: { lat: 'Vaqt va rejalar, avtobus va yoʻl, ovqat, uy, oila va ish', cyr: 'Вақт ва режалар, автобус ва йўл, овқат, уй, оила ва иш' }
    }
  },
  {
    id: 'sec_3',
    startUnit: 12,
    endUnit: 15,
    title: {
      en: 'Section 3 · Real Conversations & Fluency',
      he: 'חלק 3 · שיחות אמיתיות ודקדוק מתקדם',
      uz: { lat: '3-qism · Erkin suhbat va zamonlar', cyr: '3-қисм · Эркин суҳбат ва замонлар' }
    },
    subtitle: {
      en: 'Clinic visits, descriptions & weather, past/present/future verbs, questions & bank',
      he: 'קופת חולים, תיאורים ומזג אוויר, פעלים בזמנים שונים, שאלות ובנק',
      uz: { lat: 'Shifokor, sifatlar va ob-havo, oʻtgan/kelasi zamon, savollar va bank', cyr: 'Шифокор, сифатлар ва об-ҳаво, ўтган/келаси замон, саволлар ва банк' }
    }
  }
];

function makeSharedUnits(prefix) {
  const isHe = prefix === 'he';
  const id = (u, l) => `${prefix}_l${u}_${l}`;
  const uid = (u) => `${prefix}_u${u}`;

  return [
    // ==================== UNIT 7: TIME, DAYS & SCHEDULING ====================
    {
      id: uid(7), index: 6, theme: 'teal', icon: 'clock',
      title: {
        en: 'Time, Days & Scheduling',
        he: 'זמן, ימים וקביעת פגישה',
        uz: { lat: 'Vaqt, kunlar va uchrashuv', cyr: 'Вақт, кунлар ва учрашув' }
      },
      desc: {
        en: 'All 7 days of the week, clock times, and making plans with friends.',
        he: 'כל 7 ימות השבוע, שעות ותיאום פגישות וזמנים.',
        uz: { lat: 'Haftaning barcha 7 kuni, soat aytish va uchrashuv belgilash.', cyr: 'Ҳафтанинг барча 7 куни, соат айтиш ва учрашув белгилаш.' }
      },
      grammar: [
        {
          title: isHe
            ? { en: 'Israel’s Work Week Starts on Sunday (Yom Rishon)!', uz: { lat: 'Isroilda hafta Yakshanbadan (יום ראשון) boshlanadi!', cyr: 'Исроилда ҳафта Якшанбадан (יום ראשון) бошланади!' } }
            : { en: 'Days of the Week & Suffix "-da" for "on/at"', he: 'ימות השבוע באוזבקית וסיומת "-da" לזמן' },
          body: isHe
            ? {
                en: 'Hebrew days are literally numbered from 1 to 6 plus Shabbat: Yom Rishon (Sun), Sheni (Mon), Shlishi (Tue), Revi’i (Wed), Chamishi (Thu), Shishi (Fri), Shabbat (Sat)!',
                uz: { lat: 'Ibroniychada kunlar 1 dan 6 gacha sanaladi: יום ראשון (1 — Yakshanba), שני (2 — Dushanba)... va שבת (Shanba — dam olish kuni)!', cyr: 'Ибронийчада кунлар 1 дан 6 гача саналади: יום ראשון (1 — Якшанба), שני (2 — Душанба)... ва שבת (Шанба — дам олиш куни)!' }
              }
            : {
                en: 'Uzbek days count up from Shanba (Shabbat!): Yakshanba (Sun = 1), Dushanba (Mon = 2), Seshanba (Tue = 3), Chorshanba (Wed = 4), Payshanba (Thu = 5), Juma (Fri), Shanba (Sat). Add "-da" for "at/in" (soat oʻnda = at 10, besh daqiqada = in 5 minutes)!',
                he: 'ימות השבוע באוזבקית בנויים סביב "שבת" (Shanba): Yakshanba (ראשון), Dushanba (שני), Seshanba (שלישי)... ועם הסיומת "-da" אומרים "בשעה / בעוד": soat oʻnda (בשעה עשר), besh daqiqada (בעוד 5 דקות)!'
              },
          examples: ['w_sunday', 'w_saturday', 'p_five_minutes']
        }
      ],
      lessons: [
        {
          id: id(7, 1), type: 'scenario',
          title: { en: 'Days of the Week', he: 'ימות השבוע', uz: { lat: 'Hafta kunlari', cyr: 'Ҳафта кунлари' } },
          subtitle: { en: 'Sunday through Saturday', he: 'מיום ראשון עד שבת', uz: { lat: 'Yakshanbadan Shanbagacha', cyr: 'Якшанбадан Шанбагача' } },
          words: ['w_sunday', 'w_monday', 'w_tuesday', 'w_wednesday', 'w_thursday', 'w_friday', 'w_saturday'],
          sentences: ['p_see_you_tomorrow']
        },
        {
          id: id(7, 2), type: 'scenario',
          title: { en: 'Today, Tomorrow & Units of Time', he: 'היום, מחר ויחידות זמן', uz: { lat: 'Bugun, ertaga va vaqt birliklari', cyr: 'Бугун, эртага ва вақт бирликлари' } },
          subtitle: { en: 'Yesterday, now, later, minute, week, month, year', he: 'אתמול, עכשיו, אחר כך, דקה, שבוע, חודש, שנה', uz: { lat: 'Kecha, hozir, keyinroq, daqiqa, hafta, oy, yil', cyr: 'Кеча, ҳозир, кейинроқ, дақиқа, ҳафта, ой, йил' } },
          words: ['w_tomorrow', 'w_yesterday', 'w_now', 'w_later', 'w_day', 'w_night', 'w_week', 'w_month', 'w_year', 'w_minute'],
          sentences: ['p_what_time', 'p_five_minutes']
        },
        {
          id: id(7, 3), type: 'scenario',
          title: { en: 'Making Plans & Being on Time', he: 'קביעת פגישות וזמנים', uz: { lat: 'Reja tuzish va vaqtni soʻrash', cyr: 'Режа тузиш ва вақтни сўраш' } },
          subtitle: { en: 'When? Early, late, always · Do you have time?', he: 'מתי? מוקדם, מאוחר, תמיד · יש לך זמן?', uz: { lat: 'Qachon? Erta, kech · Vaqtingiz bormi?', cyr: 'Қачон? Эрта, кеч · Вақтингиз борми?' } },
          words: ['w_time', 'w_when', 'w_early', 'w_late', 'w_always', 'p_what_time', 'p_when_meet', 'p_do_you_have_time'],
          sentences: ['p_when_meet', 'p_see_you_tomorrow', 'p_do_you_have_time', 'p_five_minutes']
        },
        {
          id: id(7, 4), type: 'dialogue', dialogueId: 'dlg_time',
          title: { en: 'Story: Making Plans for Tomorrow', he: 'שיחה: קובעים להיפגש מחר', uz: { lat: 'Suhbat: Ertaga uchrashish', cyr: 'Суҳбат: Эртага учрашиш' } },
          subtitle: { en: 'Listen & answer questions on a real conversation', he: 'האזינו לשיחה אמיתית וענו על שאלות', uz: { lat: 'Jonli suhbatni tinglang va savollarga javob bering', cyr: 'Жонли суҳбатни тингланг ва саволларга жавоб беринг' } }
        }
      ]
    },

    // ==================== UNIT 8: BUS, TRAIN & DIRECTIONS ====================
    {
      id: uid(8), index: 7, theme: 'cobalt', icon: 'bus',
      title: {
        en: 'Bus, Train & Directions',
        he: 'אוטובוס, רכבת והוראות דרך',
        uz: { lat: 'Avtobus, poyezd va yoʻnalishlar', cyr: 'Автобус, поезд ва йўналишлар' }
      },
      desc: {
        en: 'Navigate buses, trains, Rav-Kav cards, and street directions across Israel.',
        he: 'התמצאות באוטובוס, רכבת, רב-קו וכיוונים ברחוב.',
        uz: { lat: 'Isroilda avtobus, poyezd, Rav-Kav kartasi va koʻchada yoʻl soʻrash.', cyr: 'Исроилда автобус, поезд, Рав-Кав картаси ва кўчада йўл сўраш.' }
      },
      grammar: [
        {
          title: isHe
            ? { en: 'Construct Nouns (Smichut): "Tachanat ha-otobus"', uz: { lat: 'Soʻz birikmalari: "תַּחֲנַת הָאוֹטוֹבּוּס" (avtobus bekati)', cyr: 'Сўз бирикмалари: "תַּחֲנַת הָאוֹטוֹבּוּס" (автобус бекати)' } }
            : { en: 'Yes/No Questions with "-mi?" & Directions "-ga"', he: 'שאלות כן/לא באוזבקית עם "-mi?" וכיוון עם "-ga"' },
          body: isHe
            ? {
                en: 'When two Hebrew nouns join ("bus stop"), the first word ending in -a (תחנה tachana) turns into -at (תחנת tachanat): tachanat ha-otobus = the bus stop!',
                uz: { lat: 'Ibroniychada ikki ot qoʻshilganda birinchi soʻzdagi "-a" (תַּחֲנָה) "-at" ga aylanadi: תַּחֲנַת הָאוֹטוֹבּוּס (taxanat ha-otobus — avtobus bekati)!', cyr: 'Ибронийчада икки от қўшилганда биринчи сўздаги "-а" (תַּחֲנָה) "-ат" га айланади: תַּחֲנַת הָאוֹטוֹבּוּס (таханат ҳа-отобус — автобус бекати)!' }
              }
            : {
                en: 'Turn ANY Uzbek statement into a yes/no question simply by attaching "-mi" to the end! "Uzoq" (far) → "Uzoqmi?" (Is it far?). "Boradi" (goes) → "Boradimi?" (Does it go?).',
                he: 'כדי להפוך כל משפט אוזבקי לשאלת כן/לא, פשוט מצמידים "-mi" לסוף המילה האחרונה! Uzoq (רחוק) ← Uzoqmi? (רחוק?). Boradi (נוסע) ← Boradimi? (האם זה נוסע?).'
              },
          examples: ['p_is_it_far', 'p_where_bus_stop', 'p_bus_to_center']
        }
      ],
      lessons: [
        {
          id: id(8, 1), type: 'scenario',
          title: { en: 'Public Transit Essentials', he: 'תחבורה ציבורית ורב-קו', uz: { lat: 'Jamoat transporti va Rav-Kav', cyr: 'Жамоат транспорти ва Рав-Кав' } },
          subtitle: { en: 'Bus, train, station, taxi, ticket, Rav-Kav', he: 'אוטובוס, רכבת, תחנה, מונית, כרטיס, רב-קו', uz: { lat: 'Avtobus, poyezd, bekat, taksi, chipta, Rav-Kav', cyr: 'Автобус, поезд, бекат, такси, чипта, Рав-Кав' } },
          words: ['w_bus', 'w_train', 'w_station', 'w_taxi', 'w_ticket', 'w_ravkav', 'w_car'],
          sentences: ['p_where_bus_stop', 'p_charge_ravkav']
        },
        {
          id: id(8, 2), type: 'scenario',
          title: { en: 'Directions & Distance', he: 'כיוונים ומרחקים', uz: { lat: 'Yoʻnalishlar va masofa', cyr: 'Йўналишлар ва масофа' } },
          subtitle: { en: 'Right, left, straight, here, near, far, street, city', he: 'ימינה, שמאלה, ישר, פה, קרוב, רחוק, רחוב, עיר', uz: { lat: 'Oʻngga, chapga, toʻgʻriga, yaqin, uzoq, koʻcha', cyr: 'Ўнгга, чапга, тўғрига, яқин, узоқ, кўча' } },
          words: ['w_right', 'w_left', 'w_straight', 'w_here', 'w_near', 'w_far', 'w_street', 'w_city', 'w_road'],
          sentences: ['p_turn_right', 'p_is_it_far']
        },
        {
          id: id(8, 3), type: 'scenario',
          title: { en: 'Riding the Bus in Israel', he: 'שאלות בנסיעה באוטובוס', uz: { lat: 'Avtobusda yoʻl soʻrash', cyr: 'Автобусда йўл сўраш' } },
          subtitle: { en: 'Does this bus go to...? I am getting off here', he: 'האוטובוס מגיע ל...? אני יורד פה · להטעין רב-קו', uz: { lat: 'Markazga boradimi? Shu bekatda tushaman', cyr: 'Марказга борадими? Шу бекатда тушаман' } },
          words: ['p_where_bus_stop', 'p_bus_to_center', 'p_get_off_here', 'p_turn_right', 'p_is_it_far', 'p_charge_ravkav'],
          sentences: ['p_bus_to_center', 'p_get_off_here', 'p_turn_right', 'p_charge_ravkav']
        },
        {
          id: id(8, 4), type: 'dialogue', dialogueId: 'dlg_transit',
          title: { en: 'Story: Finding the Right Bus', he: 'שיחה: מוצאים את האוטובוס הנכון', uz: { lat: 'Suhbat: Toʻgʻri avtobusni topish', cyr: 'Суҳбат: Тўғри автобусни топиш' } },
          subtitle: { en: 'Directions & bus stops in action', he: 'תרגול הבנת הנשמע על תחבורה וכיוונים', uz: { lat: 'Yoʻnalish va bekat haqida jonli suhbat', cyr: 'Йўналиш ва бекат ҳақида жонли суҳбат' } }
        }
      ]
    },

    // ==================== UNIT 9: FOOD, CAFÉ & EATING TOGETHER ====================
    {
      id: uid(9), index: 8, theme: 'terracotta', icon: 'coffee',
      title: {
        en: 'Food, Café & Eating Together',
        he: 'אוכל, בית קפה וארוחות',
        uz: { lat: 'Ovqat, kafe va restoran', cyr: 'Овқат, кафе ва ресторан' }
      },
      desc: {
        en: 'Order drinks and meals, talk about flavors, and enjoy coffee with friends.',
        he: 'להזמין קפה ואוכל, לתאר טעמים ולארח חברים.',
        uz: { lat: 'Kafeda buyurtma berish, taʼmlarni aytish va birga ovqatlanish.', cyr: 'Кафеда буюртма бериш, таъмларни айтиш ва бирга овқатланиш.' }
      },
      grammar: [
        {
          title: isHe
            ? { en: 'Saying "Without..." = "Bli..." & Polite "Efshar...?"', uz: { lat: '"...siz" = "בְּלִי" (bli) va muloyim "אֶפְשָׁר" (efshar?)', cyr: '"...сиз" = "בְּלִי" (бли) ва мулойим "אֶפְשָׁר" (эфшар?)' } }
            : { en: 'Suffix "-siz" = "Without" (Shakarsiz = Sugar-free!)', he: 'סיומת "-siz" = "בלי" (למשל shakarsiz = בלי סוכר!)' },
          body: isHe
            ? {
                en: 'Put "בְּלִי" (bli) before any ingredient for "without" (bli sukar = without sugar). Start requests with "אֶפְשָׁר...?" (May I have...?) — it is the most natural Israeli way to order!',
                uz: { lat: 'Oʻzbekcha "-siz" oʻrniga soʻz OLDIGA "בְּלִי" (bli) qoʻyiladi: בְּלִי סֻכָּר (shakarsiz)! Kafeda "אֶפְשָׁר...?" (Mumkinmi?) deyish eng tabiiy usul!', cyr: 'Ўзбекча "-сиз" ўрнига сўз ОЛДИГА "בְּלִי" (бли) қўйилади: בְּלִי סֻכָּר (шакарсиз)! Кафеда "אֶפְשָׁר...?" (Мумкинми?) дейиш энг табиий усул!' }
              }
            : {
                en: 'Attach "-siz" to ANY noun to mean "without": shakar → shakarsiz (without sugar), tuz → tuzsiz (without salt), sut → sutsiz (without milk)!',
                he: 'מצמידים "-siz" לכל שם עצם כדי לומר "בלי": shakar ← shakarsiz (בלי סוכר), tuz ← tuzsiz (בלי מלח), sut ← sutsiz (בלי חלב). קליל ושימושי!'
              },
          examples: ['p_without_sugar', 'p_bill_please', 'p_very_tasty']
        }
      ],
      lessons: [
        {
          id: id(9, 1), type: 'scenario',
          title: { en: 'Meals, Drinks & Dishes', he: 'ארוחות, שתייה ומנות', uz: { lat: 'Taomlar va ichimliklar', cyr: 'Таомлар ва ичимликлар' } },
          subtitle: { en: 'Breakfast, lunch, dinner, coffee, juice, meat, chicken, rice, salad', he: 'ארוחות, קפה, מיץ, בשר, עוף, דג, אורז, סלט, מרק', uz: { lat: 'Nonushta, tushlik, qahva, sharbat, goʻsht, tovuq, guruch, salat', cyr: 'Нонушта, тушлик, қаҳва, шарбат, гўшт, товуқ, гуруч, салат' } },
          words: ['w_food', 'w_breakfast', 'w_lunch', 'w_dinner', 'w_coffee', 'w_juice', 'w_meat', 'w_chicken', 'w_fish', 'w_rice', 'w_salad', 'w_soup'],
          sentences: ['p_want_coffee', 'p_very_tasty']
        },
        {
          id: id(9, 2), type: 'scenario',
          title: { en: 'Flavors & Ordering', he: 'טעמים, כשרות ותפריט', uz: { lat: 'Taʼmlar va buyurtma', cyr: 'Таъмлар ва буюртма' } },
          subtitle: { en: 'Delicious, hot, cold, sweet, spicy, kosher, menu, bill', he: 'טעים, חם, קר, מתוק, חריף, כשר, תפריט, חשבון', uz: { lat: 'Mazali, issiq, sovuq, shirin, achchiq, koser, menyu, hisob', cyr: 'Мазали, иссиқ, совуқ, ширин, аччиқ, косер, меню, ҳисоб' } },
          words: ['w_delicious', 'w_hot', 'w_cold', 'w_sweet', 'w_spicy', 'w_kosher', 'w_menu', 'w_bill'],
          sentences: ['p_without_sugar', 'p_bill_please']
        },
        {
          id: id(9, 3), type: 'scenario',
          title: { en: 'At the Café Together', he: 'בבית הקפה עם חברים', uz: { lat: 'Kafeda doʻstlar bilan', cyr: 'Кафеда дўстлар билан' } },
          subtitle: { en: 'Coffee or tea? Very tasty! Enjoy your meal! Bill please', he: 'רוצה קפה או תה? טעים מאוד! בתיאבון! חשבון בבקשה', uz: { lat: 'Qahva ichasizmi? Juda mazali! Yoqimli ishtaha!', cyr: 'Қаҳва ичасизми? Жуда мазали! Ёқимли иштаҳа!' } },
          words: ['p_want_coffee', 'p_very_tasty', 'p_bill_please', 'p_without_sugar', 'p_bon_appetit'],
          sentences: ['p_want_coffee', 'p_very_tasty', 'p_bill_please', 'p_without_sugar']
        },
        {
          id: id(9, 4), type: 'dialogue', dialogueId: 'dlg_food',
          title: { en: 'Story: Coffee & Lunch Together', he: 'שיחה: קפה וארוחת צהריים יחד', uz: { lat: 'Suhbat: Birga qahva va tushlik', cyr: 'Суҳбат: Бирга қаҳва ва тушлик' } },
          subtitle: { en: 'Order at a café & ask for the bill', he: 'מזמינים שתייה ואוכל בבית קפה', uz: { lat: 'Kafeda buyurtma berish suhbati', cyr: 'Кафеда буюртма бериш суҳбати' } }
        }
      ]
    },

    // ==================== UNIT 10: AT HOME & EVERYDAY OBJECTS ====================
    {
      id: uid(10), index: 9, theme: 'gold', icon: 'home',
      title: {
        en: 'At Home & Everyday Objects',
        he: 'בבית וחפצים יומיומיים',
        uz: { lat: 'Uyda va kundalik buyumlar', cyr: 'Уйда ва кундалик буюмлар' }
      },
      desc: {
        en: 'Rooms, furniture, keys, air conditioning, and practical home requests.',
        he: 'חדרים, ריהוט, מפתח, מזגן ובקשות שימושיות בבית.',
        uz: { lat: 'Xonalar, mebel, kalit, konditsioner va uydagi kundalik iboralar.', cyr: 'Хоналар, мебел, калит, кондиционер ва уйдаги кундалик иборалар.' }
      },
      grammar: [
        {
          title: isHe
            ? { en: 'Direct Object Marker "אֶת הַ..." (et ha-)', uz: { lat: 'Aniq toʻldiruvchi "אֶת הַ..." (oʻzbekcha "-ni"!)', cyr: 'Аниқ тўлдирувчи "אֶת הַ..." (ўзбекча "-ни"!)' } }
            : { en: 'Direct Object Suffix "-ni" (Eshikni oching!)', he: 'סיומת "-ni" = "את ה..." בעברית!' },
          body: isHe
            ? {
                en: 'Whenever you act on a SPECIFIC thing ("open THE door"), Hebrew puts "אֶת" (et) right before "הַ..." — it corresponds 1-to-1 with Uzbek "-ni" (eshikni = את הדלת)!',
                uz: { lat: 'Oʻzbekcha "-ni" (eshikni oching) ibroniychada "אֶת הַ..." (et ha-...) boʻladi: תִּפְתַּח אֶת הַדֶּלֶת (eshikni oching), תִּסְגֹּר אֶת הַחַלּוֹן (derazani yoping)!', cyr: 'Ўзбекча "-ни" (эшикни очинг) ибронийчада "אֶת הַ..." (эт ҳа-...) бўлади: תִּפְתַּח אֶת הַדֶּלֶת (эшикни очинг), תִּסְגֹּר אֶת הַחַלּוֹן (деразани ёпинг)!' }
              }
            : {
                en: 'Uzbek "-ni" works JUST like Hebrew "אֶת"! Whenever you mean a specific object, attach "-ni": eshikni oching (open the door = תפתח את הדלת), derazani yoping (close the window)!',
                he: 'בדיוק כמו "את ה..." בעברית! כשפועלים על חפץ מסוים, מצמידים "-ni": eshikni oching (פתחו את הדלת), derazani yoping (סגרו את החלון)!'
              },
          examples: ['p_open_door', 'p_close_window', 'p_ac_broken']
        }
      ],
      lessons: [
        {
          id: id(10, 1), type: 'scenario',
          title: { en: 'Rooms & Around the House', he: 'חדרים בבית', uz: { lat: 'Uy va xonalar', cyr: 'Уй ва хоналар' } },
          subtitle: { en: 'Room, kitchen, bathroom, door, window, key', he: 'חדר, מטבח, אמבטיה, דלת, חלון, מפתח', uz: { lat: 'Xona, oshxona, hammom, eshik, deraza, kalit', cyr: 'Хона, ошхона, ҳаммом, эшик, дераза, калит' } },
          words: ['w_room', 'w_kitchen', 'w_bathroom', 'w_door', 'w_window', 'w_key'],
          sentences: ['p_open_door', 'p_where_key']
        },
        {
          id: id(10, 2), type: 'scenario',
          title: { en: 'Furniture & Appliances', he: 'רהיטים ומכשירי חשמל', uz: { lat: 'Mebel va maishiy texnika', cyr: 'Мебел ва маиший техника' } },
          subtitle: { en: 'Table, chair, bed, light, AC, fridge, clothes, clean', he: 'שולחן, כיסא, מיטה, אור, מזגן, מקרר, בגדים, נקי', uz: { lat: 'Stol, stul, karavot, chiroq, konditsioner, muzlatgich, toza', cyr: 'Стол, стул, каравот, чироқ, кондиционер, музлатгич, тоза' } },
          words: ['w_table', 'w_chair', 'w_bed', 'w_light', 'w_ac', 'w_fridge', 'w_clothes', 'w_clean', 'w_open_adj', 'w_closed_adj'],
          sentences: ['p_ac_broken', 'p_close_window']
        },
        {
          id: id(10, 3), type: 'scenario',
          title: { en: 'Everyday Home Requests', he: 'בקשות ובעיות יומיומיות בבית', uz: { lat: 'Uydagi kundalik gaplar', cyr: 'Уйдаги кундалик гаплар' } },
          subtitle: { en: 'Open the door, close the window, where is my key?, AC broken', he: 'תפתח את הדלת, איפה המפתח שלי?, המזגן לא עובד', uz: { lat: 'Eshikni oching, kalitim qayerda?, konditsioner ishlamayapti', cyr: 'Эшикни очинг, калитим қаерда?, кондиционер ишламаяпти' } },
          words: ['p_open_door', 'p_close_window', 'p_where_key', 'p_ac_broken', 'p_i_live_here'],
          sentences: ['p_open_door', 'p_close_window', 'p_where_key', 'p_ac_broken', 'p_i_live_here']
        },
        {
          id: id(10, 4), type: 'dialogue', dialogueId: 'dlg_home',
          title: { en: 'Story: The Air Conditioner & The Key', he: 'שיחה: המזגן והמפתח בבית', uz: { lat: 'Suhbat: Konditsioner va kalit', cyr: 'Суҳбат: Кондиционер ва калит' } },
          subtitle: { en: 'Real home troubleshooting conversation', he: 'שיחה טבעית בבית על מזגן ומפתח', uz: { lat: 'Uydagi muammoni hal qilish suhbati', cyr: 'Уйдаги муаммони ҳал қилиш суҳбати' } }
        }
      ]
    },

    // ==================== UNIT 11: FAMILY, FRIENDS & PEOPLE ====================
    {
      id: uid(11), index: 10, theme: 'green', icon: 'people',
      title: {
        en: 'Family, Friends & People',
        he: 'משפחה, חברים ואנשים',
        uz: { lat: 'Oila, doʻstlar va odamlar', cyr: 'Оила, дўстлар ва одамлар' }
      },
      desc: {
        en: 'Talk warmly about family, pronouns (we/they/he/she), and possessives (my/your).',
        he: 'לספר על המשפחה, כינויי גוף ושייכות (שלי/שלך).',
        uz: { lat: 'Oila aʼzolari, olmoshlar (biz, ular, u) va egalik haqida gaplashish.', cyr: 'Оила аъзолари, олмошлар (биз, улар, у) ва эгалик ҳақида гаплашиш.' }
      },
      grammar: [
        {
          title: isHe
            ? { en: 'Possession ("שֶׁלִּי" my) & Pronouns (Hu / Hi / Hem)', uz: { lat: 'Egalik ("שֶׁלִּי" mening) va olmoshlar (הוא / היא / הם)', cyr: 'Эгалик ("שֶׁלִּי" менинг) ва олмошлар (הוא / היא / הם)' } }
            : { en: 'Possessive Suffixes "-im" (my) & "-ingiz" (your)', he: 'סיומות שייכות באוזבקית: "-im" (שלי) ו־"-ingiz" (שלך)' },
          body: isHe
            ? {
                en: 'Hebrew puts "שֶׁלִּי" (sheli = my) AFTER the noun (המשפחה שלי = my family, חבר שלי = my friend). Unlike Uzbek "u", Hebrew separates he (הוּא hu) and she (הִיא hi)!',
                uz: { lat: 'Ibroniychada "mening" soʻzdan KEYIN keladi: הַמִּשְׁפָּחָה שֶׁלִּי (mening oilam)! Shuningdek oʻzbekcha "u" erkakka הוּא (hu), ayolga הִיא (hi) boʻladi.', cyr: 'Ибронийчада "менинг" сўздан КЕЙИН келади: הַמִּשְׁפָּחָה שֶׁלִּי (менинг оилам)! Шунингдек ўзбекча "у" эркакка הוּא (ҳу), аёлга הִיא (ҳи) бўлади.' }
              }
            : {
                en: 'Attach "-(i)m" for "my" and "-(i)ngiz" for polite "your": oila → oilam (my family), oilangiz (your family); doʻst → doʻstim (my friend); kalit → kalitim (my key)!',
                he: 'מצמידים "-(i)m" לשייכות "שלי" ו־"-(i)ngiz" ל"שלך": oila ← oilam (המשפחה שלי), oilangiz (המשפחה שלך), doʻstim (החבר שלי), bolam (הילד שלי)!'
              },
          examples: ['p_my_family', 'p_he_is_friend', 'p_how_is_family']
        }
      ],
      lessons: [
        {
          id: id(11, 1), type: 'scenario',
          title: { en: 'Family Members', he: 'בני משפחה', uz: { lat: 'Oila aʼzolari', cyr: 'Оила аъзолари' } },
          subtitle: { en: 'Family, husband, wife, child, son, daughter, brother, sister', he: 'משפחה, בעל, אישה, ילד, בן, בת, אח, אחות', uz: { lat: 'Oila, er, xotin, bola, oʻgʻil, qiz, aka, opa', cyr: 'Оила, эр, хотин, бола, ўғил, қиз, ака, опа' } },
          words: ['w_family', 'w_husband', 'w_wife', 'w_man', 'w_child', 'w_son', 'w_daughter', 'w_brother', 'w_sister'],
          sentences: ['p_my_family', 'p_two_kids']
        },
        {
          id: id(11, 2), type: 'scenario',
          title: { en: 'Friends, Neighbors & Pronouns', he: 'חברים, שכנים וכינויי גוף', uz: { lat: 'Doʻstlar, qoʻshnilar va olmoshlar', cyr: 'Дўстлар, қўшнилар ва олмошлар' } },
          subtitle: { en: 'Friend, neighbor, person · We, he, she, they', he: 'חבר, שכן, אדם · אנחנו, הוא, היא, הם', uz: { lat: 'Doʻst, qoʻshni, odam · Biz, u, ular', cyr: 'Дўст, қўшни, одам · Биз, у, улар' } },
          words: ['w_friend', 'w_neighbor', 'w_person', 'w_we', 'w_he_she', 'w_she', 'w_they'],
          sentences: ['p_he_is_friend', 'p_how_is_family']
        },
        {
          id: id(11, 3), type: 'scenario',
          title: { en: 'Talking About Your Family', he: 'לספר על המשפחה שלך', uz: { lat: 'Oilangiz haqida gapirish', cyr: 'Оилангиз ҳақида гапириш' } },
          subtitle: { en: 'My family is in Uzbekistan · I have two kids · How is your family?', he: 'המשפחה שלי באוזבקיסטן · יש לי שני ילדים · מה שלום המשפחה?', uz: { lat: 'Mening oilam Oʻzbekistonda · Ikki bolam bor · Oilangiz qalay?', cyr: 'Менинг оилам Ўзбекистонда · Икки болам бор · Оилангиз қалай?' } },
          words: ['p_my_family', 'p_two_kids', 'p_he_is_friend', 'p_how_is_family'],
          sentences: ['p_my_family', 'p_two_kids', 'p_he_is_friend', 'p_how_is_family']
        },
        {
          id: id(11, 4), type: 'dialogue', dialogueId: 'dlg_family',
          title: { en: 'Story: Getting to Know Each Other’s Family', he: 'שיחה: מכירים את המשפחה', uz: { lat: 'Suhbat: Oila haqida tanishuv', cyr: 'Суҳбат: Оила ҳақида танишув' } },
          subtitle: { en: 'A warm chat between two friends', he: 'שיחה חמה בין שני חברים על המשפחה', uz: { lat: 'Ikki doʻstning oila haqidagi suhbati', cyr: 'Икки дўстнинг оила ҳақидаги суҳбати' } }
        }
      ]
    },

    // ==================== UNIT 12: WORK, HELPING & MESSAGES ====================
    {
      id: uid(12), index: 11, theme: 'olive', icon: 'briefcase',
      title: {
        en: 'Work, Helping & Messages',
        he: 'עבודה, עזרה והודעות',
        uz: { lat: 'Ish, yordam va xabarlar', cyr: 'Иш, ёрдам ва хабарлар' }
      },
      desc: {
        en: 'Ask for or offer help, coordinate phone calls/WhatsApp, and talk about work.',
        he: 'לבקש ולהציע עזרה, לתאם שיחות והודעות ולדבר על העבודה.',
        uz: { lat: 'Yordam soʻrash, qoʻngʻiroq va xabar kelishish hamda ish haqida gaplashish.', cyr: 'Ёрдам сўраш, қўнғироқ ва хабар келишиш ҳамда иш ҳақида гаплашиш.' }
      },
      grammar: [
        {
          title: isHe
            ? { en: 'Asking "Can you...?" (Ata yachol...?) & Polite Requests', uz: { lat: '"...olasizmi?" = "אַתָּה יָכוֹל...?" (ata yaxol?)', cyr: '"...оласизми?" = "אַתָּה יָכוֹל...?" (ата яхол?)' } }
            : { en: 'Asking "Can you...?" = "...a olasizmi?" & Negative Commands "-mang"', he: 'איך אומרים "אתה יכול...?" ו"אל ת..." באוזבקית' },
          body: isHe
            ? {
                en: 'Use "אַתָּה יָכוֹל" (m.) / "אַתְּ יְכוֹלָה" (f.) + infinitive ("לַעֲזֹר" to help) to ask "Can you...?". And "אַל תִּדְאַג" (al tid\'ag) = "Don\'t worry!"',
                uz: { lat: '"Yordam bera olasizmi?" = "אַתָּה יָכוֹל לַעֲזֹר לִי?" (ayolga: אַתְּ יְכוֹלָה). "Xavotir olmang" = "אַל תִּדְאַג" (al tidag)!', cyr: '"Ёрдам бера оласизми?" = "אַתָּה יָכוֹל לַעֲזֹר לִי?" (аёлга: אַתְּ יְכוֹלָה). "Хавотир олманг" = "אַל תִּדְאַג" (ал тидаг)!' }
              }
            : {
                en: 'Combine a verb + "olasizmi?" for polite "Can you...?": yordam bera olasizmi? (Can you help?). For polite "Don\'t...", add "-mang": xavotir olmang (Don\'t worry!).',
                he: 'לשאלת "אתה יכול...?" מוסיפים "olasizmi?": yordam bera olasizmi? (תוכל לעזור?). ול"אל ת..." בנימוס מוסיפים "-mang": xavotir olmang (אל תדאג!).'
              },
          examples: ['p_can_you_help', 'p_dont_worry', 'p_send_message']
        }
      ],
      lessons: [
        {
          id: id(12, 1), type: 'scenario',
          title: { en: 'Work & Availability', he: 'עבודה, זמינות וחופש', uz: { lat: 'Ish va boʻsh vaqt', cyr: 'Иш ва бўш вақт' } },
          subtitle: { en: 'Work, help, problem, ready, busy, free, day off', he: 'עבודה, עזרה, בעיה, מוכן, עסוק, פנוי, יום חופש', uz: { lat: 'Ish, yordam, muammo, tayyor, band, boʻsh, dam olish kuni', cyr: 'Иш, ёрдам, муаммо, тайёр, банд, бўш, дам олиш куни' } },
          words: ['w_work', 'w_help', 'w_problem', 'w_ready', 'w_busy', 'w_free_time', 'w_day_off'],
          sentences: ['p_i_am_busy', 'p_everything_ready']
        },
        {
          id: id(12, 2), type: 'scenario',
          title: { en: 'Phone Calls, Texts & Replies', he: 'שיחות, הודעות ותשובות מהירות', uz: { lat: 'Qoʻngʻiroq, xabar va tezkor javoblar', cyr: 'Қўнғироқ, хабар ва тезкор жавоблар' } },
          subtitle: { en: 'Message, call, of course, maybe, wait · Send a message', he: 'הודעה, שיחה, בטח, אולי, רגע · אתקשר אחר כך', uz: { lat: 'Xabar, qoʻngʻiroq, albatta, balki, kuting', cyr: 'Хабар, қўнғироқ, албатта, балки, кутинг' } },
          words: ['w_message', 'w_call', 'w_of_course', 'w_maybe', 'w_wait', 'p_call_you', 'p_send_message'],
          sentences: ['p_call_you', 'p_send_message']
        },
        {
          id: id(12, 3), type: 'scenario',
          title: { en: 'Helping Each Other', he: 'עזרה הדדית ותיאום', uz: { lat: 'Bir-biriga yordam berish', cyr: 'Бир-бирига ёрдам бериш' } },
          subtitle: { en: 'Can you help me? No problem! Don’t worry! Everything is ready', he: 'אתה יכול לעזור לי? אין בעיה! אל תדאג! הכל מוכן', uz: { lat: 'Menga yordam bera olasizmi? Hechqisi yoʻq! Xavotir olmang!', cyr: 'Менга ёрдам бера оласизми? Ҳечқиси йўқ! Хавотир олманг!' } },
          words: ['p_can_you_help', 'p_no_problem', 'p_dont_worry', 'p_i_am_busy', 'p_everything_ready'],
          sentences: ['p_can_you_help', 'p_no_problem', 'p_dont_worry', 'p_everything_ready']
        },
        {
          id: id(12, 4), type: 'dialogue', dialogueId: 'dlg_work',
          title: { en: 'Story: Asking for a Quick Favor', he: 'שיחה: מבקשים עזרה מהירה', uz: { lat: 'Suhbat: Yordam soʻrash', cyr: 'Суҳбат: Ёрдам сўраш' } },
          subtitle: { en: 'Helping & texting during a busy workday', he: 'שיחה אמיתית על עבודה, עזרה והודעות', uz: { lat: 'Ish va yordam haqida jonli suhbat', cyr: 'Иш ва ёрдам ҳақида жонли суҳбат' } }
        }
      ]
    },

    // ==================== UNIT 13: AT THE DOCTOR & CLINIC ====================
    {
      id: uid(13), index: 12, theme: 'coral', icon: 'pharmacy',
      title: {
        en: 'At the Doctor & Clinic',
        he: 'אצל הרופא ובקופת חולים',
        uz: { lat: 'Shifokorda va poliklinikada', cyr: 'Шифокорда ва поликлиникада' }
      },
      desc: {
        en: 'Body parts, booking a Kupat Holim appointment, and understanding doctor advice.',
        he: 'חלקי גוף, קביעת תור לקופת חולים והסבר תסמינים לרופא.',
        uz: { lat: 'Tana aʼzolari, Kupat Xolimda navbat olish va shifokor maslahati.', cyr: 'Тана аъзолари, Купат Холимда навбат олиш ва шифокор маслаҳати.' }
      },
      grammar: [
        {
          title: isHe
            ? { en: 'Saying "My X hurts" = "Ko’ev li ha-X"', uz: { lat: '"...im ogʻriyapti" = "כּוֹאֵב לִי הַ..." (koev li ha-...)', cyr: '"...им оғрияпти" = "כּוֹאֵב לִי הַ..." (коэв ли ҳа-...)' } }
            : { en: 'Present Continuous "-yap-" (Happening Right Now!)', he: 'הווה ממושך באוזבקית עם "-yap-" (עכשיו ממש!)' },
          body: isHe
            ? {
                en: 'Put any body part after "כּוֹאֵב לִי הַ..." (hurts to-me the...): ko\'ev li ha-rosh (headache), ko\'ev li ha-garon (sore throat)! For feminine parts like beten (stomach), use ko\'evet li ha-beten.',
                uz: { lat: 'Istalgan tana aʼzosini "כּוֹאֵב לִי הַ..." dan keyin qoʻying: כּוֹאֵב לִי הַגָּרוֹן (tomogʻim ogʻriyapti), כּוֹאֵב לִי הָרֹאשׁ (boshim ogʻriyapti)!', cyr: 'Исталган тана аъзосини "כּוֹאֵב לִי הַ..." дан кейин қўйинг: כּוֹאֵב לִי הַגָּרוֹן (томоғим оғрияпти), כּוֹאֵב לִי הָרֹאשׁ (бошим оғрияпти)!' }
              }
            : {
                en: 'Notice "-yap-" inside Uzbek verbs for actions happening RIGHT NOW: ogʻriyapti (is hurting), ishlamayapti (is not working), his qilmayapman (am not feeling)!',
                he: 'הסיומת "-yap-" בתוך הפועל האוזבקי מסמנת פעולה שקורית ממש עכשיו: ogʻriyapti (כואב עכשיו), ishlamayapti (לא עובד עכשיו), oʻrganyapman (אני לומד עכשיו)!'
              },
          examples: ['p_sore_throat', 'p_not_feeling_well', 'p_book_appointment']
        }
      ],
      lessons: [
        {
          id: id(13, 1), type: 'scenario',
          title: { en: 'Body Parts', he: 'חלקי גוף', uz: { lat: 'Tana aʼzolari', cyr: 'Тана аъзолари' } },
          subtitle: { en: 'Stomach, throat, back, tooth, hand, leg', he: 'בטן, גרון, גב, שן, יד, רגל', uz: { lat: 'Qorin, tomoq, bel, tish, qoʻl, oyoq', cyr: 'Қорин, томоқ, бел, тиш, қўл, оёқ' } },
          words: ['w_stomach', 'w_throat', 'w_back', 'w_tooth', 'w_hand', 'w_leg'],
          sentences: ['p_sore_throat']
        },
        {
          id: id(13, 2), type: 'scenario',
          title: { en: 'Clinic & Health Words', he: 'קופת חולים ובריאות', uz: { lat: 'Poliklinika va sogʻliq', cyr: 'Поликлиника ва соғлиқ' } },
          subtitle: { en: 'Doctor, clinic, hospital, sick, healthy, tired, checkup', he: 'רופא, קופת חולים, בית חולים, חולה, בריא, עייף, בדיקה', uz: { lat: 'Shifokor, poliklinika, kasalxona, kasal, sogʻlom, charchagan, tekshiruv', cyr: 'Шифокор, поликлиника, касалхона, касал, соғлом, чарчаган, текширув' } },
          words: ['w_doctor', 'w_clinic', 'w_hospital', 'w_sick', 'w_healthy', 'w_tired', 'w_test_med'],
          sentences: ['p_book_appointment', 'p_not_feeling_well']
        },
        {
          id: id(13, 3), type: 'scenario',
          title: { en: 'Talking to the Doctor', he: 'שיחה עם הרופא', uz: { lat: 'Shifokor bilan suhbat', cyr: 'Шифокор билан суҳбат' } },
          subtitle: { en: 'Not feeling well, sore throat, book appointment, feel better!', he: 'אני לא מרגיש טוב, כואב לי הגרון, לקבוע תור, תרגיש טוב!', uz: { lat: 'Oʻzimni yaxshi his qilmayapman, navbat olmoqchiman, tezroq sogʻayib keting!', cyr: 'Ўзимни яхши ҳис қилмаяпман, навбат олмоқчиман, тезроқ соғайиб кетинг!' } },
          words: ['p_not_feeling_well', 'p_sore_throat', 'p_book_appointment', 'p_drink_water', 'p_feel_better'],
          sentences: ['p_not_feeling_well', 'p_sore_throat', 'p_book_appointment', 'p_drink_water']
        },
        {
          id: id(13, 4), type: 'dialogue', dialogueId: 'dlg_doctor',
          title: { en: 'Story: Visiting the Clinic (Kupat Holim)', he: 'שיחה: ביקור בקופת חולים', uz: { lat: 'Suhbat: Poliklinikada (Kupat Xolim)', cyr: 'Суҳбат: Поликлиникада (Купат Холим)' } },
          subtitle: { en: 'Symptoms & doctor advice in a real visit', he: 'שיחה אמיתית אצל הרופאה בקופת חולים', uz: { lat: 'Shifokor qabulidagi jonli suhbat', cyr: 'Шифокор қабулидаги жонли суҳбат' } }
        }
      ]
    },

    // ==================== UNIT 14: ADJECTIVES, COLORS, WEATHER & FEELINGS ====================
    {
      id: uid(14), index: 13, theme: 'gold', icon: 'sun',
      title: {
        en: 'Descriptions, Colors & Weather',
        he: 'תיאורים, צבעים, מזג אוויר ורגשות',
        uz: { lat: 'Sifatlar, ranglar va ob-havo', cyr: 'Сифатлар, ранглар ва об-ҳаво' }
      },
      desc: {
        en: 'Describe prices, sizes, colors, hot Israeli summers, and how you feel.',
        he: 'לתאר גודל, מחיר, צבעים, מזג אוויר והרגשה.',
        uz: { lat: 'Narx, oʻlcham, ranglar, issiq ob-havo va his-tuygʻularni ifodalash.', cyr: 'Нарх, ўлчам, ранглар, иссиқ об-ҳаво ва ҳис-туйғуларни ифодалаш.' }
      },
      grammar: [
        {
          title: isHe
            ? { en: 'Adjectives Come AFTER the Noun & Match Gender!', uz: { lat: 'Sifat otdan KEYIN keladi (מַיִם קָרִים — sovuq suv)!', cyr: 'Сифат отдан КЕЙИН келади (מַיִם קָרִים — совуқ сув)!' } }
            : { en: 'Adjectives NEVER Change Form in Uzbek!', he: 'שמות תואר באוזבקית לעולם לא משתנים לפי זכר/נקבה/רבים!' },
          body: isHe
            ? {
                en: 'Unlike Uzbek ("katta uy"), Hebrew puts adjectives AFTER the noun ("בַּיִת גָּדוֹל" bayit gadol = house big), and adds -a for feminine (חנות זולה = cheap shop) or -im/-ot for plural (מים קרים = cold water)!',
                uz: { lat: 'Oʻzbekchadan farqli, ibroniychada sifat otdan KEYIN keladi: בַּיִת גָּדוֹל (uy katta = katta uy), מַיִם קָרִים (sovuq suv)!', cyr: 'Ўзбекчадан фарқли, ибронийчада сифат отдан КЕЙИН келади: בַּיִת גָּדוֹל (уй катта = катта уй), מַיִם קָרִים (совуқ сув)!' }
              }
            : {
                en: 'Awesome relief for Hebrew speakers! Uzbek adjectives come BEFORE the noun and NEVER inflect for gender or plural: yangi kitob (new book), yangi kitoblar (new books)!',
                he: 'הקלה אדירה לדוברי עברית! שם תואר באוזבקית מגיע לפני שם העצם ולא משתנה אף פעם (אין זכר/נקבה/רבים): katta uy (בית גדול), katta uylar (בתים גדולים)!'
              },
          examples: ['p_hot_today', 'p_very_expensive', 'p_i_am_hungry']
        }
      ],
      lessons: [
        {
          id: id(14, 1), type: 'scenario',
          title: { en: 'Essential Opposites', he: 'הפכים ותיאורים שימושיים', uz: { lat: 'Muhim sifatlar va zid maʼnolar', cyr: 'Муҳим сифатлар ва зид маънолар' } },
          subtitle: { en: 'Big/small, new/old, cheap/expensive, easy/hard, fast/slow', he: 'גדול/קטן, חדש/ישן, זול/יקר, קל/קשה, מהיר/איטי', uz: { lat: 'Katta/kichik, yangi/eski, arzon/qimmat, oson/qiyin, tez/sekin', cyr: 'Катта/кичик, янги/эски, арзон/қиммат, осон/қийин, тез/секин' } },
          words: ['w_big', 'w_small', 'w_new', 'w_old', 'w_cheap', 'w_expensive', 'w_easy', 'w_hard', 'w_fast', 'w_slow'],
          sentences: ['p_very_expensive']
        },
        {
          id: id(14, 2), type: 'scenario',
          title: { en: 'Colors & Weather', he: 'צבעים ומזג אוויר', uz: { lat: 'Ranglar va ob-havo', cyr: 'Ранглар ва об-ҳаво' } },
          subtitle: { en: 'White, black, red, blue, green · Sun, rain, wind', he: 'לבן, שחור, אדום, כחול, ירוק · שמש, גשם, רוח', uz: { lat: 'Oq, qora, qizil, koʻk, yashil · Quyosh, yomgʻir, shamol', cyr: 'Оқ, қора, қизил, кўк, яшил · Қуёш, ёмғир, шамол' } },
          words: ['w_white', 'w_black', 'w_red', 'w_blue', 'w_green', 'w_sun', 'w_rain', 'w_wind'],
          sentences: ['p_hot_today']
        },
        {
          id: id(14, 3), type: 'scenario',
          title: { en: 'Feelings & Everyday Qualities', he: 'רגשות ומילים מחברות', uz: { lat: 'His-tuygʻular va muhim soʻzlar', cyr: 'Ҳис-туйғулар ва муҳим сўзлар' } },
          subtitle: { en: 'Happy, hungry, thirsty, important, correct, bad, more, together', he: 'שמח, רעב, צמא, חשוב, נכון, רע, עוד, ביחד, אחר', uz: { lat: 'Xursand, och, chanqagan, muhim, toʻgʻri, yomon, yana, birga', cyr: 'Хурсанд, оч, чанқаган, муҳим, тўғри, ёмон, яна, бирга' } },
          words: ['w_happy', 'w_hungry', 'w_thirsty', 'w_important', 'w_correct', 'w_bad', 'w_more', 'w_together', 'w_other'],
          sentences: ['p_hot_today', 'p_very_expensive', 'p_i_am_hungry']
        },
        {
          id: id(14, 4), type: 'dialogue', dialogueId: 'dlg_weather',
          title: { en: 'Story: Hot Sun & Cold Water', he: 'שיחה: יום חם ומים קרים', uz: { lat: 'Suhbat: Issiq ob-havo va sovuq suv', cyr: 'Суҳбат: Иссиқ об-ҳаво ва совуқ сув' } },
          subtitle: { en: 'Everyday small talk on a hot afternoon', he: 'שיחת יומיום טבעית על חום, צמא וקניות', uz: { lat: 'Issiq kunda doʻstlar suhbati', cyr: 'Иссиқ кунда дўстлар суҳбати' } }
        }
      ]
    },

    // ==================== UNIT 15: CORE VERBS — PAST, PRESENT & FUTURE ====================
    {
      id: uid(15), index: 14, theme: 'teal', icon: 'spark',
      title: {
        en: 'Core Verbs: Past, Present & Future',
        he: 'פעלים: עבר, הווה ועתיד',
        uz: { lat: 'Asosiy feʼllar: oʻtgan, hozirgi va kelasi zamon', cyr: 'Асосий феъллар: ўтган, ҳозирги ва келаси замон' }
      },
      desc: {
        en: 'Master the 12 most useful verbs and talk about yesterday, today, and tomorrow.',
        he: 'שליטה ב־12 הפעלים השימושיים ביותר בעבר, הווה ועתיד.',
        uz: { lat: 'Eng muhim 12 feʼlni oʻrganib, kecha, bugun va ertaga haqida gapirish.', cyr: 'Энг муҳим 12 феълни ўрганиб, кеча, бугун ва эртага ҳақида гапириш.' }
      },
      grammar: [
        {
          title: isHe
            ? { en: 'Hebrew Past (-ti = "I did") vs Future (e-/a- = "I will")', uz: { lat: 'Ibroniychada oʻtgan zamon (-ti) va kelasi zamon (e-/a-)', cyr: 'Ибронийчада ўтган замон (-ти) ва келаси замон (э-/а-)' } }
            : { en: 'Super-Regular Uzbek Tenses: "-dim" (Past) vs "-aman" (Present/Future)', he: 'זמנים סופר-עקביים באוזבקית: "-dim" (עבר) ו־"-aman" (הווה/עתיד)' },
          body: isHe
            ? {
                en: 'In Hebrew past tense for "I", verbs end in "-תִּי" (-ti): halachti (I went), kaniti (I bought), ra\'iti (I saw)! In future tense for "I", verbs start with א (alef): elech (I will go), e\'ezor (I will help)!',
                uz: { lat: 'Ibroniychada "men" uchun oʻtgan zamon "-תִּי" (-ti) bilan tugaydi: הָלַכְתִּי (bordim), קָנִיתִי (oldim), רָאִיתִי (koʻrdim)! Kelasi zamon esa א bilan boshlanadi: אֵלֵךְ (boraman), אֶעֱזֹר (yordam beraman)!', cyr: 'Ибронийчада "мен" учун ўтган замон "-תִּי" (-ти) билан тугайди: הָלַכְתִּי (бордим), קָנִיתִי (олдим), רָאִיתִי (кўрдим)! Келаси замон эса א билан бошланади: אֵלֵךְ (бораман), אֶעֱזֹר (ёрдам бераман)!' }
              }
            : {
                en: 'Uzbek verb endings are 100% predictable! Add "-dim" for "I did" (bordim = I went, koʻrdim = I saw, oldim = I bought). Add "-aman" for "I do / will do" (boraman, bilaman, beraman). Add "-ma-" before it for "not" (bilmayman = I don\'t know)!',
                he: 'הפעלים באוזבקית סופר-סדירים! עבר לגוף ראשון מסתיים ב־"-dim" (bordim = הלכתי, koʻrdim = ראיתי, oldim = קניתי). הווה/עתיד מסתיים ב־"-aman" (boraman = אלך, beraman = אתן), ושלילה עם "-ma-" (bilmayman = אני לא יודע)!'
              },
          examples: ['p_went_yesterday', 'p_will_go_tomorrow', 'p_dont_know']
        }
      ],
      lessons: [
        {
          id: id(15, 1), type: 'scenario',
          title: { en: 'Everyday Action Verbs (1)', he: 'פעלי יומיום (1)', uz: { lat: 'Kundalik feʼllar (1)', cyr: 'Кундалик феъллар (1)' } },
          subtitle: { en: 'Go, come, eat, drink, buy, give', he: 'הולך, בא, אוכל, שותה, קונה, נותן', uz: { lat: 'Boraman, kelaman, yeyman, ichaman, sotib olaman, beraman', cyr: 'Бораман, келаман, ейман, ичаман, сотиб оламан, бераман' } },
          words: ['w_v_go', 'w_v_come', 'w_v_eat', 'w_v_drink', 'w_v_buy', 'w_v_give'],
          sentences: ['p_bought_fruit', 'p_will_help_you']
        },
        {
          id: id(15, 2), type: 'scenario',
          title: { en: 'Everyday Action Verbs (2)', he: 'פעלי יומיום (2)', uz: { lat: 'Kundalik feʼllar (2)', cyr: 'Кундалик феъллар (2)' } },
          subtitle: { en: 'See, know, speak, learn, work, sleep', he: 'רואה, יודע, מדבר, לומד, עובד, ישן', uz: { lat: 'Koʻraman, bilaman, gapiraman, oʻrganaman, ishlayman, uxlayman', cyr: 'Кўраман, биламан, гапираман, ўрганаман, ишлайман, ухлайман' } },
          words: ['w_v_see', 'w_v_know', 'w_v_speak', 'w_v_learn', 'w_v_work', 'w_v_sleep'],
          sentences: ['p_i_speak_little', 'p_i_am_learning', 'p_dont_know']
        },
        {
          id: id(15, 3), type: 'scenario',
          title: { en: 'Yesterday & Tomorrow', he: 'אתמול ומחר — עבר ועתיד', uz: { lat: 'Kecha va ertaga — zamonlar', cyr: 'Кеча ва эртага — замонлар' } },
          subtitle: { en: 'Went to the market, bought fruit, saw it, will go to work, will help', he: 'הלכתי לשוק, קניתי פירות, ראיתי את זה, אלך לעבודה, אעזור לך', uz: { lat: 'Bozorga bordim, meva sotib oldim, ertaga boraman, yordam beraman', cyr: 'Бозорга бордим, мева сотиб олдим, эртага бораман, ёрдам бераман' } },
          words: ['p_went_yesterday', 'p_bought_fruit', 'p_saw_it', 'p_dont_know', 'p_will_go_tomorrow', 'p_will_help_you', 'p_i_speak_little', 'p_i_am_learning'],
          sentences: ['p_went_yesterday', 'p_bought_fruit', 'p_will_go_tomorrow', 'p_will_help_you', 'p_i_speak_little']
        },
        {
          id: id(15, 4), type: 'dialogue', dialogueId: 'dlg_verbs',
          title: { en: 'Story: Yesterday at the Market', he: 'שיחה: אתמול בשוק ומחר בעבודה', uz: { lat: 'Suhbat: Kecha bozorda, ertaga ishda', cyr: 'Суҳбат: Кеча бозорда, эртага ишда' } },
          subtitle: { en: 'Past & future tenses in natural conversation', he: 'שיחה חופשית על אתמול ומחר', uz: { lat: 'Oʻtgan va kelasi zamon boʻyicha suhbat', cyr: 'Ўтган ва келаси замон бўйича суҳбат' } }
        }
      ]
    },

    // ==================== UNIT 16: QUESTIONS, CONNECTORS & BANK/SERVICES ====================
    {
      id: uid(16), index: 15, theme: 'cobalt', icon: 'bank',
      title: {
        en: 'Questions, Connectors & Bank',
        he: 'שאלות, מילות קישור ובנק',
        uz: { lat: 'Savollar, bogʻlovchilar va bank', cyr: 'Саволлар, боғловчилар ва банк' }
      },
      desc: {
        en: 'Ask any question, connect ideas with "because/but/if", and handle bank & documents.',
        he: 'לשאול כל שאלה, לחבר משפטים (כי/אבל/אם) ולהסתדר בבנק ומסמכים.',
        uz: { lat: 'Har qanday savol berish, gaplarni bogʻlash va bank/hujjatlar bilan ishlash.', cyr: 'Ҳар қандай савол бериш, гапларни боғлаш ва банк/ҳужжатлар билан ишлаш.' }
      },
      grammar: [
        {
          title: isHe
            ? { en: 'Connecting Sentences: "Ki" (because), "Aval" (but), "Im" (if)', uz: { lat: 'Gaplarni bogʻlash: "כִּי" (chunki), "אֲבָל" (lekin), "אִם" (agar)', cyr: 'Гапларни боғлаш: "כִּי" (чунки), "אֲבָל" (лекин), "אִם" (агар)' } }
            : { en: 'Connecting Ideas: "Chunki" (because), "Lekin" (but), "Agar" (if)', he: 'מילות קישור שמעלות רמה: Chunki (כי), Lekin (אבל), Agar (אם)' },
          body: isHe
            ? {
                en: 'Now you can build full multi-part sentences! Use "אֵיךְ אוֹמְרִים אֶת זֶה בְּעִבְרִית?" (How do you say this in Hebrew?) and "מָה זֶה אוֹמֵר?" (What does this mean?) whenever you learn new words in real life!',
                uz: { lat: 'Endi uzun gaplar tuza olasiz! Yangi soʻz oʻrganish uchun eng foydali savollar: "אֵיךְ אוֹמְרִים אֶת זֶה בְּעִבְרִית?" (Bu ibroniycha qanday aytiladi?) va "מָה זֶה אוֹמֵר?" (Bu nima degani?)!', cyr: 'Энди узун гаплар туза оласиз! Янги сўз ўрганиш учун энг фойдали саволлар: "אֵיךְ אוֹמְרִים אֶת זֶה בְּעִבְרִית?" (Бу ибронийча қандай айтилади?) ва "מָה זֶה אוֹמֵר?" (Бу нима дегани?)!' }
              }
            : {
                en: 'Combine sentences effortlessly with chunki (because), lekin (but), and agar (if). And keep growing in real chats with "Bu oʻzbekcha qanday aytiladi?" (How do you say this in Uzbek?) and "Bu nima degani?" (What does this mean?)!',
                he: 'חברו משפטים בקלות עם chunki (כי), lekin (אבל) ו־agar (אם). וכדי להמשיך ללמוד בשיחות אמיתיות עם החבר: "Bu oʻzbekcha qanday aytiladi?" (איך אומרים את זה באוזבקית?) ו־"Bu nima degani?" (מה זה אומר?)!'
              },
          examples: ['p_how_do_you_say', 'p_what_does_mean', 'p_thank_you_friend']
        }
      ],
      lessons: [
        {
          id: id(16, 1), type: 'scenario',
          title: { en: 'Questions & Connectors', he: 'מילות שאלה ומילות קישור', uz: { lat: 'Savol soʻzlari va bogʻlovchilar', cyr: 'Савол сўзлари ва боғловчилар' } },
          subtitle: { en: 'Who, why, how, which · Because, but, and, if', he: 'מי, למה, איך, איזה · כי, אבל, וגם, אם', uz: { lat: 'Kim, nega, qanday, qaysi · Chunki, lekin, va, agar', cyr: 'Ким, нега, қандай, қайси · Чунки, лекин, ва, агар' } },
          words: ['w_who', 'w_why', 'w_how', 'w_which', 'w_because', 'w_but', 'w_and', 'w_if'],
          sentences: ['p_how_do_you_say', 'p_what_does_mean']
        },
        {
          id: id(16, 2), type: 'scenario',
          title: { en: 'Bank, ID & Documents', he: 'בנק, תעודת זהות ומסמכים', uz: { lat: 'Bank, guvohnoma va hujjatlar', cyr: 'Банк, гувоҳнома ва ҳужжатлар' } },
          subtitle: { en: 'Bank, account, document, signature, ID card, contract', he: 'בנק, חשבון בנק, מסמך, חתימה, תעודת זהות, חוזה', uz: { lat: 'Bank, hisob raqam, hujjat, imzo, guvohnoma, shartnoma', cyr: 'Банк, ҳисоб рақам, ҳужжат, имзо, гувоҳнома, шартнома' } },
          words: ['w_bank', 'w_account', 'w_document', 'w_signature', 'w_id_card', 'w_contract'],
          sentences: ['p_sign_here', 'p_transfer_money']
        },
        {
          id: id(16, 3), type: 'scenario',
          title: { en: 'Language-Learning & Everyday Mastery', he: 'שיחות אמיתיות וביטויי נימוס', uz: { lat: 'Haqiqiy suhbat va til oʻrganish iboralari', cyr: 'Ҳақиқий суҳбат ва тил ўрганиш иборалари' } },
          subtitle: { en: 'How do you say...? What does this mean? Sign here · Good luck!', he: 'איך אומרים...? מה זה אומר? תחתום פה · בהצלחה!', uz: { lat: 'Qanday aytiladi? Bu nima degani? Imzo qoʻying · Omad!', cyr: 'Қандай айтилади? Бу нима дегани? Имзо қўйинг · Омад!' } },
          words: ['p_how_do_you_say', 'p_what_does_mean', 'p_sign_here', 'p_transfer_money', 'p_good_luck', 'p_thank_you_friend'],
          sentences: ['p_how_do_you_say', 'p_what_does_mean', 'p_sign_here', 'p_transfer_money', 'p_thank_you_friend']
        },
        {
          id: id(16, 4), type: 'dialogue', dialogueId: 'dlg_services',
          title: { en: 'Story: At the Bank Counter', he: 'שיחה: בדלפק הבנק', uz: { lat: 'Suhbat: Bankda', cyr: 'Суҳбат: Банкда' } },
          subtitle: { en: 'Real conversation with passport, transfer & signing', he: 'שיחה אמיתית בבנק על העברה וחתימה', uz: { lat: 'Bankda pul oʻtkazish va imzo qoʻyish suhbati', cyr: 'Банкда пул ўтказиш ва имзо қўйиш суҳбати' } }
        }
      ]
    }
  ];
}

export const UZBEK_UNITS_EXTRA = makeSharedUnits('uz');
export const HEBREW_UNITS_EXTRA = makeSharedUnits('he');
