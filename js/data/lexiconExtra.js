/**
 * Extended A1–A2 Conversational Bilingual Lexicon (Units 7–16):
 * ~245 everyday Uzbek (Latin & Cyrillic) ↔ Hebrew (voweled & plain ktiv male) ↔ English entries
 * covering time & scheduling, Israeli transit & directions, food & café, home & objects,
 * family & people, work & helping, doctor & Kupat Holim, adjectives/colors/weather/feelings,
 * past/present/future verbs, and questions & Israeli bank/services.
 */

export const LEXICON_EXTRA = [
  // ==================== UNIT 7: TIME, DAYS & SCHEDULING ====================
  {
    id: 'w_tomorrow', category: 'time',
    uz: { lat: 'Ertaga', cyr: 'Эртага' }, uzPhon: 'er-ta-ga',
    he: { voweled: 'מָחָר', plain: 'מחר' }, hePhon: 'ma-char',
    en: 'Tomorrow'
  },
  {
    id: 'w_yesterday', category: 'time',
    uz: { lat: 'Kecha', cyr: 'Кеча' }, uzPhon: 'ke-cha',
    he: { voweled: 'אֶתְמוֹל', plain: 'אתמול' }, hePhon: 'et-mol',
    en: 'Yesterday'
  },
  {
    id: 'w_now', category: 'time',
    uz: { lat: 'Hozir', cyr: 'Ҳозир' }, uzPhon: 'ho-zir',
    he: { voweled: 'עַכְשָׁו', plain: 'עכשיו' }, hePhon: 'ach-shav',
    en: 'Now'
  },
  {
    id: 'w_later', category: 'time',
    uz: { lat: 'Keyinroq', cyr: 'Кейинроқ' }, uzPhon: 'ke-yin-roq',
    he: { voweled: 'אַחַר כָּךְ', plain: 'אחר כך' }, hePhon: 'a-char kach',
    en: 'Later'
  },
  {
    id: 'w_day', category: 'time',
    uz: { lat: 'Kun', cyr: 'Кун' }, uzPhon: 'kun',
    he: { voweled: 'יוֹם', plain: 'יום' }, hePhon: 'yom',
    en: 'Day'
  },
  {
    id: 'w_night', category: 'time',
    uz: { lat: 'Tun', cyr: 'Тун' }, uzPhon: 'tun',
    he: { voweled: 'לַיְלָה', plain: 'לילה' }, hePhon: 'lai-la',
    en: 'Night'
  },
  {
    id: 'w_week', category: 'time',
    uz: { lat: 'Hafta', cyr: 'Ҳафта' }, uzPhon: 'haf-ta',
    he: { voweled: 'שָׁבוּעַ', plain: 'שבוע' }, hePhon: 'sha-vu-a',
    en: 'Week'
  },
  {
    id: 'w_month', category: 'time',
    uz: { lat: 'Oy', cyr: 'Ой' }, uzPhon: 'oy',
    he: { voweled: 'חֹדֶשׁ', plain: 'חודש' }, hePhon: 'cho-desh',
    en: 'Month'
  },
  {
    id: 'w_year', category: 'time',
    uz: { lat: 'Yil', cyr: 'Йил' }, uzPhon: 'yil',
    he: { voweled: 'שָׁנָה', plain: 'שנה' }, hePhon: 'sha-na',
    en: 'Year'
  },
  {
    id: 'w_minute', category: 'time',
    uz: { lat: 'Daqiqa', cyr: 'Дақиқа' }, uzPhon: 'da-qi-qa',
    he: { voweled: 'דַּקָּה', plain: 'דקה' }, hePhon: 'da-ka',
    en: 'Minute',
    cognate: true,
    note: {
      en: 'Cognate alert! Uzbek "daqiqa" and Hebrew "daka" (דַּקָּה) share the exact same ancient root!',
      he: 'מילה משותפת! Daqiqa באוזבקית ו"דקה" בעברית מגיעות בדיוק מאותו שורש!',
      uz: { lat: 'Oʻxshash soʻz! "Daqiqa" va ibroniycha "דַּקָּה" (daka) bir xil ildizdan!', cyr: 'Ўхшаш сўз! "Дақиқа" ва ибронийча "דַּקָּה" (дака) бир хил илдиздан!' }
    }
  },
  {
    id: 'w_time', category: 'time',
    uz: { lat: 'Vaqt', cyr: 'Вақт' }, uzPhon: 'vaqt',
    he: { voweled: 'זְמַן', plain: 'זמן' }, hePhon: 'zman',
    en: 'Time'
  },
  {
    id: 'w_sunday', category: 'time',
    uz: { lat: 'Yakshanba', cyr: 'Якшанба' }, uzPhon: 'yak-shan-ba',
    he: { voweled: 'יוֹם רִאשׁוֹן', plain: 'יום ראשון' }, hePhon: 'yom ri-shon',
    en: 'Sunday (1st workday in Israel!)',
    note: {
      en: 'In Israel, Sunday (Yom Rishon = "First Day") is the start of the work week — and Uzbek "Yakshanba" also literally means "1st day after Shabbat"!',
      he: 'מרתק! בדיוק כמו "יום ראשון" בעברית, המילה האוזבקית Yakshanba מורכבת מ־yak (אחד) + shanba (שבת)!',
      uz: { lat: 'Isroilda yakshanba (יוֹם רִאשׁוֹן — "Birinchi kun") ish haftasining birinchi kuni! Xuddi "yak" (1) + "shanba" kabi!', cyr: 'Исроилда якшанба (יוֹם רִאשׁוֹן — "Биринчи кун") иш ҳафтасининг биринчи куни! Худди "як" (1) + "шанба" каби!' }
    }
  },
  {
    id: 'w_monday', category: 'time',
    uz: { lat: 'Dushanba', cyr: 'Душанба' }, uzPhon: 'du-shan-ba',
    he: { voweled: 'יוֹם שֵׁנִי', plain: 'יום שני' }, hePhon: 'yom she-ni',
    en: 'Monday'
  },
  {
    id: 'w_tuesday', category: 'time',
    uz: { lat: 'Seshanba', cyr: 'Сешанба' }, uzPhon: 'se-shan-ba',
    he: { voweled: 'יוֹם שְׁלִישִׁי', plain: 'יום שלישי' }, hePhon: 'yom shli-shi',
    en: 'Tuesday'
  },
  {
    id: 'w_wednesday', category: 'time',
    uz: { lat: 'Chorshanba', cyr: 'Чоршанба' }, uzPhon: 'chor-shan-ba',
    he: { voweled: 'יוֹם רְבִיעִי', plain: 'יום רביעי' }, hePhon: 'yom re-vi-i',
    en: 'Wednesday'
  },
  {
    id: 'w_thursday', category: 'time',
    uz: { lat: 'Payshanba', cyr: 'Пайшанба' }, uzPhon: 'pay-shan-ba',
    he: { voweled: 'יוֹם חֲמִישִׁי', plain: 'יום חמישי' }, hePhon: 'yom cha-mi-shi',
    en: 'Thursday'
  },
  {
    id: 'n_6', category: 'numbers',
    uz: { lat: 'Olti', cyr: 'Олти' }, uzPhon: 'ol-ti',
    he: { voweled: 'שֵׁשׁ', plain: 'שש' }, hePhon: 'shesh',
    en: 'Six (6)'
  },
  {
    id: 'n_7', category: 'numbers',
    uz: { lat: 'Yetti', cyr: 'Етти' }, uzPhon: 'yet-ti',
    he: { voweled: 'שֶׁבַע', plain: 'שבע' }, hePhon: 'she-va',
    en: 'Seven (7)'
  },
  {
    id: 'n_8', category: 'numbers',
    uz: { lat: 'Sakkiz', cyr: 'Саккиз' }, uzPhon: 'sak-kiz',
    he: { voweled: 'שְׁמוֹנֶה', plain: 'שמונה' }, hePhon: 'shmo-ne',
    en: 'Eight (8)'
  },
  {
    id: 'n_9', category: 'numbers',
    uz: { lat: 'Toʻqqiz', cyr: 'Тўққиз' }, uzPhon: 'toʻq-qiz',
    he: { voweled: 'תֵּשַׁע', plain: 'תשע' }, hePhon: 'te-sha',
    en: 'Nine (9)'
  },
  {
    id: 'w_friday', category: 'time',
    uz: { lat: 'Juma', cyr: 'Жума' }, uzPhon: 'ju-ma',
    he: { voweled: 'יוֹם שִׁישִּׁי', plain: 'יום שישי' }, hePhon: 'yom shi-shi',
    en: 'Friday'
  },
  {
    id: 'w_saturday', category: 'time', cognate: true,
    uz: { lat: 'Shanba', cyr: 'Шанба' }, uzPhon: 'shan-ba',
    he: { voweled: 'שַׁבָּת', plain: 'שבת' }, hePhon: 'sha-bat',
    en: 'Saturday / Shabbat',
    note: {
      en: 'Shared cultural word! Uzbek "Shanba" comes directly from "Shabbat" (שַׁבָּת)!',
      he: 'מילה משותפת מדהימה: Shanba באוזבקית מגיעה ישירות מ"שבת"!',
      uz: { lat: 'Oʻxshash soʻz: "Shanba" va ibroniycha "שַׁבָּת" (Shabat) bir xil ildizdan! Isroilda shanba dam olish kuni.', cyr: 'Ўхшаш сўз: "Шанба" ва ибронийча "שַׁבָּת" (Шабат) бир хил илдиздан! Исроилда шанба дам олиш куни.' }
    }
  },
  {
    id: 'w_when', category: 'time',
    uz: { lat: 'Qachon', cyr: 'Қачон' }, uzPhon: 'qa-chon',
    he: { voweled: 'מָתַי', plain: 'מתי' }, hePhon: 'ma-tai',
    en: 'When'
  },
  {
    id: 'w_early', category: 'time',
    uz: { lat: 'Erta', cyr: 'Эрта' }, uzPhon: 'er-ta',
    he: { voweled: 'מֻקְדָּם', plain: 'מוקדם' }, hePhon: 'muk-dam',
    en: 'Early'
  },
  {
    id: 'w_late', category: 'time',
    uz: { lat: 'Kech', cyr: 'Кеч' }, uzPhon: 'kech',
    he: { voweled: 'מְאֻחָר', plain: 'מאוחר' }, hePhon: 'me-u-char',
    en: 'Late'
  },
  {
    id: 'w_always', category: 'time',
    uz: { lat: 'Har doim', cyr: 'Ҳар доим' }, uzPhon: 'har do-im',
    he: { voweled: 'תָּמִיד', plain: 'תמיד' }, hePhon: 'ta-mid',
    en: 'Always'
  },
  {
    id: 'p_what_time', category: 'time',
    uz: { lat: 'Soat necha boʻldi?', cyr: 'Соат неча бўлди?' }, uzPhon: 'so-at ne-cha boʻl-di',
    he: { voweled: 'מָה הַשָּׁעָה?', plain: 'מה השעה?' }, hePhon: 'ma ha-sha-a',
    en: 'What time is it?'
  },
  {
    id: 'p_when_meet', category: 'time',
    uz: { lat: 'Qachon koʻrishamiz?', cyr: 'Қачон кўришамиз?' }, uzPhon: 'qa-chon koʻ-ri-sha-miz',
    he: { voweled: 'מָתַי נִפָּגֵשׁ?', plain: 'מתי ניפגש?' }, hePhon: 'ma-tai ni-pa-gesh',
    en: 'When shall we meet?'
  },
  {
    id: 'p_see_you_tomorrow', category: 'time',
    uz: { lat: 'Ertaga koʻrishamiz', cyr: 'Эртага кўришамиз' }, uzPhon: 'er-ta-ga koʻ-ri-sha-miz',
    he: { voweled: 'נִתְרָאֶה מָחָר', plain: 'נתראה מחר' }, hePhon: 'nit-ra-e ma-char',
    en: 'See you tomorrow'
  },
  {
    id: 'p_five_minutes', category: 'time',
    uz: { lat: 'Besh daqiqada kelaman', cyr: 'Беш дақиқада келаман' }, uzPhon: 'besh da-qi-qa-da ke-la-man',
    he: { voweled: 'אֲנִי מַגִּיעַ בְּעוֹד חָמֵשׁ דַּקּוֹת', plain: 'אני מגיע בעוד חמש דקות' }, hePhon: 'a-ni ma-gi-a be-od cha-mesh da-kot',
    en: 'I will arrive in five minutes'
  },
  {
    id: 'p_do_you_have_time', category: 'time',
    uz: { lat: 'Vaqtingiz bormi?', cyr: 'Вақтингиз борми?' }, uzPhon: 'vaq-tin-giz bor-mi',
    he: { voweled: 'יֵשׁ לְךָ זְמַן?', plain: 'יש לך זמן?' }, hePhon: 'yesh le-cha zman',
    en: 'Do you have time?'
  },

  // ==================== UNIT 8: BUS, TRAIN & DIRECTIONS ====================
  {
    id: 'w_bus', category: 'transit', cognate: true,
    uz: { lat: 'Avtobus', cyr: 'Автобус' }, uzPhon: 'av-to-bus',
    he: { voweled: 'אוֹטוֹבּוּס', plain: 'אוטובוס' }, hePhon: 'o-to-bus',
    en: 'Bus'
  },
  {
    id: 'w_train', category: 'transit',
    uz: { lat: 'Poyezd', cyr: 'Поезд' }, uzPhon: 'po-yezd',
    he: { voweled: 'רַכֶּבֶת', plain: 'רכבת' }, hePhon: 'ra-ke-vet',
    en: 'Train'
  },
  {
    id: 'w_station', category: 'transit',
    uz: { lat: 'Bekat', cyr: 'Бекат' }, uzPhon: 'be-kat',
    he: { voweled: 'תַּחֲנָה', plain: 'תחנה' }, hePhon: 'ta-cha-na',
    en: 'Stop / Station'
  },
  {
    id: 'w_street', category: 'transit',
    uz: { lat: 'Koʻcha', cyr: 'Кўча' }, uzPhon: 'koʻ-cha',
    he: { voweled: 'רְחוֹב', plain: 'רחוב' }, hePhon: 're-chov',
    en: 'Street'
  },
  {
    id: 'w_city', category: 'transit',
    uz: { lat: 'Shahar', cyr: 'Шаҳар' }, uzPhon: 'sha-har',
    he: { voweled: 'עִיר', plain: 'עיר' }, hePhon: 'ir',
    en: 'City'
  },
  {
    id: 'w_taxi', category: 'transit',
    uz: { lat: 'Taksi', cyr: 'Такси' }, uzPhon: 'tak-si',
    he: { voweled: 'מוֹנִית', plain: 'מונית' }, hePhon: 'mo-nit',
    en: 'Taxi'
  },
  {
    id: 'w_ticket', category: 'transit',
    uz: { lat: 'Chipta', cyr: 'Чипта' }, uzPhon: 'chip-ta',
    he: { voweled: 'כַּרְטִיס נְסִיעָה', plain: 'כרטיס נסיעה' }, hePhon: 'kar-tis ne-si-a',
    en: 'Transit ticket'
  },
  {
    id: 'w_ravkav', category: 'transit',
    uz: { lat: 'Rav-Kav kartasi', cyr: 'Рав-Кав картаси' }, uzPhon: 'rav-kav kar-ta-si',
    he: { voweled: 'רַב-קַו', plain: 'רב-קו' }, hePhon: 'rav-kav',
    en: 'Rav-Kav (Israel transit card)',
    note: {
      en: 'Essential in Israel! Every bus and train uses the Rav-Kav card (or transit app).',
      he: 'כרטיס התחבורה הציבורית בישראל — מילה חיונית במיוחד לשיחות יומיומיות.',
      uz: { lat: 'Isroilda barcha avtobus va poyezdlarda "Rav-Kav" kartasi ishlatiladi!', cyr: 'Исроилда барча автобус ва поездларда "Рав-Кав" картаси ишлатилади!' }
    }
  },
  {
    id: 'w_right', category: 'transit',
    uz: { lat: 'Oʻngga', cyr: 'Ўнгга' }, uzPhon: 'oʻng-ga',
    he: { voweled: 'יָמִינָה', plain: 'ימינה' }, hePhon: 'ya-mi-na',
    en: 'To the right'
  },
  {
    id: 'w_left', category: 'transit',
    uz: { lat: 'Chapga', cyr: 'Чапга' }, uzPhon: 'chap-ga',
    he: { voweled: 'שְׂמֹאלָה', plain: 'שמאלה' }, hePhon: 'smo-la',
    en: 'To the left'
  },
  {
    id: 'w_straight', category: 'transit',
    uz: { lat: 'Toʻgʻriga', cyr: 'Тўғрига' }, uzPhon: 'toʻgʻ-ri-ga',
    he: { voweled: 'יָשָׁר', plain: 'ישר' }, hePhon: 'ya-shar',
    en: 'Straight ahead'
  },
  {
    id: 'w_here', category: 'transit',
    uz: { lat: 'Bu yerda', cyr: 'Бу ерда' }, uzPhon: 'bu yer-da',
    he: { voweled: 'פֹּה', plain: 'פה' }, hePhon: 'po',
    en: 'Here'
  },
  {
    id: 'w_near', category: 'transit',
    uz: { lat: 'Yaqin', cyr: 'Яқин' }, uzPhon: 'ya-qin',
    he: { voweled: 'קָרוֹב', plain: 'קרוב' }, hePhon: 'ka-rov',
    en: 'Near / Close'
  },
  {
    id: 'w_far', category: 'transit',
    uz: { lat: 'Uzoq', cyr: 'Узоқ' }, uzPhon: 'u-zoq',
    he: { voweled: 'רָחוֹק', plain: 'רחוק' }, hePhon: 'ra-chok',
    en: 'Far'
  },
  {
    id: 'w_car', category: 'transit',
    uz: { lat: 'Mashina', cyr: 'Машина' }, uzPhon: 'ma-shi-na',
    he: { voweled: 'מְכוֹנִית', plain: 'מכונית' }, hePhon: 'me-cho-nit',
    en: 'Car'
  },
  {
    id: 'w_road', category: 'transit',
    uz: { lat: 'Yoʻl', cyr: 'Йўл' }, uzPhon: 'yoʻl',
    he: { voweled: 'דֶּרֶךְ', plain: 'דרך' }, hePhon: 'de-rech',
    en: 'Road / Way'
  },
  {
    id: 'p_where_bus_stop', category: 'transit',
    uz: { lat: 'Avtobus bekati qayerda?', cyr: 'Автобус бекати қаерда?' }, uzPhon: 'av-to-bus be-ka-ti qa-yer-da',
    he: { voweled: 'אֵיפֹה תַּחֲנַת הָאוֹטוֹבּוּס?', plain: 'איפה תחנת האוטובוס?' }, hePhon: 'ei-fo ta-cha-nat ha-o-to-bus',
    en: 'Where is the bus stop?'
  },
  {
    id: 'p_bus_to_center', category: 'transit',
    uz: { lat: 'Bu avtobus markazga boradimi?', cyr: 'Бу автобус марказга борадими?' }, uzPhon: 'bu av-to-bus mar-kaz-ga bo-ra-di-mi',
    he: { voweled: 'הָאוֹטוֹבּוּס הַזֶּה מַגִּיעַ לַמֶּרְכָּז?', plain: 'האוטובוס הזה מגיע למרכז?' }, hePhon: 'ha-o-to-bus ha-ze ma-gi-a la-mer-kaz',
    en: 'Does this bus go to the center?'
  },
  {
    id: 'p_get_off_here', category: 'transit',
    uz: { lat: 'Men shu bekatda tushaman', cyr: 'Мен шу бекатда тушаман' }, uzPhon: 'men shu be-kat-da tu-sha-man',
    he: { voweled: 'אֲנִי יוֹרֵד בַּתַּחֲנָה הַזֹּאת', plain: 'אני יורד בתחנה הזאת' }, hePhon: 'a-ni yo-red ba-ta-cha-na ha-zot',
    en: 'I am getting off at this stop'
  },
  {
    id: 'p_turn_right', category: 'transit',
    uz: { lat: 'Toʻgʻriga yuring, keyin oʻngga buriling', cyr: 'Тўғрига юринг, кейин ўнгга бурилинг' }, uzPhon: 'toʻgʻ-ri-ga yu-ring, ke-yin oʻng-ga bu-ri-ling',
    he: { voweled: 'תֵּלֵךְ יָשָׁר וְאָז תִּפְנֶה יָמִינָה', plain: 'תלך ישר ואז תפנה ימינה' }, hePhon: 'te-lech ya-shar ve-az tif-ne ya-mi-na',
    en: 'Go straight, then turn right'
  },
  {
    id: 'p_is_it_far', category: 'transit',
    uz: { lat: 'Bu yerdan uzoqmi?', cyr: 'Бу ердан узоқми?' }, uzPhon: 'bu yer-dan u-zoq-mi',
    he: { voweled: 'זֶה רָחוֹק מִפֹּה?', plain: 'זה רחוק מפה?' }, hePhon: 'ze ra-chok mi-po',
    en: 'Is it far from here?'
  },
  {
    id: 'p_charge_ravkav', category: 'transit',
    uz: { lat: 'Rav-Kavni toʻldirmoqchiman', cyr: 'Рав-Кавни тўлдирмоқчиман' }, uzPhon: 'rav-kav-ni toʻl-dir-moq-chi-man',
    he: { voweled: 'אֲנִי רוֹצֶה לְהַטְעִין אֶת הָרַב-קַו', plain: 'אני רוצה להטעין את הרב-קו' }, hePhon: 'a-ni ro-tze le-hat-in et ha-rav-kav',
    en: 'I want to top up my Rav-Kav'
  },

  // ==================== UNIT 9: FOOD, CAFÉ & EATING TOGETHER ====================
  {
    id: 'w_food', category: 'food',
    uz: { lat: 'Ovqat', cyr: 'Овқат' }, uzPhon: 'ov-qat',
    he: { voweled: 'אֹכֶל', plain: 'אוכל' }, hePhon: 'o-chel',
    en: 'Food / Meal'
  },
  {
    id: 'w_breakfast', category: 'food',
    uz: { lat: 'Nonushta', cyr: 'Нонушта' }, uzPhon: 'no-nush-ta',
    he: { voweled: 'אֲרוּחַת בֹּקֶר', plain: 'ארוחת בוקר' }, hePhon: 'a-ru-chat bo-ker',
    en: 'Breakfast'
  },
  {
    id: 'w_lunch', category: 'food',
    uz: { lat: 'Tushlik', cyr: 'Тушлик' }, uzPhon: 'tush-lik',
    he: { voweled: 'אֲרוּחַת צָהֳרַיִם', plain: 'ארוחת צהריים' }, hePhon: 'a-ru-chat tzo-ho-ra-yim',
    en: 'Lunch'
  },
  {
    id: 'w_dinner', category: 'food',
    uz: { lat: 'Kechki ovqat', cyr: 'Кечки овқат' }, uzPhon: 'kech-ki ov-qat',
    he: { voweled: 'אֲרוּחַת עֶרֶב', plain: 'ארוחת ערב' }, hePhon: 'a-ru-chat e-rev',
    en: 'Dinner'
  },
  {
    id: 'w_coffee', category: 'food', cognate: true,
    uz: { lat: 'Qahva', cyr: 'Қаҳва' }, uzPhon: 'qah-va',
    he: { voweled: 'קָפֶה', plain: 'קפה' }, hePhon: 'ka-fe',
    en: 'Coffee'
  },
  {
    id: 'w_juice', category: 'food',
    uz: { lat: 'Sharbat', cyr: 'Шарбат' }, uzPhon: 'shar-bat',
    he: { voweled: 'מִיץ', plain: 'מיץ' }, hePhon: 'mitz',
    en: 'Juice'
  },
  {
    id: 'w_meat', category: 'food',
    uz: { lat: 'Goʻsht', cyr: 'Гўшт' }, uzPhon: 'goʻsht',
    he: { voweled: 'בָּשָׂר', plain: 'בשר' }, hePhon: 'ba-sar',
    en: 'Meat'
  },
  {
    id: 'w_chicken', category: 'food',
    uz: { lat: 'Tovuq', cyr: 'Товуқ' }, uzPhon: 'to-vuq',
    he: { voweled: 'עוֹף', plain: 'עוף' }, hePhon: 'of',
    en: 'Chicken'
  },
  {
    id: 'w_fish', category: 'food',
    uz: { lat: 'Baliq', cyr: 'Балиқ' }, uzPhon: 'ba-liq',
    he: { voweled: 'דָּג', plain: 'דג' }, hePhon: 'dag',
    en: 'Fish'
  },
  {
    id: 'w_rice', category: 'food',
    uz: { lat: 'Guruch', cyr: 'Гуруч' }, uzPhon: 'gu-ruch',
    he: { voweled: 'אֹרֶז', plain: 'אורז' }, hePhon: 'o-rez',
    en: 'Rice'
  },
  {
    id: 'w_salad', category: 'food', cognate: true,
    uz: { lat: 'Salat', cyr: 'Салат' }, uzPhon: 'sa-lat',
    he: { voweled: 'סָלָט', plain: 'סלט' }, hePhon: 'sa-lat',
    en: 'Salad'
  },
  {
    id: 'w_soup', category: 'food',
    uz: { lat: 'Shoʻrva', cyr: 'Шўрва' }, uzPhon: 'shoʻr-va',
    he: { voweled: 'מָרָק', plain: 'מרק' }, hePhon: 'ma-rak',
    en: 'Soup'
  },
  {
    id: 'w_delicious', category: 'food',
    uz: { lat: 'Mazali', cyr: 'Мазали' }, uzPhon: 'ma-za-li',
    he: { voweled: 'טָעִים', plain: 'טעים' }, hePhon: 'ta-im',
    en: 'Delicious / Tasty'
  },
  {
    id: 'w_hot', category: 'food',
    uz: { lat: 'Issiq', cyr: 'Иссиқ' }, uzPhon: 'is-siq',
    he: { voweled: 'חַם', plain: 'חם' }, hePhon: 'cham',
    en: 'Hot / Warm'
  },
  {
    id: 'w_cold', category: 'food',
    uz: { lat: 'Sovuq', cyr: 'Совуқ' }, uzPhon: 'so-vuq',
    he: { voweled: 'קַר', plain: 'קר' }, hePhon: 'kar',
    en: 'Cold'
  },
  {
    id: 'w_sweet', category: 'food',
    uz: { lat: 'Shirin', cyr: 'Ширин' }, uzPhon: 'shi-rin',
    he: { voweled: 'מָתוֹק', plain: 'מתוק' }, hePhon: 'ma-tok',
    en: 'Sweet'
  },
  {
    id: 'w_spicy', category: 'food',
    uz: { lat: 'Achchiq', cyr: 'Аччиқ' }, uzPhon: 'ach-chiq',
    he: { voweled: 'חָרִיף', plain: 'חריף' }, hePhon: 'cha-rif',
    en: 'Spicy'
  },
  {
    id: 'w_kosher', category: 'food',
    uz: { lat: 'Koser', cyr: 'Косер' }, uzPhon: 'ko-ser',
    he: { voweled: 'כָּשֵׁר', plain: 'כשר' }, hePhon: 'ka-sher',
    en: 'Kosher'
  },
  {
    id: 'w_menu', category: 'food',
    uz: { lat: 'Menyu', cyr: 'Меню' }, uzPhon: 'men-yu',
    he: { voweled: 'תַּפְרִיט', plain: 'תפריט' }, hePhon: 'taf-rit',
    en: 'Menu'
  },
  {
    id: 'w_bill', category: 'food',
    uz: { lat: 'Hisob', cyr: 'Ҳисоб' }, uzPhon: 'hi-sob',
    he: { voweled: 'חֶשְׁבּוֹן', plain: 'חשבון' }, hePhon: 'chesh-bon',
    en: 'Bill / Check',
    cognate: true,
    note: {
      en: 'Another shared root! Uzbek "hisob" and Hebrew "cheshbon" (חֶשְׁבּוֹן) both come from the H-S-B root for counting/calculating!',
      he: 'עוד שורש משותף! Hisob באוזבקית ו"חשבון" בעברית מגיעים מאותו שורש ח-ש-ב!',
      uz: { lat: 'Oʻxshash ildiz! "Hisob" va ibroniycha "חֶשְׁבּוֹן" (xeshbon) bir xil ildizga ega!', cyr: 'Ўхшаш илдиз! "Ҳисоб" ва ибронийча "חֶשְׁבּוֹן" (хешбон) бир хил илдизга эга!' }
    }
  },
  {
    id: 'p_want_coffee', category: 'food',
    uz: { lat: 'Qahva yoki choy ichasizmi?', cyr: 'Қаҳва ёки чой ичасизми?' }, uzPhon: 'qah-va yo-ki choy i-cha-siz-mi',
    he: { voweled: 'רוֹצֶה קָפֶה אוֹ תֵּה?', plain: 'רוצה קפה או תה?' }, hePhon: 'ro-tze ka-fe o te',
    en: 'Would you like coffee or tea?'
  },
  {
    id: 'p_very_tasty', category: 'food',
    uz: { lat: 'Bu ovqat juda mazali!', cyr: 'Бу овқат жуда мазали!' }, uzPhon: 'bu ov-qat ju-da ma-za-li',
    he: { voweled: 'הָאֹכֶל הַזֶּה טָעִים מְאוֹד!', plain: 'האוכל הזה טעים מאוד!' }, hePhon: 'ha-o-chel ha-ze ta-im me-od',
    en: 'This food is very delicious!'
  },
  {
    id: 'p_bill_please', category: 'food',
    uz: { lat: 'Iltimos, hisobni bering', cyr: 'Илтимос, ҳисобни беринг' }, uzPhon: 'il-ti-mos, hi-sob-ni be-ring',
    he: { voweled: 'אֶפְשָׁר חֶשְׁבּוֹן בְּבַקָּשָׁה?', plain: 'אפשר חשבון בבקשה?' }, hePhon: 'ef-shar chesh-bon be-va-ka-sha',
    en: 'Can I have the bill, please?'
  },
  {
    id: 'p_without_sugar', category: 'food',
    uz: { lat: 'Shakarsiz, iltimos', cyr: 'Шакарсиз, илтимос' }, uzPhon: 'sha-kar-siz, il-ti-mos',
    he: { voweled: 'בְּלִי סֻכָּר, בְּבַקָּשָׁה', plain: 'בלי סוכר, בבקשה' }, hePhon: 'bli su-kar, be-va-ka-sha',
    en: 'Without sugar, please'
  },
  {
    id: 'p_bon_appetit', category: 'food',
    uz: { lat: 'Yoqimli ishtaha!', cyr: 'Ёқимли иштаҳа!' }, uzPhon: 'yo-qim-li ish-ta-ha',
    he: { voweled: 'בְּתֵאָבוֹן!', plain: 'בתיאבון!' }, hePhon: 'be-te-a-von',
    en: 'Enjoy your meal!'
  },

  // ==================== UNIT 10: AT HOME & EVERYDAY OBJECTS ====================
  {
    id: 'w_room', category: 'home',
    uz: { lat: 'Xona', cyr: 'Хона' }, uzPhon: 'xo-na',
    he: { voweled: 'חֶדֶר', plain: 'חדר' }, hePhon: 'che-der',
    en: 'Room'
  },
  {
    id: 'w_kitchen', category: 'home',
    uz: { lat: 'Oshxona', cyr: 'Ошхона' }, uzPhon: 'osh-xo-na',
    he: { voweled: 'מִטְבָּח', plain: 'מטבח' }, hePhon: 'mit-bach',
    en: 'Kitchen'
  },
  {
    id: 'w_bathroom', category: 'home',
    uz: { lat: 'Hammom', cyr: 'Ҳаммом' }, uzPhon: 'ham-mom',
    he: { voweled: 'חֲדַר אַמְבַּטְיָה', plain: 'חדר אמבטיה' }, hePhon: 'cha-dar am-bat-ya',
    en: 'Bathroom'
  },
  {
    id: 'w_door', category: 'home',
    uz: { lat: 'Eshik', cyr: 'Эшик' }, uzPhon: 'e-shik',
    he: { voweled: 'דֶּלֶת', plain: 'דלת' }, hePhon: 'de-let',
    en: 'Door'
  },
  {
    id: 'w_window', category: 'home',
    uz: { lat: 'Deraza', cyr: 'Дераза' }, uzPhon: 'de-ra-za',
    he: { voweled: 'חַלּוֹן', plain: 'חלון' }, hePhon: 'cha-lon',
    en: 'Window'
  },
  {
    id: 'w_key', category: 'home',
    uz: { lat: 'Kalit', cyr: 'Калит' }, uzPhon: 'ka-lit',
    he: { voweled: 'מַפְתֵּחַ', plain: 'מפתח' }, hePhon: 'maf-te-ach',
    en: 'Key'
  },
  {
    id: 'w_table', category: 'home',
    uz: { lat: 'Stol', cyr: 'Стол' }, uzPhon: 'stol',
    he: { voweled: 'שֻׁלְחָן', plain: 'שולחן' }, hePhon: 'shul-chan',
    en: 'Table'
  },
  {
    id: 'w_chair', category: 'home',
    uz: { lat: 'Stul', cyr: 'Стул' }, uzPhon: 'stul',
    he: { voweled: 'כִּסֵּא', plain: 'כיסא' }, hePhon: 'ki-se',
    en: 'Chair'
  },
  {
    id: 'w_bed', category: 'home',
    uz: { lat: 'Karavot', cyr: 'Каравот' }, uzPhon: 'ka-ra-vot',
    he: { voweled: 'מִטָּה', plain: 'מיטה' }, hePhon: 'mi-ta',
    en: 'Bed'
  },
  {
    id: 'w_light', category: 'home',
    uz: { lat: 'Chiroq', cyr: 'Чироқ' }, uzPhon: 'chi-roq',
    he: { voweled: 'אוֹר', plain: 'אור' }, hePhon: 'or',
    en: 'Light / Lamp'
  },
  {
    id: 'w_ac', category: 'home',
    uz: { lat: 'Konditsioner', cyr: 'Кондиционер' }, uzPhon: 'kon-dit-si-o-ner',
    he: { voweled: 'מַזְגָּן', plain: 'מזגן' }, hePhon: 'maz-gan',
    en: 'Air conditioner (essential in Israel!)'
  },
  {
    id: 'w_fridge', category: 'home',
    uz: { lat: 'Muzlatgich', cyr: 'Музлатгич' }, uzPhon: 'muz-lat-gich',
    he: { voweled: 'מְקָרֵר', plain: 'מקרר' }, hePhon: 'me-ka-rer',
    en: 'Refrigerator'
  },
  {
    id: 'w_clothes', category: 'home',
    uz: { lat: 'Kiyim', cyr: 'Кийим' }, uzPhon: 'ki-yim',
    he: { voweled: 'בְּגָדִים', plain: 'בגדים' }, hePhon: 'bga-dim',
    en: 'Clothes'
  },
  {
    id: 'w_clean', category: 'home',
    uz: { lat: 'Toza', cyr: 'Тоза' }, uzPhon: 'to-za',
    he: { voweled: 'נָקִי', plain: 'נקי' }, hePhon: 'na-ki',
    en: 'Clean'
  },
  {
    id: 'w_open_adj', category: 'home',
    uz: { lat: 'Ochiq', cyr: 'Очиқ' }, uzPhon: 'o-chiq',
    he: { voweled: 'פָּתוּחַ', plain: 'פתוח' }, hePhon: 'pa-tu-ach',
    en: 'Open'
  },
  {
    id: 'w_closed_adj', category: 'home',
    uz: { lat: 'Yopiq', cyr: 'Ёпиқ' }, uzPhon: 'yo-piq',
    he: { voweled: 'סָגוּר', plain: 'סגור' }, hePhon: 'sa-gur',
    en: 'Closed'
  },
  {
    id: 'p_open_door', category: 'home',
    uz: { lat: 'Iltimos, eshikni oching', cyr: 'Илтимос, эшикни очинг' }, uzPhon: 'il-ti-mos, e-shik-ni o-ching',
    he: { voweled: 'בְּבַקָּשָׁה תִּפְתַּח אֶת הַדֶּלֶת', plain: 'בבקשה תפתח את הדלת' }, hePhon: 'be-va-ka-sha tif-tach et ha-de-let',
    en: 'Please open the door'
  },
  {
    id: 'p_close_window', category: 'home',
    uz: { lat: 'Derazani yoping', cyr: 'Деразани ёпинг' }, uzPhon: 'de-ra-za-ni yo-ping',
    he: { voweled: 'תִּסְגֹּר אֶת הַחַלּוֹן', plain: 'תסגור את החלון' }, hePhon: 'tis-gor et ha-cha-lon',
    en: 'Close the window'
  },
  {
    id: 'p_where_key', category: 'home',
    uz: { lat: 'Mening kalitim qayerda?', cyr: 'Менинг калитим қаерда?' }, uzPhon: 'me-ning ka-li-tim qa-yer-da',
    he: { voweled: 'אֵיפֹה הַמַּפְתֵּחַ שֶׁלִּי?', plain: 'איפה המפתח שלי?' }, hePhon: 'ei-fo ha-maf-te-ach she-li',
    en: 'Where is my key?'
  },
  {
    id: 'p_ac_broken', category: 'home',
    uz: { lat: 'Konditsioner ishlamayapti', cyr: 'Кондиционер ишламаяпти' }, uzPhon: 'kon-dit-si-o-ner ish-la-ma-yap-ti',
    he: { voweled: 'הַמַּזְגָּן לֹא עוֹבֵד', plain: 'המזגן לא עובד' }, hePhon: 'ha-maz-gan lo o-ved',
    en: 'The air conditioner is not working'
  },
  {
    id: 'p_i_live_here', category: 'home',
    uz: { lat: 'Men shu uyda yashayman', cyr: 'Мен шу уйда яшайман' }, uzPhon: 'men shu uy-da ya-shay-man',
    he: { voweled: 'אֲנִי גָּר בַּבַּיִת הַזֶּה', plain: 'אני גר בבית הזה' }, hePhon: 'a-ni gar ba-ba-yit ha-ze',
    en: 'I live in this house'
  },

  // ==================== UNIT 11: FAMILY, FRIENDS & PEOPLE ====================
  {
    id: 'w_family', category: 'family',
    uz: { lat: 'Oila', cyr: 'Оила' }, uzPhon: 'o-i-la',
    he: { voweled: 'מִשְׁפָּחָה', plain: 'משפחה' }, hePhon: 'mish-pa-cha',
    en: 'Family'
  },
  {
    id: 'w_husband', category: 'family',
    uz: { lat: 'Er', cyr: 'Эр' }, uzPhon: 'er',
    he: { voweled: 'בַּעַל', plain: 'בעל' }, hePhon: 'ba-al',
    en: 'Husband'
  },
  {
    id: 'w_wife', category: 'family',
    uz: { lat: 'Xotin', cyr: 'Хотин' }, uzPhon: 'xo-tin',
    he: { voweled: 'אִשָּׁה', plain: 'אישה' }, hePhon: 'i-sha',
    en: 'Wife / Woman'
  },
  {
    id: 'w_man', category: 'family',
    uz: { lat: 'Erkak', cyr: 'Эркак' }, uzPhon: 'er-kak',
    he: { voweled: 'גֶּבֶר', plain: 'גבר' }, hePhon: 'ge-ver',
    en: 'Man'
  },
  {
    id: 'w_child', category: 'family',
    uz: { lat: 'Bola', cyr: 'Бола' }, uzPhon: 'bo-la',
    he: { voweled: 'יֶלֶד', plain: 'ילד' }, hePhon: 'ye-led',
    en: 'Child / Boy'
  },
  {
    id: 'w_son', category: 'family',
    uz: { lat: 'Oʻgʻil', cyr: 'Ўғил' }, uzPhon: 'oʻ-gʻil',
    he: { voweled: 'בֵּן', plain: 'בן' }, hePhon: 'ben',
    en: 'Son'
  },
  {
    id: 'w_daughter', category: 'family',
    uz: { lat: 'Qiz', cyr: 'Қиз' }, uzPhon: 'qiz',
    he: { voweled: 'בַּת', plain: 'בת' }, hePhon: 'bat',
    en: 'Daughter / Girl'
  },
  {
    id: 'w_brother', category: 'family',
    uz: { lat: 'Aka', cyr: 'Ака' }, uzPhon: 'a-ka',
    he: { voweled: 'אָח', plain: 'אח' }, hePhon: 'ach',
    en: 'Brother (UZ: older brother / polite address)',
    note: {
      en: 'In Uzbek, calling a man "aka" (older brother) or a woman "opa" (older sister) is the warmest, most respectful way to address friends & colleagues!',
      he: 'באוזבקית פונים בחום ובכבוד לגבר ב־aka (אח גדול) ולאישה ב־opa (אחות גדולה), גם לחברים קרובים!',
      uz: { lat: 'Ibroniychada katta/kichik farqi yoʻq — barcha aka-ukalar "אָח" (ax), opa-singillar "אָחוֹת" (axot)!', cyr: 'Ибронийчада катта/кичик фарқи йўқ — барча ака-укалар "אָח" (ах), опа-сингиллар "אָחוֹת" (ахот)!' }
    }
  },
  {
    id: 'w_sister', category: 'family',
    uz: { lat: 'Opa', cyr: 'Опа' }, uzPhon: 'o-pa',
    he: { voweled: 'אָחוֹת', plain: 'אחות' }, hePhon: 'a-chot',
    en: 'Sister (UZ: older sister / polite address)'
  },
  {
    id: 'w_friend', category: 'family',
    uz: { lat: 'Doʻst', cyr: 'Дўст' }, uzPhon: 'doʻst',
    he: { voweled: 'חָבֵר', plain: 'חבר' }, hePhon: 'cha-ver',
    en: 'Friend'
  },
  {
    id: 'w_neighbor', category: 'family',
    uz: { lat: 'Qoʻshni', cyr: 'Қўшни' }, uzPhon: 'qoʻsh-ni',
    he: { voweled: 'שָׁכֵן', plain: 'שכן' }, hePhon: 'sha-chen',
    en: 'Neighbor'
  },
  {
    id: 'w_person', category: 'family',
    uz: { lat: 'Odam', cyr: 'Одам' }, uzPhon: 'o-dam',
    he: { voweled: 'אָדָם', plain: 'אדם' }, hePhon: 'a-dam',
    en: 'Person / Human',
    cognate: true,
    note: {
      en: 'Identical ancient root! Uzbek "odam" = Hebrew "adam" (אָדָם)!',
      he: 'בדיוק אותה מילה! Odam באוזבקית = אדם בעברית!',
      uz: { lat: 'Bir xil soʻz! "Odam" = ibroniycha "אָדָם" (adam)!', cyr: 'Бир хил сўз! "Одам" = ибронийча "אָדָם" (адам)!' }
    }
  },
  {
    id: 'w_we', category: 'family',
    uz: { lat: 'Biz', cyr: 'Биз' }, uzPhon: 'biz',
    he: { voweled: 'אֲנַחְנוּ', plain: 'אנחנו' }, hePhon: 'a-nach-nu',
    en: 'We'
  },
  {
    id: 'w_he_she', category: 'family',
    uz: { lat: 'U', cyr: 'У' }, uzPhon: 'u',
    he: { voweled: 'הוּא', plain: 'הוא' }, hePhon: 'hu',
    en: 'He (UZ: he / she — gender-neutral!)'
  },
  {
    id: 'w_she', category: 'family',
    uz: { lat: 'U (ayol)', cyr: 'У (аёл)' }, uzPhon: 'u',
    he: { voweled: 'הִיא', plain: 'היא' }, hePhon: 'hi',
    en: 'She'
  },
  {
    id: 'w_they', category: 'family',
    uz: { lat: 'Ular', cyr: 'Улар' }, uzPhon: 'u-lar',
    he: { voweled: 'הֵם', plain: 'הם' }, hePhon: 'hem',
    en: 'They'
  },
  {
    id: 'p_my_family', category: 'family',
    uz: { lat: 'Mening oilam Oʻzbekistonda', cyr: 'Менинг оилам Ўзбекистонда' }, uzPhon: 'me-ning o-i-lam oʻz-be-kis-ton-da',
    he: { voweled: 'הַמִּשְׁפָּחָה שֶׁלִּי בְּאוּזְבֵּקִיסְטָן', plain: 'המשפחה שלי באוזבקיסטן' }, hePhon: 'ha-mish-pa-cha she-li be-uz-be-kis-tan',
    en: 'My family is in Uzbekistan'
  },
  {
    id: 'p_two_kids', category: 'family',
    uz: { lat: 'Mening ikki bolam bor', cyr: 'Менинг икки болам бор' }, uzPhon: 'me-ning ik-ki bo-lam bor',
    he: { voweled: 'יֵשׁ לִי שְׁנֵי יְלָדִים', plain: 'יש לי שני ילדים' }, hePhon: 'yesh li shnei ye-la-dim',
    en: 'I have two children'
  },
  {
    id: 'p_he_is_friend', category: 'family',
    uz: { lat: 'U mening yaxshi doʻstim', cyr: 'У менинг яхши дўстим' }, uzPhon: 'u me-ning yax-shi doʻs-tim',
    he: { voweled: 'הוּא חָבֵר טוֹב שֶׁלִּי', plain: 'הוא חבר טוב שלי' }, hePhon: 'hu cha-ver tov she-li',
    en: 'He is my good friend'
  },
  {
    id: 'p_how_is_family', category: 'family',
    uz: { lat: 'Oilangiz qalay?', cyr: 'Оилангиз қалай?' }, uzPhon: 'o-i-lan-giz qa-lay',
    he: { voweled: 'מָה שְׁלוֹם הַמִּשְׁפָּחָה?', plain: 'מה שלום המשפחה?' }, hePhon: 'ma shlom ha-mish-pa-cha',
    en: 'How is your family?'
  },

  // ==================== UNIT 12: WORK, HELPING & MESSAGES ====================
  {
    id: 'w_work', category: 'work',
    uz: { lat: 'Ish', cyr: 'Иш' }, uzPhon: 'ish',
    he: { voweled: 'עֲבוֹדָה', plain: 'עבודה' }, hePhon: 'a-vo-da',
    en: 'Work / Job'
  },
  {
    id: 'w_help', category: 'work',
    uz: { lat: 'Yordam', cyr: 'Ёрдам' }, uzPhon: 'yor-dam',
    he: { voweled: 'עֶזְרָה', plain: 'עזרה' }, hePhon: 'ez-ra',
    en: 'Help'
  },
  {
    id: 'w_problem', category: 'work',
    uz: { lat: 'Muammo', cyr: 'Муаммо' }, uzPhon: 'mu-am-mo',
    he: { voweled: 'בְּעָיָה', plain: 'בעיה' }, hePhon: 'be-a-ya',
    en: 'Problem'
  },
  {
    id: 'w_ready', category: 'work',
    uz: { lat: 'Tayyor', cyr: 'Тайёр' }, uzPhon: 'tay-yor',
    he: { voweled: 'מוּכָן', plain: 'מוכן' }, hePhon: 'mu-chan',
    en: 'Ready'
  },
  {
    id: 'w_busy', category: 'work',
    uz: { lat: 'Band', cyr: 'Банд' }, uzPhon: 'band',
    he: { voweled: 'עָסוּק', plain: 'עסוק' }, hePhon: 'a-suk',
    en: 'Busy'
  },
  {
    id: 'w_free_time', category: 'work',
    uz: { lat: 'Boʻsh', cyr: 'Бўш' }, uzPhon: 'boʻsh',
    he: { voweled: 'פָּנוּי', plain: 'פנוי' }, hePhon: 'pa-nui',
    en: 'Free / Available'
  },
  {
    id: 'w_message', category: 'work',
    uz: { lat: 'Xabar', cyr: 'Хабар' }, uzPhon: 'xa-bar',
    he: { voweled: 'הוֹדָעָה', plain: 'הודעה' }, hePhon: 'ho-da-a',
    en: 'Message'
  },
  {
    id: 'w_call', category: 'work',
    uz: { lat: 'Qoʻngʻiroq', cyr: 'Қўнғироқ' }, uzPhon: 'qoʻngʻ-i-roq',
    he: { voweled: 'שִׂיחָה', plain: 'שיחה' }, hePhon: 'si-cha',
    en: 'Phone call'
  },
  {
    id: 'w_of_course', category: 'work',
    uz: { lat: 'Albatta', cyr: 'Албатта' }, uzPhon: 'al-bat-ta',
    he: { voweled: 'בֶּטַח', plain: 'בטח' }, hePhon: 'be-tach',
    en: 'Of course / Sure'
  },
  {
    id: 'w_maybe', category: 'work',
    uz: { lat: 'Balki', cyr: 'Балки' }, uzPhon: 'bal-ki',
    he: { voweled: 'אוּלַי', plain: 'אולי' }, hePhon: 'u-lai',
    en: 'Maybe'
  },
  {
    id: 'w_wait', category: 'work',
    uz: { lat: 'Kuting', cyr: 'Кутинг' }, uzPhon: 'ku-ting',
    he: { voweled: 'רֶגַע', plain: 'רגע' }, hePhon: 're-ga',
    en: 'Wait a moment'
  },
  {
    id: 'w_day_off', category: 'work',
    uz: { lat: 'Dam olish kuni', cyr: 'Дам олиш куни' }, uzPhon: 'dam o-lish ku-ni',
    he: { voweled: 'יוֹם חֹפֶשׁ', plain: 'יום חופש' }, hePhon: 'yom cho-fesh',
    en: 'Day off'
  },
  {
    id: 'p_can_you_help', category: 'work',
    uz: { lat: 'Menga yordam bera olasizmi?', cyr: 'Менга ёрдам бера оласизми?' }, uzPhon: 'men-ga yor-dam be-ra o-la-siz-mi',
    he: { voweled: 'אַתָּה יָכוֹל לַעֲזֹר לִי?', plain: 'אתה יכול לעזור לי?' }, hePhon: 'a-ta ya-chol la-a-zor li',
    en: 'Can you help me?'
  },
  {
    id: 'p_no_problem', category: 'work',
    uz: { lat: 'Hechqisi yoʻq, muammo emas', cyr: 'Ҳечқиси йўқ, муаммо эмас' }, uzPhon: 'hech-qi-si yoʻq, mu-am-mo e-mas',
    he: { voweled: 'אֵין בְּעָיָה', plain: 'אין בעיה' }, hePhon: 'ein be-a-ya',
    en: 'No problem'
  },
  {
    id: 'p_dont_worry', category: 'work',
    uz: { lat: 'Xavotir olmang', cyr: 'Хавотир олманг' }, uzPhon: 'xa-vo-tir ol-mang',
    he: { voweled: 'אַל תִּדְאַג', plain: 'אל תדאג' }, hePhon: 'al tid-ag',
    en: 'Do not worry'
  },
  {
    id: 'p_call_you', category: 'work',
    uz: { lat: 'Keyinroq qoʻngʻiroq qilaman', cyr: 'Кейинроқ қўнғироқ қиламан' }, uzPhon: 'ke-yin-roq qoʻngʻ-i-roq qi-la-man',
    he: { voweled: 'אֶתְקַשֵּׁר אֵלֶיךָ אַחַר כָּךְ', plain: 'אתקשר אליך אחר כך' }, hePhon: 'et-ka-sher e-lei-cha a-char kach',
    en: 'I will call you later'
  },
  {
    id: 'p_send_message', category: 'work',
    uz: { lat: 'Menga xabar yozing', cyr: 'Менга хабар ёзинг' }, uzPhon: 'men-ga xa-bar yo-zing',
    he: { voweled: 'תִּשְׁלַח לִי הוֹדָעָה', plain: 'תשלח לי הודעה' }, hePhon: 'tish-lach li ho-da-a',
    en: 'Send me a message'
  },
  {
    id: 'p_i_am_busy', category: 'work',
    uz: { lat: 'Hozir ishda bandman', cyr: 'Ҳозир ишда бандман' }, uzPhon: 'ho-zir ish-da band-man',
    he: { voweled: 'אֲנִי עָסוּק בָּעֲבוֹדָה עַכְשָׁו', plain: 'אני עסוק בעבודה עכשיו' }, hePhon: 'a-ni a-suk ba-a-vo-da ach-shav',
    en: 'I am busy at work now'
  },
  {
    id: 'p_everything_ready', category: 'work',
    uz: { lat: 'Hammasi tayyor', cyr: 'Ҳаммаси тайёр' }, uzPhon: 'ham-ma-si tay-yor',
    he: { voweled: 'הַכֹּל מוּכָן', plain: 'הכל מוכן' }, hePhon: 'ha-kol mu-chan',
    en: 'Everything is ready'
  },

  // ==================== UNIT 13: DOCTOR & CLINIC (KUPAT HOLIM) ====================
  {
    id: 'w_doctor', category: 'doctor',
    uz: { lat: 'Shifokor', cyr: 'Шифокор' }, uzPhon: 'shi-fo-kor',
    he: { voweled: 'רוֹפֵא', plain: 'רופא' }, hePhon: 'ro-fe',
    en: 'Doctor'
  },
  {
    id: 'w_clinic', category: 'doctor',
    uz: { lat: 'Poliklinika', cyr: 'Поликлиника' }, uzPhon: 'po-li-kli-ni-ka',
    he: { voweled: 'קֻפַּת חוֹלִים', plain: 'קופת חולים' }, hePhon: 'ku-pat cho-lim',
    en: 'Health clinic (Kupat Holim)'
  },
  {
    id: 'w_hospital', category: 'doctor',
    uz: { lat: 'Kasalxona', cyr: 'Касалхона' }, uzPhon: 'ka-sal-xo-na',
    he: { voweled: 'בֵּית חוֹלִים', plain: 'בית חולים' }, hePhon: 'beit cho-lim',
    en: 'Hospital'
  },
  {
    id: 'w_stomach', category: 'doctor',
    uz: { lat: 'Qorin', cyr: 'Қорин' }, uzPhon: 'qo-rin',
    he: { voweled: 'בֶּטֶן', plain: 'בטן' }, hePhon: 'be-ten',
    en: 'Stomach'
  },
  {
    id: 'w_throat', category: 'doctor',
    uz: { lat: 'Tomoq', cyr: 'Томоқ' }, uzPhon: 'to-moq',
    he: { voweled: 'גָּרוֹן', plain: 'גרון' }, hePhon: 'ga-ron',
    en: 'Throat'
  },
  {
    id: 'w_back', category: 'doctor',
    uz: { lat: 'Bel', cyr: 'Бел' }, uzPhon: 'bel',
    he: { voweled: 'גַּב', plain: 'גב' }, hePhon: 'gav',
    en: 'Back'
  },
  {
    id: 'w_tooth', category: 'doctor',
    uz: { lat: 'Tish', cyr: 'Тиш' }, uzPhon: 'tish',
    he: { voweled: 'שֵׁן', plain: 'שן' }, hePhon: 'shen',
    en: 'Tooth'
  },
  {
    id: 'w_hand', category: 'doctor',
    uz: { lat: 'Qoʻl', cyr: 'Қўл' }, uzPhon: 'qoʻl',
    he: { voweled: 'יָד', plain: 'יד' }, hePhon: 'yad',
    en: 'Hand / Arm'
  },
  {
    id: 'w_leg', category: 'doctor',
    uz: { lat: 'Oyoq', cyr: 'Оёқ' }, uzPhon: 'o-yoq',
    he: { voweled: 'רֶגֶל', plain: 'רגל' }, hePhon: 're-gel',
    en: 'Leg / Foot'
  },
  {
    id: 'w_sick', category: 'doctor',
    uz: { lat: 'Kasal', cyr: 'Касал' }, uzPhon: 'ka-sal',
    he: { voweled: 'חוֹלֶה', plain: 'חולה' }, hePhon: 'cho-le',
    en: 'Sick / Ill'
  },
  {
    id: 'w_healthy', category: 'doctor',
    uz: { lat: 'Sogʻlom', cyr: 'Соғлом' }, uzPhon: 'sogʻ-lom',
    he: { voweled: 'בָּרִיא', plain: 'בריא' }, hePhon: 'ba-ri',
    en: 'Healthy'
  },
  {
    id: 'w_tired', category: 'doctor',
    uz: { lat: 'Charchagan', cyr: 'Чарчаган' }, uzPhon: 'char-cha-gan',
    he: { voweled: 'עָיֵף', plain: 'עייף' }, hePhon: 'a-yef',
    en: 'Tired'
  },
  {
    id: 'w_test_med', category: 'doctor',
    uz: { lat: 'Tekshiruv', cyr: 'Текширув' }, uzPhon: 'tek-shi-ruv',
    he: { voweled: 'בְּדִיקָה', plain: 'בדיקה' }, hePhon: 'bdi-ka',
    en: 'Medical checkup / Test'
  },
  {
    id: 'p_not_feeling_well', category: 'doctor',
    uz: { lat: 'Oʻzimni yaxshi his qilmayapman', cyr: 'Ўзимни яхши ҳис қилмаяпман' }, uzPhon: 'oʻ-zim-ni yax-shi his qil-ma-yap-man',
    he: { voweled: 'אֲנִי לֹא מַרְגִּישׁ טוֹב', plain: 'אני לא מרגיש טוב' }, hePhon: 'a-ni lo mar-gish tov',
    en: 'I am not feeling well'
  },
  {
    id: 'p_sore_throat', category: 'doctor',
    uz: { lat: 'Tomogʻim ogʻriyapti', cyr: 'Томоғим оғрияпти' }, uzPhon: 'to-mo-gʻim ogʻ-ri-yap-ti',
    he: { voweled: 'כּוֹאֵב לִי הַגָּרוֹן', plain: 'כואב לי הגרון' }, hePhon: 'ko-ev li ha-ga-ron',
    en: 'My throat hurts'
  },
  {
    id: 'p_book_appointment', category: 'doctor',
    uz: { lat: 'Shifokorga navbat olmoqchiman', cyr: 'Шифокорга навбат олмоқчиман' }, uzPhon: 'shi-fo-kor-ga nav-bat ol-moq-chi-man',
    he: { voweled: 'אֲנִי רוֹצֶה לִקְבֹּעַ תּוֹר לָרוֹפֵא', plain: 'אני רוצה לקבוע תור לרופא' }, hePhon: 'a-ni ro-tze lik-bo-a tor la-ro-fe',
    en: 'I want to book a doctor appointment'
  },
  {
    id: 'p_drink_water', category: 'doctor',
    uz: { lat: 'Koʻproq suv iching va dam oling', cyr: 'Кўпроқ сув ичинг ва дам олинг' }, uzPhon: 'koʻp-roq suv i-ching va dam o-ling',
    he: { voweled: 'תִּשְׁתֶּה הַרְבֵּה מַיִם וְתָנוּחַ', plain: 'תשתה הרבה מים ותנוח' }, hePhon: 'tish-te har-be ma-yim ve-ta-nu-ach',
    en: 'Drink plenty of water and rest'
  },
  {
    id: 'p_feel_better', category: 'doctor',
    uz: { lat: 'Tezroq sogʻayib keting!', cyr: 'Тезроқ соғайиб кетинг!' }, uzPhon: 'tez-roq so-gʻa-yib ke-ting',
    he: { voweled: 'תַּרְגִּישׁ טוֹב!', plain: 'תרגיש טוב!' }, hePhon: 'tar-gish tov',
    en: 'Feel better soon!'
  },

  // ==================== UNIT 14: ADJECTIVES, COLORS, WEATHER & FEELINGS ====================
  {
    id: 'w_big', category: 'adjectives',
    uz: { lat: 'Katta', cyr: 'Катта' }, uzPhon: 'kat-ta',
    he: { voweled: 'גָּדוֹל', plain: 'גדול' }, hePhon: 'ga-dol',
    en: 'Big / Large'
  },
  {
    id: 'w_small', category: 'adjectives',
    uz: { lat: 'Kichik', cyr: 'Кичик' }, uzPhon: 'ki-chik',
    he: { voweled: 'קָטָן', plain: 'קטן' }, hePhon: 'ka-tan',
    en: 'Small / Little'
  },
  {
    id: 'w_new', category: 'adjectives',
    uz: { lat: 'Yangi', cyr: 'Янги' }, uzPhon: 'yan-gi',
    he: { voweled: 'חָדָשׁ', plain: 'חדש' }, hePhon: 'cha-dash',
    en: 'New'
  },
  {
    id: 'w_old', category: 'adjectives',
    uz: { lat: 'Eski', cyr: 'Эски' }, uzPhon: 'es-ki',
    he: { voweled: 'יָשָׁן', plain: 'ישן' }, hePhon: 'ya-shan',
    en: 'Old (things)'
  },
  {
    id: 'w_cheap', category: 'adjectives',
    uz: { lat: 'Arzon', cyr: 'Арзон' }, uzPhon: 'ar-zon',
    he: { voweled: 'זוֹל', plain: 'זול' }, hePhon: 'zol',
    en: 'Cheap / Inexpensive'
  },
  {
    id: 'w_expensive', category: 'adjectives',
    uz: { lat: 'Qimmat', cyr: 'Қиммат' }, uzPhon: 'qim-mat',
    he: { voweled: 'יָקָר', plain: 'יקר' }, hePhon: 'ya-kar',
    en: 'Expensive'
  },
  {
    id: 'w_easy', category: 'adjectives',
    uz: { lat: 'Oson', cyr: 'Осон' }, uzPhon: 'o-son',
    he: { voweled: 'קַל', plain: 'קל' }, hePhon: 'kal',
    en: 'Easy / Light'
  },
  {
    id: 'w_hard', category: 'adjectives',
    uz: { lat: 'Qiyin', cyr: 'Қийин' }, uzPhon: 'qi-yin',
    he: { voweled: 'קָשֶׁה', plain: 'קשה' }, hePhon: 'ka-she',
    en: 'Hard / Difficult'
  },
  {
    id: 'w_fast', category: 'adjectives',
    uz: { lat: 'Tez', cyr: 'Тез' }, uzPhon: 'tez',
    he: { voweled: 'מָהִיר', plain: 'מהיר' }, hePhon: 'ma-hir',
    en: 'Fast / Quick'
  },
  {
    id: 'w_slow', category: 'adjectives',
    uz: { lat: 'Sekin', cyr: 'Секин' }, uzPhon: 'se-kin',
    he: { voweled: 'אִטִּי', plain: 'איטי' }, hePhon: 'i-ti',
    en: 'Slow'
  },
  {
    id: 'w_white', category: 'adjectives',
    uz: { lat: 'Oq', cyr: 'Оқ' }, uzPhon: 'oq',
    he: { voweled: 'לָבָן', plain: 'לבן' }, hePhon: 'la-van',
    en: 'White'
  },
  {
    id: 'w_black', category: 'adjectives',
    uz: { lat: 'Qora', cyr: 'Қора' }, uzPhon: 'qo-ra',
    he: { voweled: 'שָׁחוֹר', plain: 'שחור' }, hePhon: 'sha-chor',
    en: 'Black'
  },
  {
    id: 'w_red', category: 'adjectives',
    uz: { lat: 'Qizil', cyr: 'Қизил' }, uzPhon: 'qi-zil',
    he: { voweled: 'אָדֹם', plain: 'אדום' }, hePhon: 'a-dom',
    en: 'Red'
  },
  {
    id: 'w_blue', category: 'adjectives',
    uz: { lat: 'Koʻk', cyr: 'Кўк' }, uzPhon: 'koʻk',
    he: { voweled: 'כָּחֹל', plain: 'כחול' }, hePhon: 'ka-chol',
    en: 'Blue'
  },
  {
    id: 'w_green', category: 'adjectives',
    uz: { lat: 'Yashil', cyr: 'Яшил' }, uzPhon: 'ya-shil',
    he: { voweled: 'יָרֹק', plain: 'ירוק' }, hePhon: 'ya-rok',
    en: 'Green'
  },
  {
    id: 'w_sun', category: 'adjectives',
    uz: { lat: 'Quyosh', cyr: 'Қуёш' }, uzPhon: 'qu-yosh',
    he: { voweled: 'שֶׁמֶשׁ', plain: 'שמש' }, hePhon: 'she-mesh',
    en: 'Sun'
  },
  {
    id: 'w_rain', category: 'adjectives',
    uz: { lat: 'Yomgʻir', cyr: 'Ёмғир' }, uzPhon: 'yom-gʻir',
    he: { voweled: 'גֶּשֶׁם', plain: 'גשם' }, hePhon: 'ge-shem',
    en: 'Rain'
  },
  {
    id: 'w_wind', category: 'adjectives',
    uz: { lat: 'Shamol', cyr: 'Шамол' }, uzPhon: 'sha-mol',
    he: { voweled: 'רוּחַ', plain: 'רוח' }, hePhon: 'ru-ach',
    en: 'Wind'
  },
  {
    id: 'w_happy', category: 'adjectives',
    uz: { lat: 'Xursand', cyr: 'Хурсанд' }, uzPhon: 'xur-sand',
    he: { voweled: 'שָׂמֵחַ', plain: 'שמח' }, hePhon: 'sa-me-ach',
    en: 'Happy / Glad'
  },
  {
    id: 'w_hungry', category: 'adjectives',
    uz: { lat: 'Och', cyr: 'Оч' }, uzPhon: 'och',
    he: { voweled: 'רָעֵב', plain: 'רעב' }, hePhon: 'ra-ev',
    en: 'Hungry'
  },
  {
    id: 'w_thirsty', category: 'adjectives',
    uz: { lat: 'Chanqagan', cyr: 'Чанқаган' }, uzPhon: 'chan-qa-gan',
    he: { voweled: 'צָמֵא', plain: 'צמא' }, hePhon: 'tza-me',
    en: 'Thirsty'
  },
  {
    id: 'w_important', category: 'adjectives',
    uz: { lat: 'Muhim', cyr: 'Муҳим' }, uzPhon: 'mu-him',
    he: { voweled: 'חָשׁוּב', plain: 'חשוב' }, hePhon: 'cha-shuv',
    en: 'Important'
  },
  {
    id: 'w_correct', category: 'adjectives',
    uz: { lat: 'Toʻgʻri', cyr: 'Тўғри' }, uzPhon: 'toʻgʻ-ri',
    he: { voweled: 'נָכוֹן', plain: 'נכון' }, hePhon: 'na-chon',
    en: 'Correct / True'
  },
  {
    id: 'w_bad', category: 'adjectives',
    uz: { lat: 'Yomon', cyr: 'Ёмон' }, uzPhon: 'yo-mon',
    he: { voweled: 'רַע', plain: 'רע' }, hePhon: 'ra',
    en: 'Bad'
  },
  {
    id: 'w_more', category: 'adjectives',
    uz: { lat: 'Yana', cyr: 'Яна' }, uzPhon: 'ya-na',
    he: { voweled: 'עוֹד', plain: 'עוד' }, hePhon: 'od',
    en: 'More / Again'
  },
  {
    id: 'w_together', category: 'adjectives',
    uz: { lat: 'Birga', cyr: 'Бирга' }, uzPhon: 'bir-ga',
    he: { voweled: 'בְּיַחַד', plain: 'ביחד' }, hePhon: 'be-ya-chad',
    en: 'Together'
  },
  {
    id: 'w_other', category: 'adjectives',
    uz: { lat: 'Boshqa', cyr: 'Бошқа' }, uzPhon: 'bosh-qa',
    he: { voweled: 'אַחֵר', plain: 'אחר' }, hePhon: 'a-cher',
    en: 'Other / Another'
  },
  {
    id: 'p_hot_today', category: 'adjectives',
    uz: { lat: 'Bugun havo juda issiq', cyr: 'Бугун ҳаво жуда иссиқ' }, uzPhon: 'bu-gun ha-vo ju-da is-siq',
    he: { voweled: 'הַיּוֹם חַם מְאוֹד בַּחוּץ', plain: 'היום חם מאוד בחוץ' }, hePhon: 'ha-yom cham me-od ba-chutz',
    en: 'Today it is very hot outside'
  },
  {
    id: 'p_very_expensive', category: 'adjectives',
    uz: { lat: 'Bu juda qimmat', cyr: 'Бу жуда қиммат' }, uzPhon: 'bu ju-da qim-mat',
    he: { voweled: 'זֶה יָקָר מְאוֹד', plain: 'זה יקר מאוד' }, hePhon: 'ze ya-kar me-od',
    en: 'This is very expensive'
  },
  {
    id: 'p_i_am_hungry', category: 'adjectives',
    uz: { lat: 'Men juda ochman', cyr: 'Мен жуда очман' }, uzPhon: 'men ju-da och-man',
    he: { voweled: 'אֲנִי רָעֵב מְאוֹד', plain: 'אני רעב מאוד' }, hePhon: 'a-ni ra-ev me-od',
    en: 'I am very hungry'
  },

  // ==================== UNIT 15: CORE VERBS — PAST, PRESENT & FUTURE ====================
  {
    id: 'w_v_go', category: 'verbs',
    uz: { lat: 'Boraman', cyr: 'Бораман' }, uzPhon: 'bo-ra-man',
    he: { voweled: 'הוֹלֵךְ', plain: 'הולך' }, hePhon: 'ho-lech',
    en: 'I go / Going'
  },
  {
    id: 'w_v_come', category: 'verbs',
    uz: { lat: 'Kelaman', cyr: 'Келаман' }, uzPhon: 'ke-la-man',
    he: { voweled: 'בָּא', plain: 'בא' }, hePhon: 'ba',
    en: 'I come / Coming'
  },
  {
    id: 'w_v_eat', category: 'verbs',
    uz: { lat: 'Yeyman', cyr: 'Ейман' }, uzPhon: 'yey-man',
    he: { voweled: 'אוֹכֵל', plain: 'אוכל' }, hePhon: 'o-chel',
    en: 'I eat / Eating'
  },
  {
    id: 'w_v_drink', category: 'verbs',
    uz: { lat: 'Ichaman', cyr: 'Ичаман' }, uzPhon: 'i-cha-man',
    he: { voweled: 'שׁוֹתֶה', plain: 'שותה' }, hePhon: 'sho-te',
    en: 'I drink / Drinking'
  },
  {
    id: 'w_v_buy', category: 'verbs',
    uz: { lat: 'Sotib olaman', cyr: 'Сотиб оламан' }, uzPhon: 'so-tib o-la-man',
    he: { voweled: 'קוֹנֶה', plain: 'קונה' }, hePhon: 'ko-ne',
    en: 'I buy / Buying'
  },
  {
    id: 'w_v_see', category: 'verbs',
    uz: { lat: 'Koʻraman', cyr: 'Кўраман' }, uzPhon: 'koʻ-ra-man',
    he: { voweled: 'רוֹאֶה', plain: 'רואה' }, hePhon: 'ro-e',
    en: 'I see / Seeing'
  },
  {
    id: 'w_v_know', category: 'verbs',
    uz: { lat: 'Bilaman', cyr: 'Биламан' }, uzPhon: 'bi-la-man',
    he: { voweled: 'יוֹדֵעַ', plain: 'יודע' }, hePhon: 'yo-de-a',
    en: 'I know'
  },
  {
    id: 'w_v_speak', category: 'verbs',
    uz: { lat: 'Gapiraman', cyr: 'Гапираман' }, uzPhon: 'ga-pi-ra-man',
    he: { voweled: 'מְדַבֵּר', plain: 'מדבר' }, hePhon: 'me-da-ber',
    en: 'I speak / Speaking'
  },
  {
    id: 'w_v_learn', category: 'verbs',
    uz: { lat: 'Oʻrganaman', cyr: 'Ўрганаман' }, uzPhon: 'oʻr-ga-na-man',
    he: { voweled: 'לוֹמֵד', plain: 'לומד' }, hePhon: 'lo-med',
    en: 'I learn / Studying'
  },
  {
    id: 'w_v_work', category: 'verbs',
    uz: { lat: 'Ishlayman', cyr: 'Ишлайман' }, uzPhon: 'ish-lay-man',
    he: { voweled: 'עוֹבֵד', plain: 'עובד' }, hePhon: 'o-ved',
    en: 'I work / Working'
  },
  {
    id: 'w_v_sleep', category: 'verbs',
    uz: { lat: 'Uxlayman', cyr: 'Ухлайман' }, uzPhon: 'ux-lay-man',
    he: { voweled: 'יָשֵׁן', plain: 'ישן' }, hePhon: 'ya-shen',
    en: 'I sleep / Sleeping'
  },
  {
    id: 'w_v_give', category: 'verbs',
    uz: { lat: 'Beraman', cyr: 'Бераман' }, uzPhon: 'be-ra-man',
    he: { voweled: 'נוֹתֵן', plain: 'נותן' }, hePhon: 'no-ten',
    en: 'I give / Giving'
  },
  {
    id: 'p_i_speak_little', category: 'verbs',
    uz: { lat: 'Men ozgina oʻzbekcha gapiraman', cyr: 'Мен озгина ўзбекча гапираман' }, uzPhon: 'men oz-gi-na oʻz-bek-cha ga-pi-ra-man',
    he: { voweled: 'אֲנִי מְדַבֵּר קְצָת עִבְרִית', plain: 'אני מדבר קצת עברית' }, hePhon: 'a-ni me-da-ber ktzat iv-rit',
    en: 'I speak a little (Uzbek / Hebrew)'
  },
  {
    id: 'p_i_am_learning', category: 'verbs',
    uz: { lat: 'Men har kuni oʻrganyapman', cyr: 'Мен ҳар куни ўрганяпман' }, uzPhon: 'men har ku-ni oʻr-gan-yap-man',
    he: { voweled: 'אֲנִי לוֹמֵד כָּל יוֹם', plain: 'אני לומד כל יום' }, hePhon: 'a-ni lo-med kol yom',
    en: 'I study every day'
  },
  {
    id: 'p_went_yesterday', category: 'verbs',
    uz: { lat: 'Kecha bozorga bordim', cyr: 'Кеча бозорга бордим' }, uzPhon: 'ke-cha bo-zor-ga bor-dim',
    he: { voweled: 'אֶתְמוֹל הָלַכְתִּי לַשּׁוּק', plain: 'אתמול הלכתי לשוק' }, hePhon: 'et-mol ha-lach-ti la-shuk',
    en: 'Yesterday I went to the market'
  },
  {
    id: 'p_bought_fruit', category: 'verbs',
    uz: { lat: 'Men meva sotib oldim', cyr: 'Мен мева сотиб олдим' }, uzPhon: 'men me-va so-tib ol-dim',
    he: { voweled: 'קָנִיתִי פֵּרוֹת', plain: 'קניתי פירות' }, hePhon: 'ka-ni-ti pe-rot',
    en: 'I bought fruit'
  },
  {
    id: 'p_saw_it', category: 'verbs',
    uz: { lat: 'Men buni koʻrdim', cyr: 'Мен буни кўрдим' }, uzPhon: 'men bu-ni koʻr-dim',
    he: { voweled: 'רָאִיתִי אֶת זֶה', plain: 'ראיתי את זה' }, hePhon: 'ra-i-ti et ze',
    en: 'I saw this'
  },
  {
    id: 'p_dont_know', category: 'verbs',
    uz: { lat: 'Men bilmayman', cyr: 'Мен билмайман' }, uzPhon: 'men bil-may-man',
    he: { voweled: 'אֲנִי לֹא יוֹדֵעַ', plain: 'אני לא יודע' }, hePhon: 'a-ni lo yo-de-a',
    en: 'I do not know'
  },
  {
    id: 'p_will_go_tomorrow', category: 'verbs',
    uz: { lat: 'Ertaga ishga boraman', cyr: 'Эртага ишга бораман' }, uzPhon: 'er-ta-ga ish-ga bo-ra-man',
    he: { voweled: 'מָחָר אֵלֵךְ לָעֲבוֹדָה', plain: 'מחר אלך לעבודה' }, hePhon: 'ma-char e-lech la-a-vo-da',
    en: 'Tomorrow I will go to work'
  },
  {
    id: 'p_will_help_you', category: 'verbs',
    uz: { lat: 'Men sizga yordam beraman', cyr: 'Мен сизга ёрдам бераман' }, uzPhon: 'men siz-ga yor-dam be-ra-man',
    he: { voweled: 'אֲנִי אֶעֱזֹר לְךָ', plain: 'אני אעזור לך' }, hePhon: 'a-ni e-e-zor le-cha',
    en: 'I will help you'
  },

  // ==================== UNIT 16: QUESTIONS, CONNECTORS & BANK/SERVICES ====================
  {
    id: 'w_who', category: 'services',
    uz: { lat: 'Kim', cyr: 'Ким' }, uzPhon: 'kim',
    he: { voweled: 'מִי', plain: 'מי' }, hePhon: 'mi',
    en: 'Who'
  },
  {
    id: 'w_why', category: 'services',
    uz: { lat: 'Nega', cyr: 'Нега' }, uzPhon: 'ne-ga',
    he: { voweled: 'לָמָּה', plain: 'למה' }, hePhon: 'la-ma',
    en: 'Why'
  },
  {
    id: 'w_how', category: 'services',
    uz: { lat: 'Qanday', cyr: 'Қандай' }, uzPhon: 'qan-day',
    he: { voweled: 'אֵיךְ', plain: 'איך' }, hePhon: 'eich',
    en: 'How'
  },
  {
    id: 'w_which', category: 'services',
    uz: { lat: 'Qaysi', cyr: 'Қайси' }, uzPhon: 'qay-si',
    he: { voweled: 'אֵיזֶה', plain: 'איזה' }, hePhon: 'ei-ze',
    en: 'Which'
  },
  {
    id: 'w_because', category: 'services',
    uz: { lat: 'Chunki', cyr: 'Чунки' }, uzPhon: 'chun-ki',
    he: { voweled: 'כִּי', plain: 'כי' }, hePhon: 'ki',
    en: 'Because'
  },
  {
    id: 'w_but', category: 'services',
    uz: { lat: 'Lekin', cyr: 'Лекин' }, uzPhon: 'le-kin',
    he: { voweled: 'אֲבָל', plain: 'אבל' }, hePhon: 'a-val',
    en: 'But'
  },
  {
    id: 'w_and', category: 'services',
    uz: { lat: 'Va', cyr: 'Ва' }, uzPhon: 'va',
    he: { voweled: 'וְגַם', plain: 'וגם' }, hePhon: 've-gam',
    en: 'And / Also'
  },
  {
    id: 'w_if', category: 'services',
    uz: { lat: 'Agar', cyr: 'Агар' }, uzPhon: 'a-gar',
    he: { voweled: 'אִם', plain: 'אם' }, hePhon: 'im',
    en: 'If'
  },
  {
    id: 'w_bank', category: 'services', cognate: true,
    uz: { lat: 'Bank', cyr: 'Банк' }, uzPhon: 'bank',
    he: { voweled: 'בַּנְק', plain: 'בנק' }, hePhon: 'bank',
    en: 'Bank'
  },
  {
    id: 'w_account', category: 'services',
    uz: { lat: 'Hisob raqam', cyr: 'Ҳисоб рақам' }, uzPhon: 'hi-sob ra-qam',
    he: { voweled: 'חֶשְׁבּוֹן בַּנְק', plain: 'חשבון בנק' }, hePhon: 'chesh-bon bank',
    en: 'Bank account'
  },
  {
    id: 'w_document', category: 'services',
    uz: { lat: 'Hujjat', cyr: 'Ҳужжат' }, uzPhon: 'huj-jat',
    he: { voweled: 'מִסְמָךְ', plain: 'מסמך' }, hePhon: 'mis-mach',
    en: 'Document'
  },
  {
    id: 'w_signature', category: 'services',
    uz: { lat: 'Imzo', cyr: 'Имзо' }, uzPhon: 'im-zo',
    he: { voweled: 'חֲתִימָה', plain: 'חתימה' }, hePhon: 'cha-ti-ma',
    en: 'Signature'
  },
  {
    id: 'w_id_card', category: 'services',
    uz: { lat: 'Guvohnoma', cyr: 'Гувоҳнома' }, uzPhon: 'gu-voh-no-ma',
    he: { voweled: 'תְּעוּדַת זֶהוּת', plain: 'תעודת זהות' }, hePhon: 'te-u-dat ze-hut',
    en: 'ID card (Teudat Zehut)'
  },
  {
    id: 'w_contract', category: 'services',
    uz: { lat: 'Shartnoma', cyr: 'Шартнома' }, uzPhon: 'shart-no-ma',
    he: { voweled: 'חוֹזֶה', plain: 'חוזה' }, hePhon: 'cho-ze',
    en: 'Contract / Lease'
  },
  {
    id: 'p_how_do_you_say', category: 'services',
    uz: { lat: 'Bu oʻzbekcha qanday aytiladi?', cyr: 'Бу ўзбекча қандай айтилади?' }, uzPhon: 'bu oʻz-bek-cha qan-day ay-ti-la-di',
    he: { voweled: 'אֵיךְ אוֹמְרִים אֶת זֶה בְּעִבְרִית?', plain: 'איך אומרים את זה בעברית?' }, hePhon: 'eich om-rim et ze be-iv-rit',
    en: 'How do you say this in (Uzbek / Hebrew)?'
  },
  {
    id: 'p_what_does_mean', category: 'services',
    uz: { lat: 'Bu nima degani?', cyr: 'Бу нима дегани?' }, uzPhon: 'bu ni-ma de-ga-ni',
    he: { voweled: 'מָה זֶה אוֹמֵר?', plain: 'מה זה אומר?' }, hePhon: 'ma ze o-mer',
    en: 'What does this mean?'
  },
  {
    id: 'p_sign_here', category: 'services',
    uz: { lat: 'Iltimos, shu yerga imzo qoʻying', cyr: 'Илтимос, шу ерга имзо қўйинг' }, uzPhon: 'il-ti-mos, shu yer-ga im-zo qoʻ-ying',
    he: { voweled: 'בְּבַקָּשָׁה תַּחְתֹּם פֹּה', plain: 'בבקשה תחתום פה' }, hePhon: 'be-va-ka-sha tach-tom po',
    en: 'Please sign here'
  },
  {
    id: 'p_transfer_money', category: 'services',
    uz: { lat: 'Pul oʻtkazmoqchiman', cyr: 'Пул ўтказмоқчиман' }, uzPhon: 'pul oʻt-kaz-moq-chi-man',
    he: { voweled: 'אֲנִי רוֹצֶה לְהַעֲבִיר כֶּסֶף', plain: 'אני רוצה להעביר כסף' }, hePhon: 'a-ni ro-tze le-ha-a-vir ke-sef',
    en: 'I want to transfer money'
  },
  {
    id: 'p_good_luck', category: 'services',
    uz: { lat: 'Omad tilayman!', cyr: 'Омад тилайман!' }, uzPhon: 'o-mad ti-lay-man',
    he: { voweled: 'בְּהַצְלָחָה!', plain: 'בהצלחה!' }, hePhon: 'be-hatz-la-cha',
    en: 'Good luck!'
  },
  {
    id: 'p_thank_you_friend', category: 'services',
    uz: { lat: 'Yordamingiz uchun katta rahmat!', cyr: 'Ёрдамингиз учун катта раҳмат!' }, uzPhon: 'yor-da-min-giz u-chun kat-ta rah-mat',
    he: { voweled: 'תּוֹדָה רַבָּה עַל הָעֶזְרָה!', plain: 'תודה רבה על העזרה!' }, hePhon: 'to-da ra-ba al ha-ez-ra',
    en: 'Thank you very much for the help!'
  }
];
