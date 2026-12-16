/**
 * 10 Interactive Two-Speaker Mini-Dialogues (Duolingo Stories style) for Units 7–16.
 * Speaker 'f' uses female native neural voice (Madina / Hila);
 * Speaker 'm' uses male native neural voice (Sardor / Avri).
 */

export const DIALOGUES = [
  {
    id: 'dlg_time',
    title: {
      en: 'Story: Making Plans for Tomorrow',
      he: 'שיחה: קובעים להיפגש מחר',
      uz: { lat: 'Suhbat: Ertaga uchrashish', cyr: 'Суҳбат: Эртага учрашиш' }
    },
    setting: {
      en: 'Noa and Dilshod coordinate when to meet.',
      he: 'נועה ודילשוד מתאמים מתי להיפגש מחר.',
      uz: { lat: 'Noa va Dilshod ertaga qachon uchrashishni kelishib olishmoqda.', cyr: 'Ноа ва Дилшод эртага қачон учрашишни келишиб олишмоқда.' }
    },
    lines: [
      {
        id: 'd_time_1', voice: 'f', speaker: { en: 'Noa', he: 'נועה', uz: { lat: 'Noa', cyr: 'Ноа' } },
        uz: { lat: 'Salom! Ertaga vaqtingiz bormi?', cyr: 'Салом! Эртага вақтингиз борми?' },
        uzPhon: 'sa-lom! er-ta-ga vaq-tin-giz bor-mi',
        he: { voweled: 'שָׁלוֹם! יֵשׁ לְךָ זְמַן מָחָר?', plain: 'שלום! יש לך זמן מחר?' },
        hePhon: 'sha-lom! yesh le-cha zman ma-char',
        en: 'Hello! Do you have time tomorrow?'
      },
      {
        id: 'd_time_2', voice: 'm', speaker: { en: 'Dilshod', he: 'דילשוד', uz: { lat: 'Dilshod', cyr: 'Дилшод' } },
        uz: { lat: 'Ha, ertalab boʻshman. Qachon koʻrishamiz?', cyr: 'Ҳа, эрталаб бўшман. Қачон кўришамиз?' },
        uzPhon: 'ha, er-ta-lab boʻsh-man. qa-chon koʻ-ri-sha-miz',
        he: { voweled: 'כֵּן, אֲנִי פָּנוּי בַּבֹּקֶר. מָתַי נִפָּגֵשׁ?', plain: 'כן, אני פנוי בבוקר. מתי ניפגש?' },
        hePhon: 'ken, a-ni pa-nui ba-bo-ker. ma-tai ni-pa-gesh',
        en: 'Yes, I am free in the morning. When shall we meet?'
      },
      {
        id: 'd_time_3', voice: 'f', speaker: { en: 'Noa', he: 'נועה', uz: { lat: 'Noa', cyr: 'Ноа' } },
        uz: { lat: 'Soat oʻnda yaxshimi?', cyr: 'Соат ўнда яхшими?' },
        uzPhon: 'so-at oʻn-da yax-shi-mi',
        he: { voweled: 'בְּשָׁעָה עֶשֶׂר זֶה טוֹב?', plain: 'בשעה עשר זה טוב?' },
        hePhon: 'be-sha-a e-ser ze tov',
        en: 'Is ten o clock good?'
      },
      {
        id: 'd_time_4', voice: 'm', speaker: { en: 'Dilshod', he: 'דילשוד', uz: { lat: 'Dilshod', cyr: 'Дилшод' } },
        uz: { lat: 'Albatta! Ertaga koʻrishamiz.', cyr: 'Албатта! Эртага кўришамиз.' },
        uzPhon: 'al-bat-ta! er-ta-ga koʻ-ri-sha-miz',
        he: { voweled: 'בֶּטַח! נִתְרָאֶה מָחָר.', plain: 'בטח! נתראה מחר.' },
        hePhon: 'be-tach! nit-ra-e ma-char',
        en: 'Of course! See you tomorrow.'
      }
    ],
    questions: [
      {
        prompt: {
          en: 'When is Dilshod free tomorrow?',
          he: 'מתי דילשוד פנוי מחר?',
          uz: { lat: 'Dilshod ertaga qachon boʻsh?', cyr: 'Дилшод эртага қачон бўш?' }
        },
        options: [
          { en: 'In the morning', he: 'בבוקר', uz: { lat: 'Ertalab', cyr: 'Эрталаб' } },
          { en: 'At night', he: 'בלילה', uz: { lat: 'Kechasi', cyr: 'Кечаси' } },
          { en: 'Next week', he: 'בשבוע הבא', uz: { lat: 'Keyingi hafta', cyr: 'Кейинги ҳафта' } }
        ],
        correctIndex: 0
      },
      {
        prompt: {
          en: 'What time do they agree to meet?',
          he: 'באיזו שעה הם קובעים להיפגש?',
          uz: { lat: 'Ular soat nechada uchrashishga kelishishdi?', cyr: 'Улар соат нечада учрашишга келишишди?' }
        },
        options: [
          { en: 'At 5 o clock', he: 'בשעה חמש', uz: { lat: 'Soat beshda', cyr: 'Соат бешда' } },
          { en: 'At 10 o clock', he: 'בשעה עשר', uz: { lat: 'Soat oʻnda', cyr: 'Соат ўнда' } },
          { en: 'At 8 o clock', he: 'בשעה שמונה', uz: { lat: 'Soat sakkizda', cyr: 'Соат саккизда' } }
        ],
        correctIndex: 1
      }
    ]
  },

  {
    id: 'dlg_transit',
    title: {
      en: 'Story: Finding the Right Bus',
      he: 'שיחה: מוצאים את האוטובוס הנכון',
      uz: { lat: 'Suhbat: Toʻgʻri avtobusni topish', cyr: 'Суҳбат: Тўғри автобусни топиш' }
    },
    setting: {
      en: 'Asking a friendly local where the bus stop is.',
      he: 'שואלים עובר אורח איפה תחנת האוטובוס למרכז.',
      uz: { lat: 'Yoʻlovchidan markazga boradigan avtobus bekatini soʻrash.', cyr: 'Йўловчидан марказга борадиган автобус бекатини сўраш.' }
    },
    lines: [
      {
        id: 'd_trn_1', voice: 'm', speaker: { en: 'Timur', he: 'טימור', uz: { lat: 'Temur', cyr: 'Темур' } },
        uz: { lat: 'Kechirasiz, avtobus bekati qayerda?', cyr: 'Кечирасиз, автобус бекати қаерда?' },
        uzPhon: 'ke-chi-ra-siz, av-to-bus be-ka-ti qa-yer-da',
        he: { voweled: 'סְלִיחָה, אֵיפֹה תַּחֲנַת הָאוֹטוֹבּוּס?', plain: 'סליחה, איפה תחנת האוטובוס?' },
        hePhon: 'sli-cha, ei-fo ta-cha-nat ha-o-to-bus',
        en: 'Excuse me, where is the bus stop?'
      },
      {
        id: 'd_trn_2', voice: 'f', speaker: { en: 'Maya', he: 'מאיה', uz: { lat: 'Maya', cyr: 'Мая' } },
        uz: { lat: 'Toʻgʻriga yuring, keyin chapga buriling. Juda yaqin.', cyr: 'Тўғрига юринг, кейин чапга бурилинг. Жуда яқин.' },
        uzPhon: 'toʻgʻ-ri-ga yu-ring, ke-yin chap-ga bu-ri-ling. ju-da ya-qin',
        he: { voweled: 'תֵּלֵךְ יָשָׁר וְאָז תִּפְנֶה שְׂמֹאלָה. זֶה קָרוֹב מְאוֹד.', plain: 'תלך ישר ואז תפנה שמאלה. זה קרוב מאוד.' },
        hePhon: 'te-lech ya-shar ve-az tif-ne smo-la. ze ka-rov me-od',
        en: 'Go straight, then turn left. It is very close.'
      },
      {
        id: 'd_trn_3', voice: 'm', speaker: { en: 'Timur', he: 'טימור', uz: { lat: 'Temur', cyr: 'Темур' } },
        uz: { lat: 'Rahmat! Bu avtobus markazga boradimi?', cyr: 'Раҳмат! Бу автобус марказга борадими?' },
        uzPhon: 'rah-mat! bu av-to-bus mar-kaz-ga bo-ra-di-mi',
        he: { voweled: 'תּוֹדָה! הָאוֹטוֹבּוּס הַזֶּה מַגִּיעַ לַמֶּרְכָּז?', plain: 'תודה! האוטובוס הזה מגיע למרכז?' },
        hePhon: 'to-da! ha-o-to-bus ha-ze ma-gi-a la-mer-kaz',
        en: 'Thank you! Does this bus go to the center?'
      },
      {
        id: 'd_trn_4', voice: 'f', speaker: { en: 'Maya', he: 'מאיה', uz: { lat: 'Maya', cyr: 'Мая' } },
        uz: { lat: 'Ha, uchta bekatdan keyin tushasiz.', cyr: 'Ҳа, учта бекатдан кейин тушасиз.' },
        uzPhon: 'ha, uch-ta be-kat-dan ke-yin tu-sha-siz',
        he: { voweled: 'כֵּן, תֵּרֵד אַחֲרֵי שָׁלוֹשׁ תַּחֲנוֹת.', plain: 'כן, תרד אחרי שלוש תחנות.' },
        hePhon: 'ken, te-red a-cha-rei sha-losh ta-cha-not',
        en: 'Yes, get off after three stops.'
      }
    ],
    questions: [
      {
        prompt: {
          en: 'Which way should Timur turn after going straight?',
          he: 'לאן טימור צריך לפנות אחרי שהוא הולך ישר?',
          uz: { lat: 'Temur toʻgʻriga yurgandan keyin qayerga burilishi kerak?', cyr: 'Темур тўғрига юргандан кейин қаерга бурилиши керак?' }
        },
        options: [
          { en: 'Left', he: 'שמאלה', uz: { lat: 'Chapga', cyr: 'Чапга' } },
          { en: 'Right', he: 'ימינה', uz: { lat: 'Oʻngga', cyr: 'Ўнгга' } },
          { en: 'Back', he: 'אחורה', uz: { lat: 'Orqaga', cyr: 'Орқага' } }
        ],
        correctIndex: 0
      },
      {
        prompt: {
          en: 'After how many stops should he get off?',
          he: 'אחרי כמה תחנות הוא צריך לרדת?',
          uz: { lat: 'U nechta bekatdan keyin tushishi kerak?', cyr: 'У нечта бекатдан кейин тушиши керак?' }
        },
        options: [
          { en: 'Two stops', he: 'שתי תחנות', uz: { lat: 'Ikki bekat', cyr: 'Икки бекат' } },
          { en: 'Three stops', he: 'שלוש תחנות', uz: { lat: 'Uchta bekat', cyr: 'Учта бекат' } },
          { en: 'Ten stops', he: 'עשר תחנות', uz: { lat: 'Oʻnta bekat', cyr: 'Ўнта бекат' } }
        ],
        correctIndex: 1
      }
    ]
  },

  {
    id: 'dlg_food',
    title: {
      en: 'Story: Coffee & Lunch Together',
      he: 'שיחה: קפה וארוחת צהריים יחד',
      uz: { lat: 'Suhbat: Birga qahva va tushlik', cyr: 'Суҳбат: Бирга қаҳва ва тушлик' }
    },
    setting: {
      en: 'Ordering drinks and lunch at a cozy café.',
      he: 'מזמינים שתייה וארוחת צהריים בבית קפה.',
      uz: { lat: 'Kafeda ichimlik va tushlik buyurtma qilish.', cyr: 'Кафеда ичимлик ва тушлик буюртма қилиш.' }
    },
    lines: [
      {
        id: 'd_fod_1', voice: 'f', speaker: { en: 'Waitress', he: 'מלצרית', uz: { lat: 'Ofitsiant', cyr: 'Официант' } },
        uz: { lat: 'Salom! Nima buyurasiz? Qahva yoki choy?', cyr: 'Салом! Нима буюрасиз? Қаҳва ёки чой?' },
        uzPhon: 'sa-lom! ni-ma bu-yu-ra-siz? qah-va yo-ki choy',
        he: { voweled: 'שָׁלוֹם! מָה תִּרְצֶה לְהַזְמִין? קָפֶה אוֹ תֵּה?', plain: 'שלום! מה תרצה להזמין? קפה או תה?' },
        hePhon: 'sha-lom! ma tir-tze le-haz-min? ka-fe o te',
        en: 'Hello! What would you like to order? Coffee or tea?'
      },
      {
        id: 'd_fod_2', voice: 'm', speaker: { en: 'Aziz', he: 'עזיז', uz: { lat: 'Aziz', cyr: 'Азиз' } },
        uz: { lat: 'Menga issiq choy shakarsiz va salat bering, iltimos.', cyr: 'Менга иссиқ чой шакарсиз ва салат беринг, илтимос.' },
        uzPhon: 'men-ga is-siq choy sha-kar-siz va sa-lat be-ring, il-ti-mos',
        he: { voweled: 'אֶפְשָׁר תֵּה חַם בְּלִי סֻכָּר וְסָלָט בְּבַקָּשָׁה.', plain: 'אפשר תה חם בלי סוכר וסלט בבקשה.' },
        hePhon: 'ef-shar te cham bli su-kar ve-sa-lat be-va-ka-sha',
        en: 'Hot tea without sugar and a salad, please.'
      },
      {
        id: 'd_fod_3', voice: 'f', speaker: { en: 'Waitress', he: 'מלצרית', uz: { lat: 'Ofitsiant', cyr: 'Официант' } },
        uz: { lat: 'Albatta! Mana, yoqimli ishtaha.', cyr: 'Албатта! Мана, ёқимли иштаҳа.' },
        uzPhon: 'al-bat-ta! ma-na, yo-qim-li ish-ta-ha',
        he: { voweled: 'בֶּטַח! בְּבַקָּשָׁה, בְּתֵאָבוֹן.', plain: 'בטח! בבקשה, בתיאבון.' },
        hePhon: 'be-tach! be-va-ka-sha, be-te-a-von',
        en: 'Of course! Here you go, enjoy your meal.'
      },
      {
        id: 'd_fod_4', voice: 'm', speaker: { en: 'Aziz', he: 'עזיז', uz: { lat: 'Aziz', cyr: 'Азиз' } },
        uz: { lat: 'Juda mazali! Iltimos, hisobni bering.', cyr: 'Жуда мазали! Илтимос, ҳисобни беринг.' },
        uzPhon: 'ju-da ma-za-li! il-ti-mos, hi-sob-ni be-ring',
        he: { voweled: 'טָעִים מְאוֹד! אֶפְשָׁר חֶשְׁבּוֹן בְּבַקָּשָׁה?', plain: 'טעים מאוד! אפשר חשבון בבקשה?' },
        hePhon: 'ta-im me-od! ef-shar chesh-bon be-va-ka-sha',
        en: 'Very delicious! Can I have the bill, please?'
      }
    ],
    questions: [
      {
        prompt: {
          en: 'How does Aziz want his tea?',
          he: 'איך עזיז רוצה את התה שלו?',
          uz: { lat: 'Aziz choyni qanday soʻradi?', cyr: 'Азиз чойни қандай сўради?' }
        },
        options: [
          { en: 'Cold with milk', he: 'קר עם חלב', uz: { lat: 'Sovuq va sutli', cyr: 'Совуқ ва сутли' } },
          { en: 'Hot without sugar', he: 'חם בלי סוכר', uz: { lat: 'Issiq va shakarsiz', cyr: 'Иссиқ ва шакарсиз' } },
          { en: 'Sweet with lemon', he: 'מתוק עם לימון', uz: { lat: 'Shirin va limonli', cyr: 'Ширин ва лимонли' } }
        ],
        correctIndex: 1
      },
      {
        prompt: {
          en: 'What does Aziz ask for at the end?',
          he: 'מה עזיז מבקש בסוף?',
          uz: { lat: 'Aziz oxirida nimani soʻradi?', cyr: 'Азиз охирида нимани сўради?' }
        },
        options: [
          { en: 'The menu', he: 'את התפריט', uz: { lat: 'Menyuni', cyr: 'Менюни' } },
          { en: 'More bread', he: 'עוד לחם', uz: { lat: 'Yana non', cyr: 'Яна нон' } },
          { en: 'The bill', he: 'את החשבון', uz: { lat: 'Hisobni', cyr: 'Ҳисобни' } }
        ],
        correctIndex: 2
      }
    ]
  },

  {
    id: 'dlg_home',
    title: {
      en: 'Story: The Air Conditioner & The Key',
      he: 'שיחה: המזגן והמפתח בבית',
      uz: { lat: 'Suhbat: Konditsioner va kalit', cyr: 'Суҳбат: Кондиционер ва калит' }
    },
    setting: {
      en: 'Sorting out a hot apartment on a summer day.',
      he: 'מתמודדים עם מזגן שלא עובד ביום קיץ חם.',
      uz: { lat: 'Issiq kunda uydagi konditsioner va kalit haqida gaplashish.', cyr: 'Иссиқ кунда уйдаги кондиционер ва калит ҳақида гаплашиш.' }
    },
    lines: [
      {
        id: 'd_hom_1', voice: 'm', speaker: { en: 'Sardor', he: 'סרדור', uz: { lat: 'Sardor', cyr: 'Сардор' } },
        uz: { lat: 'Xona juda issiq! Konditsioner ishlamayapti.', cyr: 'Хона жуда иссиқ! Кондиционер ишламаяпти.' },
        uzPhon: 'xo-na ju-da is-siq! kon-dit-si-o-ner ish-la-ma-yap-ti',
        he: { voweled: 'הַחֶדֶר חַם מְאוֹד! הַמַּזְגָּן לֹא עוֹבֵד.', plain: 'החדר חם מאוד! המזגן לא עובד.' },
        hePhon: 'ha-che-der cham me-od! ha-maz-gan lo o-ved',
        en: 'The room is very hot! The air conditioner is not working.'
      },
      {
        id: 'd_hom_2', voice: 'f', speaker: { en: 'Dana', he: 'דנה', uz: { lat: 'Dana', cyr: 'Дана' } },
        uz: { lat: 'Derazani ochaylik. Men hozir ustaga qoʻngʻiroq qilaman.', cyr: 'Деразани очайлик. Мен ҳозир устага қўнғироқ қиламан.' },
        uzPhon: 'de-ra-za-ni o-chay-lik. men ho-zir us-ta-ga qoʻngʻ-i-roq qi-la-man',
        he: { voweled: 'בּוֹא נִפְתַּח אֶת הַחַלּוֹן. אֲנִי מִתְקַשֶּׁרֶת לַטֶּכְנַאי עַכְשָׁו.', plain: 'בוא נפתח את החלון. אני מתקשרת לטכנאי עכשיו.' },
        hePhon: 'bo nif-tach et ha-cha-lon. a-ni mit-ka-she-ret la-tech-nai ach-shav',
        en: 'Let us open the window. I am calling the technician right now.'
      },
      {
        id: 'd_hom_3', voice: 'm', speaker: { en: 'Sardor', he: 'סרדור', uz: { lat: 'Sardor', cyr: 'Сардор' } },
        uz: { lat: 'Rahmat! Mening kalitim qayerda?', cyr: 'Раҳмат! Менинг калитим қаерда?' },
        uzPhon: 'rah-mat! me-ning ka-li-tim qa-yer-da',
        he: { voweled: 'תּוֹדָה! אֵיפֹה הַמַּפְתֵּחַ שֶׁלִּי?', plain: 'תודה! איפה המפתח שלי?' },
        hePhon: 'to-da! ei-fo ha-maf-te-ach she-li',
        en: 'Thank you! Where is my key?'
      },
      {
        id: 'd_hom_4', voice: 'f', speaker: { en: 'Dana', he: 'דנה', uz: { lat: 'Dana', cyr: 'Дана' } },
        uz: { lat: 'Oshxonada, stolning ustida.', cyr: 'Ошхонада, столнинг устида.' },
        uzPhon: 'osh-xo-na-da, stol-ning us-ti-da',
        he: { voweled: 'בַּמִּטְבָּח, עַל הַשֻּׁלְחָן.', plain: 'במטבח, על השולחן.' },
        hePhon: 'ba-mit-bach, al ha-shul-chan',
        en: 'In the kitchen, on the table.'
      }
    ],
    questions: [
      {
        prompt: {
          en: 'What is broken in the room?',
          he: 'מה לא עובד בחדר?',
          uz: { lat: 'Xonada nima ishlamayapti?', cyr: 'Хонада нима ишламаяпти?' }
        },
        options: [
          { en: 'The refrigerator', he: 'המקרר', uz: { lat: 'Muzlatgich', cyr: 'Музлатгич' } },
          { en: 'The air conditioner', he: 'המזגן', uz: { lat: 'Konditsioner', cyr: 'Кондиционер' } },
          { en: 'The door', he: 'הדלת', uz: { lat: 'Eshik', cyr: 'Эшик' } }
        ],
        correctIndex: 1
      },
      {
        prompt: {
          en: 'Where is Sardor’s key?',
          he: 'איפה נמצא המפתח?',
          uz: { lat: 'Sardorning kaliti qayerda ekan?', cyr: 'Сардорнинг калити қаерда экан?' }
        },
        options: [
          { en: 'On the kitchen table', he: 'על השולחן במטבח', uz: { lat: 'Oshxonada stol ustida', cyr: 'Ошхонада стол устида' } },
          { en: 'On the bed', he: 'על המיטה', uz: { lat: 'Karavot ustida', cyr: 'Каравот устида' } },
          { en: 'In the bathroom', he: 'בחדר האמבטיה', uz: { lat: 'Hammomda', cyr: 'Ҳаммомда' } }
        ],
        correctIndex: 0
      }
    ]
  },

  {
    id: 'dlg_family',
    title: {
      en: 'Story: Getting to Know Each Other’s Family',
      he: 'שיחה: מכירים את המשפחה',
      uz: { lat: 'Suhbat: Oila haqida tanishuv', cyr: 'Суҳбат: Оила ҳақида танишув' }
    },
    setting: {
      en: 'Two friends chat warmly about their families.',
      he: 'שני חברים משוחחים בחום על המשפחות שלהם.',
      uz: { lat: 'Ikki doʻst oʻz oilalari haqida samimiy suhbatlashmoqda.', cyr: 'Икки дўст ўз оилалари ҳақида самимий суҳбатлашмоқда.' }
    },
    lines: [
      {
        id: 'd_fam_1', voice: 'm', speaker: { en: 'Avi', he: 'אבי', uz: { lat: 'Avi', cyr: 'Ави' } },
        uz: { lat: 'Oilangiz qalay? Ular qayerda yashashadi?', cyr: 'Оилангиз қалай? Улар қаерда яшашади?' },
        uzPhon: 'o-i-lan-giz qa-lay? u-lar qa-yer-da ya-sha-sha-di',
        he: { voweled: 'מָה שְׁלוֹם הַמִּשְׁפָּחָה? אֵיפֹה הֵם גָּרִים?', plain: 'מה שלום המשפחה? איפה הם גרים?' },
        hePhon: 'ma shlom ha-mish-pa-cha? ei-fo hem ga-rim',
        en: 'How is your family? Where do they live?'
      },
      {
        id: 'd_fam_2', voice: 'f', speaker: { en: 'Madina', he: 'מדינה', uz: { lat: 'Madina', cyr: 'Мадина' } },
        uz: { lat: 'Hammasi yaxshi, rahmat. Mening oilam Oʻzbekistonda.', cyr: 'Ҳаммаси яхши, раҳмат. Менинг оилам Ўзбекистонда.' },
        uzPhon: 'ham-ma-si yax-shi, rah-mat. me-ning o-i-lam oʻz-be-kis-ton-da',
        he: { voweled: 'הַכֹּל טוֹב, תּוֹדָה. הַמִּשְׁפָּחָה שֶׁלִּי בְּאוּזְבֵּקִיסְטָן.', plain: 'הכל טוב, תודה. המשפחה שלי באוזבקיסטן.' },
        hePhon: 'ha-kol tov, to-da. ha-mish-pa-cha she-li be-uz-be-kis-tan',
        en: 'All is good, thank you. My family is in Uzbekistan.'
      },
      {
        id: 'd_fam_3', voice: 'm', speaker: { en: 'Avi', he: 'אבי', uz: { lat: 'Avi', cyr: 'Ави' } },
        uz: { lat: 'Farzandlaringiz bormi?', cyr: 'Фарзандларингиз борми?' },
        uzPhon: 'far-zand-la-rin-giz bor-mi',
        he: { voweled: 'יֵשׁ לָךְ יְלָדִים?', plain: 'יש לך ילדים?' },
        hePhon: 'yesh lach ye-la-dim',
        en: 'Do you have children?'
      },
      {
        id: 'd_fam_4', voice: 'f', speaker: { en: 'Madina', he: 'מדינה', uz: { lat: 'Madina', cyr: 'Мадина' } },
        uz: { lat: 'Ha, mening bir oʻgʻlim va bir qizim bor.', cyr: 'Ҳа, менинг бир ўғлим ва бир қизим бор.' },
        uzPhon: 'ha, me-ning bir oʻ-gʻlim va bir qi-zim bor',
        he: { voweled: 'כֵּן, יֵשׁ לִי בֵּן אֶחָד וּבַת אַחַת.', plain: 'כן, יש לי בן אחד ובת אחת.' },
        hePhon: 'ken, yesh li ben e-chad u-vat a-chat',
        en: 'Yes, I have one son and one daughter.'
      }
    ],
    questions: [
      {
        prompt: {
          en: 'Where does Madina’s family live?',
          he: 'איפה המשפחה של מדינה גרה?',
          uz: { lat: 'Madinaning oilasi qayerda yashaydi?', cyr: 'Мадинанинг оиласи қаерда яшайди?' }
        },
        options: [
          { en: 'In Uzbekistan', he: 'באוזבקיסטן', uz: { lat: 'Oʻzbekistonda', cyr: 'Ўзбекистонда' } },
          { en: 'Next door', he: 'בדלת ליד', uz: { lat: 'Qoʻshni uyda', cyr: 'Қўшни уйда' } },
          { en: 'In Tel Aviv', he: 'בתל אביב', uz: { lat: 'Tel-Avivda', cyr: 'Тел-Авивда' } }
        ],
        correctIndex: 0
      },
      {
        prompt: {
          en: 'How many children does Madina have?',
          he: 'כמה ילדים יש למדינה?',
          uz: { lat: 'Madinaning nechta farzandi bor?', cyr: 'Мадинанинг нечта фарзанди бор?' }
        },
        options: [
          { en: 'One son and one daughter (two)', he: 'בן אחד ובת אחת (שניים)', uz: { lat: 'Bir oʻgʻil va bir qiz (ikkita)', cyr: 'Бир ўғил ва бир қиз (иккита)' } },
          { en: 'Three sons', he: 'שלושה בנים', uz: { lat: 'Uchta oʻgʻil', cyr: 'Учта ўғил' } },
          { en: 'None', he: 'אין', uz: { lat: 'Yoʻq', cyr: 'Йўқ' } }
        ],
        correctIndex: 0
      }
    ]
  },

  {
    id: 'dlg_work',
    title: {
      en: 'Story: Asking for a Quick Favor',
      he: 'שיחה: מבקשים עזרה מהירה',
      uz: { lat: 'Suhbat: Yordam soʻrash', cyr: 'Суҳбат: Ёрдам сўраш' }
    },
    setting: {
      en: 'Coordinating a quick message and favor during a busy day.',
      he: 'מתאמים עזרה והודעה באמצע יום עמוס.',
      uz: { lat: 'Band kunda yordam va xabar almashish.', cyr: 'Банд кунда ёрдам ва хабар алмашиш.' }
    },
    lines: [
      {
        id: 'd_wrk_1', voice: 'f', speaker: { en: 'Yael', he: 'יעל', uz: { lat: 'Yael', cyr: 'Яэл' } },
        uz: { lat: 'Salom! Menga yordam bera olasizmi?', cyr: 'Салом! Менга ёрдам бера оласизми?' },
        uzPhon: 'sa-lom! men-ga yor-dam be-ra o-la-siz-mi',
        he: { voweled: 'שָׁלוֹם! אַתָּה יָכוֹל לַעֲזֹר לִי?', plain: 'שלום! אתה יכול לעזור לי?' },
        hePhon: 'sha-lom! a-ta ya-chol la-a-zor li',
        en: 'Hello! Can you help me?'
      },
      {
        id: 'd_wrk_2', voice: 'm', speaker: { en: 'Rustam', he: 'רוסטם', uz: { lat: 'Rustam', cyr: 'Рустам' } },
        uz: { lat: 'Hozir ishda bandman, lekin keyinroq qoʻngʻiroq qilaman.', cyr: 'Ҳозир ишда бандман, лекин кейинроқ қўнғироқ қиламан.' },
        uzPhon: 'ho-zir ish-da band-man, le-kin ke-yin-roq qoʻngʻ-i-roq qi-la-man',
        he: { voweled: 'אֲנִי עָסוּק בָּעֲבוֹדָה עַכְשָׁו, אֲבָל אֶתְקַשֵּׁר אַחַר כָּךְ.', plain: 'אני עסוק בעבודה עכשיו, אבל אתקשר אחר כך.' },
        hePhon: 'a-ni a-suk ba-a-vo-da ach-shav, a-val et-ka-sher a-char kach',
        en: 'I am busy at work right now, but I will call later.'
      },
      {
        id: 'd_wrk_3', voice: 'f', speaker: { en: 'Yael', he: 'יעל', uz: { lat: 'Yael', cyr: 'Яэл' } },
        uz: { lat: 'Hechqisi yoʻq! Tayyor boʻlsangiz, menga xabar yozing.', cyr: 'Ҳечқиси йўқ! Тайёр бўлсангиз, менга хабар ёзинг.' },
        uzPhon: 'hech-qi-si yoʻq! tay-yor boʻl-san-giz, men-ga xa-bar yo-zing',
        he: { voweled: 'אֵין בְּעָיָה! תִּשְׁלַח לִי הוֹדָעָה כְּשֶׁתִּהְיֶה מוּכָן.', plain: 'אין בעיה! תשלח לי הודעה כשתהיה מוכן.' },
        hePhon: 'ein be-a-ya! tish-lach li ho-da-a kshe-ti-hye mu-chan',
        en: 'No problem! Send me a message when you are ready.'
      },
      {
        id: 'd_wrk_4', voice: 'm', speaker: { en: 'Rustam', he: 'רוסטם', uz: { lat: 'Rustam', cyr: 'Рустам' } },
        uz: { lat: 'Albatta, xavotir olmang!', cyr: 'Албатта, хавотир олманг!' },
        uzPhon: 'al-bat-ta, xa-vo-tir ol-mang',
        he: { voweled: 'בֶּטַח, אַל תִּדְאֲגִי!', plain: 'בטח, אל תדאגי!' },
        hePhon: 'be-tach, al tid-a-gi',
        en: 'Of course, do not worry!'
      }
    ],
    questions: [
      {
        prompt: {
          en: 'Why can’t Rustam help right this second?',
          he: 'למה רוסטם לא יכול לעזור ממש עכשיו?',
          uz: { lat: 'Nega Rustam hozir darhol yordam bera olmaydi?', cyr: 'Нега Рустам ҳозир дарҳол ёрдам бера олмайди?' }
        },
        options: [
          { en: 'He is busy at work', he: 'הוא עסוק בעבודה', uz: { lat: 'U ishda band', cyr: 'У ишда банд' } },
          { en: 'He is sick', he: 'הוא חולה', uz: { lat: 'U kasal', cyr: 'У касал' } },
          { en: 'He is on a bus', he: 'הוא באוטובוס', uz: { lat: 'U avtobusda', cyr: 'У автобусда' } }
        ],
        correctIndex: 0
      },
      {
        prompt: {
          en: 'What does Yael ask Rustam to do when ready?',
          he: 'מה יעל מבקשת מרוסטם לעשות כשיהיה מוכן?',
          uz: { lat: 'Yael Rustamdan tayyor boʻlganda nima qilishni soʻradi?', cyr: 'Яэл Рустамдан тайёр бўлганда нима қилишни сўради?' }
        },
        options: [
          { en: 'Come to the post office', he: 'לבוא לדואר', uz: { lat: 'Pochtaga kelishni', cyr: 'Почтага келишни' } },
          { en: 'Send her a message', he: 'לשלוח לה הודעה', uz: { lat: 'Xabar yozishni', cyr: 'Хабар ёзишни' } },
          { en: 'Buy bread', he: 'לקנות לחם', uz: { lat: 'Non sotib olishni', cyr: 'Нон сотиб олишни' } }
        ],
        correctIndex: 1
      }
    ]
  },

  {
    id: 'dlg_doctor',
    title: {
      en: 'Story: Visiting the Clinic (Kupat Holim)',
      he: 'שיחה: ביקור בקופת חולים',
      uz: { lat: 'Suhbat: Poliklinikada (Kupat Xolim)', cyr: 'Суҳбат: Поликлиникада (Купат Холим)' }
    },
    setting: {
      en: 'Explaining a sore throat to the clinic doctor.',
      he: 'מסבירים לרופאה בקופת חולים על כאב גרון.',
      uz: { lat: 'Shifokorga tomoq ogʻrigʻini tushuntirish.', cyr: 'Шифокорга томоқ оғриғини тушунтириш.' }
    },
    lines: [
      {
        id: 'd_doc_1', voice: 'f', speaker: { en: 'Doctor', he: 'רופאה', uz: { lat: 'Shifokor', cyr: 'Шифокор' } },
        uz: { lat: 'Salom! Nima bezovta qilyapti?', cyr: 'Салом! Нима безовта қиляпти?' },
        uzPhon: 'sa-lom! ni-ma be-zov-ta qil-yap-ti',
        he: { voweled: 'שָׁלוֹם! מָה קָרָה, מָה כּוֹאֵב?', plain: 'שלום! מה קרה, מה כואב?' },
        hePhon: 'sha-lom! ma ka-ra, ma ko-ev',
        en: 'Hello! What happened, what hurts?'
      },
      {
        id: 'd_doc_2', voice: 'm', speaker: { en: 'Patient', he: 'מטופל', uz: { lat: 'Bemor', cyr: 'Бемор' } },
        uz: { lat: 'Oʻzimni yaxshi his qilmayapman. Tomogʻim ogʻriyapti va charchadim.', cyr: 'Ўзимни яхши ҳис қилмаяпман. Томоғим оғрияпти ва чарчадим.' },
        uzPhon: 'oʻ-zim-ni yax-shi his qil-ma-yap-man. to-mo-gʻim ogʻ-ri-yap-ti va char-cha-dim',
        he: { voweled: 'אֲנִי לֹא מַרְגִּישׁ טוֹב. כּוֹאֵב לִי הַגָּרוֹן וַאֲנִי עָיֵף.', plain: 'אני לא מרגיש טוב. כואב לי הגרון ואני עייף.' },
        hePhon: 'a-ni lo mar-gish tov. ko-ev li ha-ga-ron va-a-ni a-yef',
        en: 'I am not feeling well. My throat hurts and I am tired.'
      },
      {
        id: 'd_doc_3', voice: 'f', speaker: { en: 'Doctor', he: 'רופאה', uz: { lat: 'Shifokor', cyr: 'Шифокор' } },
        uz: { lat: 'Koʻproq suv iching, dam oling va bu dorini oling.', cyr: 'Кўпроқ сув ичинг, дам олинг ва бу дорини олинг.' },
        uzPhon: 'koʻp-roq suv i-ching, dam o-ling va bu do-ri-ni o-ling',
        he: { voweled: 'תִּשְׁתֶּה הַרְבֵּה מַיִם, תָּנוּחַ וְתִקַּח אֶת הַתְּרוּפָה הַזֹּאת.', plain: 'תשתה הרבה מים, תנוח ותיקח את התרופה הזאת.' },
        hePhon: 'tish-te har-be ma-yim, ta-nu-ach ve-ti-kach et ha-tru-fa ha-zot',
        en: 'Drink plenty of water, rest, and take this medicine.'
      },
      {
        id: 'd_doc_4', voice: 'm', speaker: { en: 'Patient', he: 'מטופל', uz: { lat: 'Bemor', cyr: 'Бемор' } },
        uz: { lat: 'Katta rahmat, shifokor!', cyr: 'Катта раҳмат, шифокор!' },
        uzPhon: 'kat-ta rah-mat, shi-fo-kor',
        he: { voweled: 'תּוֹדָה רַבָּה, דּוֹקְטוֹר!', plain: 'תודה רבה, דוקטור!' },
        hePhon: 'to-da ra-ba, dok-tor',
        en: 'Thank you very much, doctor!'
      }
    ],
    questions: [
      {
        prompt: {
          en: 'What hurts the patient?',
          he: 'מה כואב למטופל?',
          uz: { lat: 'Bemorning qayeri ogʻriyapti?', cyr: 'Беморнинг қаери оғрияпти?' }
        },
        options: [
          { en: 'His back', he: 'הגב', uz: { lat: 'Beli', cyr: 'Бели' } },
          { en: 'His throat', he: 'הגרון', uz: { lat: 'Tomogʻi', cyr: 'Томоғи' } },
          { en: 'His leg', he: 'הרגל', uz: { lat: 'Oyogʻi', cyr: 'Оёғи' } }
        ],
        correctIndex: 1
      },
      {
        prompt: {
          en: 'What does the doctor advise?',
          he: 'מה הרופאה ממליצה?',
          uz: { lat: 'Shifokor nima maslahat berdi?', cyr: 'Шифокор нима маслаҳат берди?' }
        },
        options: [
          { en: 'Drink water, rest & take medicine', he: 'לשתות מים, לנוח ולקחת תרופה', uz: { lat: 'Suv ichish, dam olish va dori ichish', cyr: 'Сув ичиш, дам олиш ва дори ичиш' } },
          { en: 'Go to work right away', he: 'ללכת מיד לעבודה', uz: { lat: 'Darhol ishga borish', cyr: 'Дарҳол ишга бориш' } },
          { en: 'Eat spicy food', he: 'לאכול אוכל חריף', uz: { lat: 'Achchiq ovqat yeyish', cyr: 'Аччиқ овқат ейиш' } }
        ],
        correctIndex: 0
      }
    ]
  },

  {
    id: 'dlg_weather',
    title: {
      en: 'Story: Hot Sun & Cold Water',
      he: 'שיחה: יום חם ומים קרים',
      uz: { lat: 'Suhbat: Issiq ob-havo va sovuq suv', cyr: 'Суҳбат: Иссиқ об-ҳаво ва совуқ сув' }
    },
    setting: {
      en: 'Small talk on a blazing Israeli afternoon.',
      he: 'שיחת חולין ביום שמש ישראלי חם.',
      uz: { lat: 'Quyoshli issiq kunda qisqa suhbat.', cyr: 'Қуёшли иссиқ кунда қисқа суҳбат.' }
    },
    lines: [
      {
        id: 'd_wth_1', voice: 'm', speaker: { en: 'Omer', he: 'עומר', uz: { lat: 'Omer', cyr: 'Омер' } },
        uz: { lat: 'Bugun havo juda issiq va quyoshli!', cyr: 'Бугун ҳаво жуда иссиқ ва қуёшли!' },
        uzPhon: 'bu-gun ha-vo ju-da is-siq va qu-yosh-li',
        he: { voweled: 'הַיּוֹם חַם מְאוֹד וְיֵשׁ הַרְבֵּה שֶׁמֶשׁ!', plain: 'היום חם מאוד ויש הרבה שמש!' },
        hePhon: 'ha-yom cham me-od ve-yesh har-be she-mesh',
        en: 'Today it is very hot and sunny!'
      },
      {
        id: 'd_wth_2', voice: 'f', speaker: { en: 'Nilufar', he: 'נילופר', uz: { lat: 'Nilufar', cyr: 'Нилуфар' } },
        uz: { lat: 'Toʻgʻri! Men juda chanqadim. Sovuq suv ichaylik.', cyr: 'Тўғри! Мен жуда чанқадим. Совуқ сув ичайлик.' },
        uzPhon: 'toʻgʻ-ri! men ju-da chan-qa-dim. so-vuq suv i-chay-lik',
        he: { voweled: 'נָכוֹן! אֲנִי צְמֵאָה מְאוֹד. בּוֹא נִשְׁתֶּה מַיִם קָרִים.', plain: 'נכון! אני צמאה מאוד. בוא נשתה מים קרים.' },
        hePhon: 'na-chon! a-ni tzme-a me-od. bo nish-te ma-yim ka-rim',
        en: 'True! I am very thirsty. Let us drink cold water.'
      },
      {
        id: 'd_wth_3', voice: 'm', speaker: { en: 'Omer', he: 'עומר', uz: { lat: 'Omer', cyr: 'Омер' } },
        uz: { lat: 'Yaxshi fikr! Bu doʻkon yaqin va arzon.', cyr: 'Яхши фикр! Бу дўкон яқин ва арзон.' },
        uzPhon: 'yax-shi fikr! bu doʻ-kon ya-qin va ar-zon',
        he: { voweled: 'רַעְיוֹן טוֹב! הַחֲנוּת הַזֹּאת קְרוֹבָה וְזוֹלָה.', plain: 'רעיון טוב! החנות הזאת קרובה וזולה.' },
        hePhon: 'ra-a-yon tov! ha-cha-nut ha-zot kro-va ve-zo-la',
        en: 'Good idea! This shop is close and inexpensive.'
      },
      {
        id: 'd_wth_4', voice: 'f', speaker: { en: 'Nilufar', he: 'נילופר', uz: { lat: 'Nilufar', cyr: 'Нилуфар' } },
        uz: { lat: 'Zoʻr, birga boraylik!', cyr: 'Зўр, бирга борайлик!' },
        uzPhon: 'zoʻr, bir-ga bo-ray-lik',
        he: { voweled: 'מְעֻלֶּה, בּוֹא נֵלֵךְ בְּיַחַד!', plain: 'מעולה, בוא נלך ביחד!' },
        hePhon: 'me-u-le, bo ne-lech be-ya-chad',
        en: 'Awesome, let us go together!'
      }
    ],
    questions: [
      {
        prompt: {
          en: 'How does Nilufar feel?',
          he: 'איך נילופר מרגישה?',
          uz: { lat: 'Nilufar oʻzini qanday his qilyapti?', cyr: 'Нилуфар ўзини қандай ҳис қиляпти?' }
        },
        options: [
          { en: 'Very cold', he: 'קר לה מאוד', uz: { lat: 'Juda sovqotgan', cyr: 'Жуда совқотган' } },
          { en: 'Very thirsty', he: 'צמאה מאוד', uz: { lat: 'Juda chanqagan', cyr: 'Жуда чанқаган' } },
          { en: 'Sleepy', he: 'עייפה', uz: { lat: 'Uyqusi kelgan', cyr: 'Уйқуси келган' } }
        ],
        correctIndex: 1
      },
      {
        prompt: {
          en: 'How does Omer describe the shop?',
          he: 'איך עומר מתאר את החנות?',
          uz: { lat: 'Omer doʻkonni qanday tasvirladi?', cyr: 'Омер дўконни қандай тасвирлади?' }
        },
        options: [
          { en: 'Far and expensive', he: 'רחוקה ויקרה', uz: { lat: 'Uzoq va qimmat', cyr: 'Узоқ ва қиммат' } },
          { en: 'Close and cheap', he: 'קרובה וזולה', uz: { lat: 'Yaqin va arzon', cyr: 'Яқин ва арзон' } },
          { en: 'Closed today', he: 'סגורה היום', uz: { lat: 'Bugun yopiq', cyr: 'Бугун ёпиқ' } }
        ],
        correctIndex: 1
      }
    ]
  },

  {
    id: 'dlg_verbs',
    title: {
      en: 'Story: Yesterday at the Market',
      he: 'שיחה: אתמול בשוק ומחר בעבודה',
      uz: { lat: 'Suhbat: Kecha bozorda, ertaga ishda', cyr: 'Суҳбат: Кеча бозорда, эртага ишда' }
    },
    setting: {
      en: 'Practicing past, present, and future tenses naturally.',
      he: 'מתרגלים עבר, הווה ועתיד בשיחה טבעית.',
      uz: { lat: 'Oʻtgan, hozirgi va kelasi zamonni jonli suhbatda mashq qilish.', cyr: 'Ўтган, ҳозирги ва келаси замонни жонли суҳбатда машқ қилиш.' }
    },
    lines: [
      {
        id: 'd_vrb_1', voice: 'f', speaker: { en: 'Tamar', he: 'תמר', uz: { lat: 'Tamar', cyr: 'Тамар' } },
        uz: { lat: 'Kecha nima qildingiz?', cyr: 'Кеча нима қилдингиз?' },
        uzPhon: 'ke-cha ni-ma qil-din-giz',
        he: { voweled: 'מָה עָשִׂיתָ אֶתְמוֹל?', plain: 'מה עשית אתמול?' },
        hePhon: 'ma a-si-ta et-mol',
        en: 'What did you do yesterday?'
      },
      {
        id: 'd_vrb_2', voice: 'm', speaker: { en: 'Farrux', he: 'פארוך', uz: { lat: 'Farrux', cyr: 'Фаррух' } },
        uz: { lat: 'Kecha bozorga bordim va yangi meva sotib oldim.', cyr: 'Кеча бозорга бордим ва янги мева сотиб олдим.' },
        uzPhon: 'ke-cha bo-zor-ga bor-dim va yan-gi me-va so-tib ol-dim',
        he: { voweled: 'אֶתְמוֹל הָלַכְתִּי לַשּׁוּק וְקָנִיתִי פֵּרוֹת טְרִיִּים.', plain: 'אתמול הלכתי לשוק וקניתי פירות טריים.' },
        hePhon: 'et-mol ha-lach-ti la-shuk ve-ka-ni-ti pe-rot tri-yim',
        en: 'Yesterday I went to the market and bought fresh fruit.'
      },
      {
        id: 'd_vrb_3', voice: 'f', speaker: { en: 'Tamar', he: 'תמר', uz: { lat: 'Tamar', cyr: 'Тамар' } },
        uz: { lat: 'Zoʻr! Ertaga nima qilasiz?', cyr: 'Зўр! Эртага нима қиласиз?' },
        uzPhon: 'zoʻr! er-ta-ga ni-ma qi-la-siz',
        he: { voweled: 'מְעֻלֶּה! מָה תַּעֲשֶׂה מָחָר?', plain: 'מעולה! מה תעשה מחר?' },
        hePhon: 'me-u-le! ma ta-a-se ma-char',
        en: 'Awesome! What will you do tomorrow?'
      },
      {
        id: 'd_vrb_4', voice: 'm', speaker: { en: 'Farrux', he: 'פארוך', uz: { lat: 'Farrux', cyr: 'Фаррух' } },
        uz: { lat: 'Ertaga ishga boraman, kechqurun esa oʻqiyman.', cyr: 'Эртага ишга бораман, кечқурун эса ўқийман.' },
        uzPhon: 'er-ta-ga ish-ga bo-ra-man, kech-qu-run e-sa oʻ-qiy-man',
        he: { voweled: 'מָחָר אֵלֵךְ לָעֲבוֹדָה, וּבָעֶרֶב אֶלְמַד.', plain: 'מחר אלך לעבודה, ובערב אלמד.' },
        hePhon: 'ma-char e-lech la-a-vo-da, u-va-e-rev el-mad',
        en: 'Tomorrow I will go to work, and in the evening I will study.'
      }
    ],
    questions: [
      {
        prompt: {
          en: 'What did Farrux buy yesterday?',
          he: 'מה פארוך קנה אתמול?',
          uz: { lat: 'Farrux kecha nima sotib oldi?', cyr: 'Фаррух кеча нима сотиб олди?' }
        },
        options: [
          { en: 'Fresh fruit', he: 'פירות טריים', uz: { lat: 'Yangi meva', cyr: 'Янги мева' } },
          { en: 'A new phone', he: 'טלפון חדש', uz: { lat: 'Yangi telefon', cyr: 'Янги телефон' } },
          { en: 'Medicine', he: 'תרופה', uz: { lat: 'Dori', cyr: 'Дори' } }
        ],
        correctIndex: 0
      },
      {
        prompt: {
          en: 'What will Farrux do tomorrow evening?',
          he: 'מה פארוך יעשה מחר בערב?',
          uz: { lat: 'Farrux ertaga kechqurun nima qiladi?', cyr: 'Фаррух эртага кечқурун нима қилади?' }
        },
        options: [
          { en: 'Go to the market', he: 'ילך לשוק', uz: { lat: 'Bozorga boradi', cyr: 'Бозорга боради' } },
          { en: 'Study', he: 'ילמד', uz: { lat: 'Oʻqiydi', cyr: 'Ўқийди' } },
          { en: 'Take a train', he: 'יסע ברכבת', uz: { lat: 'Poyezdda ketadi', cyr: 'Поездда кетади' } }
        ],
        correctIndex: 1
      }
    ]
  },

  {
    id: 'dlg_services',
    title: {
      en: 'Story: At the Bank Counter',
      he: 'שיחה: בדלפק הבנק',
      uz: { lat: 'Suhbat: Bankda', cyr: 'Суҳбат: Банкда' }
    },
    setting: {
      en: 'Showing ID, asking what a document means, and signing.',
      he: 'מציגים תעודה, שואלים מה כתוב במסמך וחותמים.',
      uz: { lat: 'Guvohnoma koʻrsatish, hujjat maʼnosini soʻrash va imzo qoʻyish.', cyr: 'Гувоҳнома кўрсатиш, ҳужжат маъносини сўраш ва имзо қўйиш.' }
    },
    lines: [
      {
        id: 'd_srv_1', voice: 'f', speaker: { en: 'Bank Clerk', he: 'פקידה', uz: { lat: 'Bank xodimi', cyr: 'Банк ходими' } },
        uz: { lat: 'Salom! Sizga qanday yordam bera olaman?', cyr: 'Салом! Сизга қандай ёрдам бера оламан?' },
        uzPhon: 'sa-lom! siz-ga qan-day yor-dam be-ra o-la-man',
        he: { voweled: 'שָׁלוֹם! אֵיךְ אֶפְשָׁר לַעֲזֹר לְךָ?', plain: 'שלום! איך אפשר לעזור לך?' },
        hePhon: 'sha-lom! eich ef-shar la-a-zor le-cha',
        en: 'Hello! How can I help you?'
      },
      {
        id: 'd_srv_2', voice: 'm', speaker: { en: 'Customer', he: 'לקוח', uz: { lat: 'Mijoz', cyr: 'Мижоз' } },
        uz: { lat: 'Pul oʻtkazmoqchiman. Mana mening pasportim.', cyr: 'Пул ўтказмоқчиман. Мана менинг паспортим.' },
        uzPhon: 'pul oʻt-kaz-moq-chi-man. ma-na me-ning pas-por-tim',
        he: { voweled: 'אֲנִי רוֹצֶה לְהַעֲבִיר כֶּסֶף. הִנֵּה הַדַּרְכּוֹן שֶׁלִּי.', plain: 'אני רוצה להעביר כסף. הנה הדרכון שלי.' },
        hePhon: 'a-ni ro-tze le-ha-a-vir ke-sef. hi-ne ha-dar-kon she-li',
        en: 'I want to transfer money. Here is my passport.'
      },
      {
        id: 'd_srv_3', voice: 'f', speaker: { en: 'Bank Clerk', he: 'פקידה', uz: { lat: 'Bank xodimi', cyr: 'Банк ходими' } },
        uz: { lat: 'Rahmat. Iltimos, shu hujjatga imzo qoʻying.', cyr: 'Раҳмат. Илтимос, шу ҳужжатга имзо қўйинг.' },
        uzPhon: 'rah-mat. il-ti-mos, shu huj-jat-ga im-zo qoʻ-ying',
        he: { voweled: 'תּוֹדָה. בְּבַקָּשָׁה תַּחְתֹּם עַל הַמִּסְמָךְ הַזֶּה.', plain: 'תודה. בבקשה תחתום על המסמך הזה.' },
        hePhon: 'to-da. be-va-ka-sha tach-tom al ha-mis-mach ha-ze',
        en: 'Thank you. Please sign this document.'
      },
      {
        id: 'd_srv_4', voice: 'm', speaker: { en: 'Customer', he: 'לקוח', uz: { lat: 'Mijoz', cyr: 'Мижоз' } },
        uz: { lat: 'Yordamingiz uchun katta rahmat! Xayr.', cyr: 'Ёрдамингиз учун катта раҳмат! Хайр.' },
        uzPhon: 'yor-da-min-giz u-chun kat-ta rah-mat! xayr',
        he: { voweled: 'תּוֹדָה רַבָּה עַל הָעֶזְרָה! לְהִתְרָאוֹת.', plain: 'תודה רבה על העזרה! להתראות.' },
        hePhon: 'to-da ra-ba al ha-ez-ra! le-hit-ra-ot',
        en: 'Thank you very much for the help! Goodbye.'
      }
    ],
    questions: [
      {
        prompt: {
          en: 'What does the customer want to do at the bank?',
          he: 'מה הלקוח רוצה לעשות בבנק?',
          uz: { lat: 'Mijoz bankda nima qilmoqchi?', cyr: 'Мижоз банкда нима қилмоқчи?' }
        },
        options: [
          { en: 'Transfer money', he: 'להעביר כסף', uz: { lat: 'Pul oʻtkazmoqchi', cyr: 'Пул ўтказмоқчи' } },
          { en: 'Send a package', he: 'לשלוח חבילה', uz: { lat: 'Joʻnatma yubormoqchi', cyr: 'Жўнатма юбормоқчи' } },
          { en: 'Buy a ticket', he: 'לקנות כרטיס', uz: { lat: 'Chipta olmoqchi', cyr: 'Чипта олмоқчи' } }
        ],
        correctIndex: 0
      },
      {
        prompt: {
          en: 'What does the clerk ask him to do?',
          he: 'מה הפקידה מבקשת ממנו לעשות?',
          uz: { lat: 'Xodim undan nima qilishni soʻradi?', cyr: 'Ходим ундан нима қилишни сўради?' }
        },
        options: [
          { en: 'Come back tomorrow', he: 'לחזור מחר', uz: { lat: 'Ertaga kelishni', cyr: 'Эртага келишни' } },
          { en: 'Sign the document', he: 'לחתום על המסמך', uz: { lat: 'Hujjatga imzo qoʻyishni', cyr: 'Ҳужжатга имзо қўйишни' } },
          { en: 'Call the doctor', he: 'להתקשר לרופא', uz: { lat: 'Shifokorga qoʻngʻiroq qilishni', cyr: 'Шифокорга қўнғироқ қилишни' } }
        ],
        correctIndex: 1
      }
    ]
  }
];

export const DIALOGUE_MAP = Object.fromEntries(DIALOGUES.map((d) => [d.id, d]));
