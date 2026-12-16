/**
 * Shared verified bilingual lexicon & phrase bank (Uzbek Latin/Cyrillic ↔ Hebrew Voweled/Plain ↔ English).
 * Powers lessons, word-bank builders, audio pre-generation, spaced repetition, and the Real-Life Israel Phrasebook.
 */

import { LEXICON_EXTRA } from './lexiconExtra.js';

const BASE_LEXICON = [
  // ==================== CORE WORDS & ALPHABET STAGE BUILDERS ====================
  {
    id: 'w_salom', category: 'greetings', cognate: true,
    uz: { lat: 'Salom', cyr: 'Салом' }, uzPhon: 'sa-lom',
    he: { voweled: 'שָׁלוֹם', plain: 'שלום' }, hePhon: 'sha-lom',
    en: 'Hello / Peace',
    note: {
      en: 'Both "Salom" and "Shalom" share the same ancient Semitic root for peace — an instant bridge!',
      he: 'גם "Salom" וגם "שלום" מגיעות מאותו שורש עתיק! פתיחה מושלמת.',
      uz: { lat: '"Salom" va "Shalom" bir xil qadimiy ildizga ega — eslab qolish juda oson!', cyr: '"Салом" ва "Шалом" бир хил қадимий илдизга эга — эслаб қолиш жуда осон!' }
    }
  },
  {
    id: 'w_aba', category: 'greetings',
    uz: { lat: 'Ota', cyr: 'Ота' }, uzPhon: 'o-ta',
    he: { voweled: 'אַבָּא', plain: 'אבא' }, hePhon: 'a-ba',
    en: 'Father / Dad'
  },
  {
    id: 'w_ima', category: 'greetings',
    uz: { lat: 'Ona', cyr: 'Она' }, uzPhon: 'o-na',
    he: { voweled: 'אִמָּא', plain: 'אמא' }, hePhon: 'i-ma',
    en: 'Mother / Mom'
  },
  {
    id: 'w_no', category: 'greetings',
    uz: { lat: 'Yoʻq', cyr: 'Йўқ' }, uzPhon: 'yoq',
    he: { voweled: 'לֹא', plain: 'לא' }, hePhon: 'lo',
    en: 'No'
  },
  {
    id: 'w_yes', category: 'greetings',
    uz: { lat: 'Ha', cyr: 'Ҳа' }, uzPhon: 'ha',
    he: { voweled: 'כֵּן', plain: 'כן' }, hePhon: 'ken',
    en: 'Yes'
  },
  {
    id: 'w_name', category: 'greetings',
    uz: { lat: 'Ism', cyr: 'Исм' }, uzPhon: 'ism',
    he: { voweled: 'שֵׁם', plain: 'שם' }, hePhon: 'shem',
    en: 'Name'
  },
  {
    id: 'w_there', category: 'greetings',
    uz: { lat: 'U yerda', cyr: 'У ерда' }, uzPhon: 'u yer-da',
    he: { voweled: 'שָׁם', plain: 'שם' }, hePhon: 'sham',
    en: 'There'
  },
  {
    id: 'w_of', category: 'greetings',
    uz: { lat: 'ning (ega)', cyr: 'нинг (эга)' }, uzPhon: '-ning',
    he: { voweled: 'שֶׁל', plain: 'של' }, hePhon: 'shel',
    en: 'Of / Belonging to'
  },
  {
    id: 'w_come', category: 'greetings',
    uz: { lat: 'Kel', cyr: 'Кел' }, uzPhon: 'kel',
    he: { voweled: 'בּוֹא', plain: 'בוא' }, hePhon: 'bo',
    en: 'Come!'
  },
  {
    id: 'w_non', category: 'supermarket',
    uz: { lat: 'Non', cyr: 'Нон' }, uzPhon: 'non',
    he: { voweled: 'לֶחֶם', plain: 'לחם' }, hePhon: 'le-chem',
    en: 'Bread'
  },
  {
    id: 'w_olma', category: 'supermarket',
    uz: { lat: 'Olma', cyr: 'Олма' }, uzPhon: 'ol-ma',
    he: { voweled: 'תַּפּוּחַ', plain: 'תפוח' }, hePhon: 'ta-pu-ach',
    en: 'Apple'
  },
  {
    id: 'w_limon', category: 'supermarket', cognate: true,
    uz: { lat: 'Limon', cyr: 'Лимон' }, uzPhon: 'li-mon',
    he: { voweled: 'לִימוֹן', plain: 'לימון' }, hePhon: 'li-mon',
    en: 'Lemon',
    note: {
      en: 'Exact same word in both languages: Limon / לִימוֹן!',
      he: 'אותה מילה בדיוק בשתי השפות: לִימוֹן = Limon!',
      uz: { lat: 'Ikkala tilda ham bir xil: Limon = לִימוֹן!', cyr: 'Иккала тилда ҳам бир хил: Лимон = לִימוֹן!' }
    }
  },
  {
    id: 'w_banana', category: 'supermarket', cognate: true,
    uz: { lat: 'Banan', cyr: 'Банан' }, uzPhon: 'ba-nan',
    he: { voweled: 'בַּנָּנָה', plain: 'בננה' }, hePhon: 'ba-na-na',
    en: 'Banana'
  },
  {
    id: 'w_soat', category: 'numbers',
    uz: { lat: 'Soat', cyr: 'Соат' }, uzPhon: 'so-at',
    he: { voweled: 'שָׁעָה', plain: 'שעה' }, hePhon: 'sha-a',
    en: 'Hour / Clock'
  },
  {
    id: 'w_men', category: 'greetings',
    uz: { lat: 'Men', cyr: 'Мен' }, uzPhon: 'men',
    he: { voweled: 'אֲנִי', plain: 'אני' }, hePhon: 'a-ni',
    en: 'I'
  },
  {
    id: 'w_sen', category: 'greetings',
    uz: { lat: 'Sen', cyr: 'Сен' }, uzPhon: 'sen',
    he: { voweled: 'אַתָּה', plain: 'אתה' }, hePhon: 'a-ta',
    en: 'You (informal / m.)'
  },
  {
    id: 'w_at', category: 'greetings',
    uz: { lat: 'Siz', cyr: 'Сиз' }, uzPhon: 'siz',
    he: { voweled: 'אַתְּ', plain: 'את' }, hePhon: 'at',
    en: 'You (polite UZ / fem. HE)',
    note: {
      en: 'Uzbek uses "Siz" for respect regardless of gender; Hebrew distinguishes masculine אַתָּה (ata) and feminine אַתְּ (at).',
      he: 'באוזבקית אין זכר ונקבה — משתמשים ב־Siz לפנייה מנומסת לכולם, וב־Sen לחברים קרובים.',
      uz: { lat: 'Ibroniychada "sen" jinsga qarab oʻzgaradi: erkaklarga אַתָּה (ata), ayollarga אַתְּ (at)!', cyr: 'Ибронийчада "сен" жинсга қараб ўзгаради: эркакларга אַתָּה (ата), аёлларга אַתְּ (ат)!' }
    }
  },
  {
    id: 'w_water', category: 'supermarket',
    uz: { lat: 'Suv', cyr: 'Сув' }, uzPhon: 'suv',
    he: { voweled: 'מַיִם', plain: 'מים' }, hePhon: 'ma-yim',
    en: 'Water'
  },
  {
    id: 'w_milk', category: 'supermarket',
    uz: { lat: 'Sut', cyr: 'Сут' }, uzPhon: 'sut',
    he: { voweled: 'חָלָב', plain: 'חלב' }, hePhon: 'cha-lav',
    en: 'Milk'
  },
  {
    id: 'w_what', category: 'greetings',
    uz: { lat: 'Nima', cyr: 'Нима' }, uzPhon: 'ni-ma',
    he: { voweled: 'מָה', plain: 'מה' }, hePhon: 'ma',
    en: 'What'
  },
  {
    id: 'w_today', category: 'greetings',
    uz: { lat: 'Bugun', cyr: 'Бугун' }, uzPhon: 'bu-gun',
    he: { voweled: 'הַיּוֹם', plain: 'היום' }, hePhon: 'ha-yom',
    en: 'Today'
  },
  {
    id: 'w_house', category: 'greetings',
    uz: { lat: 'Uy', cyr: 'Уй' }, uzPhon: 'uy',
    he: { voweled: 'בַּיִת', plain: 'בית' }, hePhon: 'ba-yit',
    en: 'House / Home'
  },
  {
    id: 'w_book', category: 'greetings', cognate: true,
    uz: { lat: 'Kitob', cyr: 'Китоб' }, uzPhon: 'ki-tob',
    he: { voweled: 'סֵפֶר', plain: 'ספר' }, hePhon: 'se-fer',
    en: 'Book',
    note: {
      en: 'Uzbek "kitob" comes from the same root K-T-B as Hebrew כְּתָב (ktav — writing) and מִכְתָּב (michtav — letter)!',
      he: 'שימו לב לשורש המשותף: Kitob באוזבקית מגיעה משורש כ-ת-ב (כתב / מכתב בעברית)!',
      uz: { lat: 'Oʻzbekcha "kitob" soʻzi ibroniycha "מִכְתָּב" (mixtav — xat) bilan bir xil K-T-V ildizidan!', cyr: 'Ўзбекча "китоб" сўзи ибронийча "מִכְתָּב" (михтав — хат) билан бир хил К-Т-В илдизидан!' }
    }
  },
  {
    id: 'w_this', category: 'numbers',
    uz: { lat: 'Bu', cyr: 'Бу' }, uzPhon: 'bu',
    he: { voweled: 'זֶה', plain: 'זה' }, hePhon: 'ze',
    en: 'This'
  },
  {
    id: 'w_there_is', category: 'numbers',
    uz: { lat: 'Bor', cyr: 'Бор' }, uzPhon: 'bor',
    he: { voweled: 'יֵשׁ', plain: 'יש' }, hePhon: 'yesh',
    en: 'There is / Have'
  },
  {
    id: 'w_there_is_not', category: 'numbers',
    uz: { lat: 'Yoʻq', cyr: 'Йўқ' }, uzPhon: 'yoq',
    he: { voweled: 'אֵין', plain: 'אין' }, hePhon: 'ein',
    en: 'There is not / None'
  },
  {
    id: 'w_needed', category: 'numbers',
    uz: { lat: 'Kerak', cyr: 'Керак' }, uzPhon: 'ke-rak',
    he: { voweled: 'צָרִיךְ', plain: 'צריך' }, hePhon: 'tza-rich',
    en: 'Need / Needed'
  },
  {
    id: 'w_want', category: 'numbers',
    uz: { lat: 'Xohlayman', cyr: 'Хоҳлайман' }, uzPhon: 'xoh-lay-man',
    he: { voweled: 'רוֹצֶה', plain: 'רוצה' }, hePhon: 'ro-tze',
    en: 'Want (m./f. rotze / rotza)'
  },

  // ==================== GREETINGS & DAILY CHAT ====================
  {
    id: 'w_thanks', category: 'greetings',
    uz: { lat: 'Rahmat', cyr: 'Раҳмат' }, uzPhon: 'rah-mat',
    he: { voweled: 'תּוֹדָה', plain: 'תודה' }, hePhon: 'to-da',
    en: 'Thank you'
  },
  {
    id: 'w_thanks_much', category: 'greetings',
    uz: { lat: 'Katta rahmat', cyr: 'Катта раҳмат' }, uzPhon: 'kat-ta rah-mat',
    he: { voweled: 'תּוֹדָה רַבָּה', plain: 'תודה רבה' }, hePhon: 'to-da ra-ba',
    en: 'Thank you very much'
  },
  {
    id: 'w_please', category: 'greetings',
    uz: { lat: 'Iltimos', cyr: 'Илтимос' }, uzPhon: 'il-ti-mos',
    he: { voweled: 'בְּבַקָּשָׁה', plain: 'בבקשה' }, hePhon: 'be-va-ka-sha',
    en: 'Please / You are welcome'
  },
  {
    id: 'w_sorry', category: 'greetings',
    uz: { lat: 'Kechirasiz', cyr: 'Кечирасиз' }, uzPhon: 'ke-chi-ra-siz',
    he: { voweled: 'סְלִיחָה', plain: 'סליחה' }, hePhon: 'sli-cha',
    en: 'Excuse me / Sorry'
  },
  {
    id: 'w_goodbye', category: 'greetings',
    uz: { lat: 'Xayr', cyr: 'Хайр' }, uzPhon: 'xayr',
    he: { voweled: 'לְהִתְרָאוֹת', plain: 'להתראות' }, hePhon: 'le-hit-ra-ot',
    en: 'Goodbye'
  },
  {
    id: 'w_good', category: 'greetings',
    uz: { lat: 'Yaxshi', cyr: 'Яхши' }, uzPhon: 'yax-shi',
    he: { voweled: 'טוֹב', plain: 'טוב' }, hePhon: 'tov',
    en: 'Good / Fine'
  },
  {
    id: 'w_morning', category: 'greetings',
    uz: { lat: 'Ertalab', cyr: 'Эрталаб' }, uzPhon: 'er-ta-lab',
    he: { voweled: 'בּוֹקֶר', plain: 'בוקר' }, hePhon: 'bo-ker',
    en: 'Morning'
  },
  {
    id: 'w_evening', category: 'greetings',
    uz: { lat: 'Kechqurun', cyr: 'Кечқурун' }, uzPhon: 'kech-qu-run',
    he: { voweled: 'עֶרֶב', plain: 'ערב' }, hePhon: 'e-rev',
    en: 'Evening'
  },
  {
    id: 'p_good_morning', category: 'greetings',
    uz: { lat: 'Xayrli tong', cyr: 'Хайрли тонг' }, uzPhon: 'xayr-li tong',
    he: { voweled: 'בּוֹקֶר טוֹב', plain: 'בוקר טוב' }, hePhon: 'bo-ker tov',
    en: 'Good morning'
  },
  {
    id: 'p_good_evening', category: 'greetings',
    uz: { lat: 'Xayrli kech', cyr: 'Хайрли кеч' }, uzPhon: 'xayr-li kech',
    he: { voweled: 'עֶרֶב טוֹב', plain: 'ערב טוב' }, hePhon: 'e-rev tov',
    en: 'Good evening'
  },
  {
    id: 'p_how_are_you', category: 'greetings',
    uz: { lat: 'Qalaysiz?', cyr: 'Қалайсиз?' }, uzPhon: 'qa-lay-siz',
    he: { voweled: 'מָה שְׁלוֹמְךָ?', plain: 'מה שלומך?' }, hePhon: 'ma shlom-cha',
    en: 'How are you?'
  },
  {
    id: 'p_im_good', category: 'greetings',
    uz: { lat: 'Yaxshiman, rahmat', cyr: 'Яхшиман, раҳмат' }, uzPhon: 'yax-shi-man rah-mat',
    he: { voweled: 'הַכֹּל טוֹב, תּוֹדָה', plain: 'הכל טוב, תודה' }, hePhon: 'ha-kol tov, to-da',
    en: 'All good, thank you'
  },
  {
    id: 'p_whats_your_name', category: 'greetings',
    uz: { lat: 'Ismingiz nima?', cyr: 'Исмингиз нима?' }, uzPhon: 'is-min-giz ni-ma',
    he: { voweled: 'אֵיךְ קוֹרְאִים לְךָ?', plain: 'איך קוראים לך?' }, hePhon: 'eich kor-im le-cha',
    en: 'What is your name?'
  },
  {
    id: 'p_my_name_is', category: 'greetings',
    uz: { lat: 'Mening ismim...', cyr: 'Менинг исмим...' }, uzPhon: 'me-ning is-mim',
    he: { voweled: 'קוֹרְאִים לִי...', plain: 'קוראים לי...' }, hePhon: 'kor-im li',
    en: 'My name is...'
  },
  {
    id: 'p_nice_to_meet', category: 'greetings',
    uz: { lat: 'Tanishganimdan xursandman', cyr: 'Танишганимдан хурсандман' }, uzPhon: 'ta-nish-ga-nim-dan xur-sand-man',
    he: { voweled: 'נָעִים מְאוֹד', plain: 'נעים מאוד' }, hePhon: 'na-im me-od',
    en: 'Nice to meet you'
  },
  {
    id: 'p_didnt_understand', category: 'greetings',
    uz: { lat: 'Men tushunmadim', cyr: 'Мен тушунмадим' }, uzPhon: 'men tu-shun-ma-dim',
    he: { voweled: 'לֹא הֵבַנְתִּי', plain: 'לא הבנתי' }, hePhon: 'lo he-van-ti',
    en: 'I did not understand'
  },
  {
    id: 'p_speak_slower', category: 'greetings',
    uz: { lat: 'Iltimos, sekinroq ayting', cyr: 'Илтимос, секинроқ айтинг' }, uzPhon: 'il-ti-mos se-kin-roq ay-ting',
    he: { voweled: 'בְּבַקָּשָׁה, יוֹתֵר לְאַט', plain: 'בבקשה, יותר לאט' }, hePhon: 'be-va-ka-sha yo-ter le-at',
    en: 'Please, slower'
  },

  // ==================== NUMBERS & ESSENTIAL GRAMMAR ====================
  {
    id: 'n_1', category: 'numbers',
    uz: { lat: 'Bir', cyr: 'Бир' }, uzPhon: 'bir',
    he: { voweled: 'אַחַת', plain: 'אחת' }, hePhon: 'a-chat',
    en: 'One (1)'
  },
  {
    id: 'n_2', category: 'numbers',
    uz: { lat: 'Ikki', cyr: 'Икки' }, uzPhon: 'ik-ki',
    he: { voweled: 'שְׁתַּיִם', plain: 'שתיים' }, hePhon: 'shta-yim',
    en: 'Two (2)'
  },
  {
    id: 'n_3', category: 'numbers',
    uz: { lat: 'Uch', cyr: 'Уч' }, uzPhon: 'uch',
    he: { voweled: 'שָׁלוֹשׁ', plain: 'שלוש' }, hePhon: 'sha-losh',
    en: 'Three (3)'
  },
  {
    id: 'n_4', category: 'numbers',
    uz: { lat: 'Toʻrt', cyr: 'Тўрт' }, uzPhon: 'toʻrt',
    he: { voweled: 'אַרְבַּע', plain: 'ארבע' }, hePhon: 'ar-ba',
    en: 'Four (4)'
  },
  {
    id: 'n_5', category: 'numbers',
    uz: { lat: 'Besh', cyr: 'Беш' }, uzPhon: 'besh',
    he: { voweled: 'חָמֵשׁ', plain: 'חמש' }, hePhon: 'cha-mesh',
    en: 'Five (5)'
  },
  {
    id: 'n_10', category: 'numbers',
    uz: { lat: 'Oʻn', cyr: 'Ўн' }, uzPhon: 'oʻn',
    he: { voweled: 'עֶשֶׂר', plain: 'עשר' }, hePhon: 'e-ser',
    en: 'Ten (10)'
  },
  {
    id: 'n_20', category: 'numbers',
    uz: { lat: 'Yigirma', cyr: 'Йигирма' }, uzPhon: 'yi-gir-ma',
    he: { voweled: 'עֶשְׂרִים', plain: 'עשרים' }, hePhon: 'es-rim',
    en: 'Twenty (20)'
  },
  {
    id: 'n_50', category: 'numbers',
    uz: { lat: 'Ellik', cyr: 'Эллик' }, uzPhon: 'el-lik',
    he: { voweled: 'חֲמִשִּׁים', plain: 'חמישים' }, hePhon: 'cha-mi-shim',
    en: 'Fifty (50)'
  },
  {
    id: 'n_100', category: 'numbers',
    uz: { lat: 'Yuz', cyr: 'Юз' }, uzPhon: 'yuz',
    he: { voweled: 'מֵאָה', plain: 'מאה' }, hePhon: 'me-a',
    en: 'One hundred (100)'
  },
  {
    id: 'w_how_much', category: 'numbers',
    uz: { lat: 'Qancha', cyr: 'Қанча' }, uzPhon: 'qan-cha',
    he: { voweled: 'כַּמָּה', plain: 'כמה' }, hePhon: 'ka-ma',
    en: 'How much / How many'
  },
  {
    id: 'w_where', category: 'numbers',
    uz: { lat: 'Qayerda', cyr: 'Қаерда' }, uzPhon: 'qa-yer-da',
    he: { voweled: 'אֵיפֹה', plain: 'איפה' }, hePhon: 'ei-fo',
    en: 'Where'
  },
  {
    id: 'w_money', category: 'numbers',
    uz: { lat: 'Pul', cyr: 'Пул' }, uzPhon: 'pul',
    he: { voweled: 'כֶּסֶף', plain: 'כסף' }, hePhon: 'ke-sef',
    en: 'Money'
  },
  {
    id: 'p_how_much_cost', category: 'numbers',
    uz: { lat: 'Bu qancha turadi?', cyr: 'Бу қанча туради?' }, uzPhon: 'bu qan-cha tu-ra-di',
    he: { voweled: 'כַּמָּה זֶה עוֹלֶה?', plain: 'כמה זה עולה?' }, hePhon: 'ka-ma ze o-le',
    en: 'How much does this cost?'
  },
  {
    id: 'p_i_need_water', category: 'numbers',
    uz: { lat: 'Menga suv kerak', cyr: 'Менга сув керак' }, uzPhon: 'men-ga suv ke-rak',
    he: { voweled: 'אֲנִי צָרִיךְ מַיִם', plain: 'אני צריך מים' }, hePhon: 'a-ni tza-rich ma-yim',
    en: 'I need water'
  },
  {
    id: 'p_i_want_bread', category: 'numbers',
    uz: { lat: 'Men non xohlayman', cyr: 'Мен нон хоҳлайман' }, uzPhon: 'men non xoh-lay-man',
    he: { voweled: 'אֲנִי רוֹצֶה לֶחֶם', plain: 'אני רוצה לחם' }, hePhon: 'a-ni ro-tze le-chem',
    en: 'I want bread'
  },

  // ==================== SUPERMARKET (בסופרמרקט / SUPERMARKETDA) ====================
  {
    id: 'w_shop', category: 'supermarket',
    uz: { lat: 'Doʻkon', cyr: 'Дўкон' }, uzPhon: 'doʻ-kon',
    he: { voweled: 'חֲנוּת', plain: 'חנות' }, hePhon: 'cha-nut',
    en: 'Shop / Store'
  },
  {
    id: 'w_supermarket', category: 'supermarket', cognate: true,
    uz: { lat: 'Supermarket', cyr: 'Супермаркет' }, uzPhon: 'su-per-mar-ket',
    he: { voweled: 'סוּפֶּרְמַרְקֶט', plain: 'סופרמרקט' }, hePhon: 'su-per-mar-ket',
    en: 'Supermarket'
  },
  {
    id: 'w_tea', category: 'supermarket',
    uz: { lat: 'Choy', cyr: 'Чой' }, uzPhon: 'choy',
    he: { voweled: 'תֵּה', plain: 'תה' }, hePhon: 'te',
    en: 'Tea'
  },
  {
    id: 'w_sugar', category: 'supermarket', cognate: true,
    uz: { lat: 'Shakar', cyr: 'Шакар' }, uzPhon: 'sha-kar',
    he: { voweled: 'סֻכָּר', plain: 'סוכר' }, hePhon: 'su-kar',
    en: 'Sugar',
    note: {
      en: 'Another cognate! Shakar (UZ) ↔ Sukar (HE) ↔ Sugar (EN)!',
      he: 'עוד מילה משותפת: Shakar (אוזבקית) ↔ סוכר (עברית)!',
      uz: { lat: 'Yana bir oʻxshash soʻz: Shakar ↔ סֻכָּר (Sukar)!', cyr: 'Яна бир ўхшаш сўз: Шакар ↔ סֻכָּר (Сукар)!' }
    }
  },
  {
    id: 'w_salt', category: 'supermarket',
    uz: { lat: 'Tuz', cyr: 'Туз' }, uzPhon: 'tuz',
    he: { voweled: 'מֶלַח', plain: 'מלח' }, hePhon: 'me-lach',
    en: 'Salt'
  },
  {
    id: 'w_soap', category: 'supermarket', cognate: true,
    uz: { lat: 'Sovun', cyr: 'Совун' }, uzPhon: 'so-vun',
    he: { voweled: 'סַבּוֹן', plain: 'סבון' }, hePhon: 'sa-bon',
    en: 'Soap',
    note: {
      en: 'Almost identical: Sovun (UZ) ↔ Sabon (HE)!',
      he: 'כמעט זהה: Sovun (אוזבקית) ↔ סבון (עברית)!',
      uz: { lat: 'Deyarli bir xil: Sovun ↔ סַבּוֹן (Sabon)!', cyr: 'Деярли бир хил: Совун ↔ סַבּוֹן (Сабон)!' }
    }
  },
  {
    id: 'w_eggs', category: 'supermarket',
    uz: { lat: 'Tuxum', cyr: 'Тухум' }, uzPhon: 'tu-xum',
    he: { voweled: 'בֵּיצִים', plain: 'ביצים' }, hePhon: 'bei-tzim',
    en: 'Eggs'
  },
  {
    id: 'w_cheese', category: 'supermarket',
    uz: { lat: 'Pishloq', cyr: 'Пишлоқ' }, uzPhon: 'pish-loq',
    he: { voweled: 'גְּבִינָה', plain: 'גבינה' }, hePhon: 'gvi-na',
    en: 'Cheese'
  },
  {
    id: 'w_vegetables', category: 'supermarket',
    uz: { lat: 'Sabzavot', cyr: 'Сабзавот' }, uzPhon: 'sab-za-vot',
    he: { voweled: 'יְרָקוֹת', plain: 'ירקות' }, hePhon: 'ye-ra-kot',
    en: 'Vegetables'
  },
  {
    id: 'w_fruit', category: 'supermarket',
    uz: { lat: 'Meva', cyr: 'Мева' }, uzPhon: 'me-va',
    he: { voweled: 'פֵּרוֹת', plain: 'פירות' }, hePhon: 'pe-rot',
    en: 'Fruit'
  },
  {
    id: 'w_checkout', category: 'supermarket',
    uz: { lat: 'Kassa', cyr: 'Касса' }, uzPhon: 'kas-sa',
    he: { voweled: 'קֻפָּה', plain: 'קופה' }, hePhon: 'ku-pa',
    en: 'Checkout / Cash register'
  },
  {
    id: 'w_bag', category: 'supermarket',
    uz: { lat: 'Paket', cyr: 'Пакет' }, uzPhon: 'pa-ket',
    he: { voweled: 'שַׂקִּית', plain: 'שקית' }, hePhon: 'sa-kit',
    en: 'Plastic bag'
  },
  {
    id: 'w_card', category: 'supermarket', cognate: true,
    uz: { lat: 'Karta', cyr: 'Карта' }, uzPhon: 'kar-ta',
    he: { voweled: 'כַּרְטִיס', plain: 'כרטיס' }, hePhon: 'kar-tis',
    en: 'Card (credit/debit)'
  },
  {
    id: 'w_cash', category: 'supermarket',
    uz: { lat: 'Naqd pul', cyr: 'Нақд пул' }, uzPhon: 'naqd pul',
    he: { voweled: 'מְזֻמָּן', plain: 'מזומן' }, hePhon: 'me-zu-man',
    en: 'Cash'
  },
  {
    id: 'w_receipt', category: 'supermarket',
    uz: { lat: 'Chek', cyr: 'Чек' }, uzPhon: 'chek',
    he: { voweled: 'קַבָּלָה', plain: 'קבלה' }, hePhon: 'ka-ba-la',
    en: 'Receipt'
  },
  {
    id: 'p_where_is_bread', category: 'supermarket',
    uz: { lat: 'Non qayerda?', cyr: 'Нон қаерда?' }, uzPhon: 'non qa-yer-da',
    he: { voweled: 'אֵיפֹה הַלֶּחֶם?', plain: 'איפה הלחם?' }, hePhon: 'ei-fo ha-le-chem',
    en: 'Where is the bread?'
  },
  {
    id: 'p_where_is_milk', category: 'supermarket',
    uz: { lat: 'Sut qayerda?', cyr: 'Сут қаерда?' }, uzPhon: 'sut qa-yer-da',
    he: { voweled: 'אֵיפֹה הֶחָלָב?', plain: 'איפה החלב?' }, hePhon: 'ei-fo he-cha-lav',
    en: 'Where is the milk?'
  },
  {
    id: 'p_need_bag', category: 'supermarket',
    uz: { lat: 'Menga paket kerak', cyr: 'Менга пакет керак' }, uzPhon: 'men-ga pa-ket ke-rak',
    he: { voweled: 'אֶפְשָׁר שַׂקִּית בְּבַקָּשָׁה?', plain: 'אפשר שקית בבקשה?' }, hePhon: 'ef-shar sa-kit be-va-ka-sha',
    en: 'Can I have a bag, please?'
  },
  {
    id: 'p_pay_card', category: 'supermarket',
    uz: { lat: 'Karta bilan toʻlayman', cyr: 'Карта билан тўлайман' }, uzPhon: 'kar-ta bi-lan toʻ-lay-man',
    he: { voweled: 'אֲנִי מְשַׁלֵּם בְּכַרְטִיס', plain: 'אני משלם בכרטיס' }, hePhon: 'a-ni me-sha-lem be-kar-tis',
    en: 'I will pay by card'
  },
  {
    id: 'p_receipt_please', category: 'supermarket',
    uz: { lat: 'Iltimos, chek bering', cyr: 'Илтимос, чек беринг' }, uzPhon: 'il-ti-mos chek be-ring',
    he: { voweled: 'קַבָּלָה בְּבַקָּשָׁה', plain: 'קבלה בבקשה' }, hePhon: 'ka-ba-la be-va-ka-sha',
    en: 'Receipt, please'
  },

  // ==================== PHARMACY (בבית מרקחת / DORIXONADA) ====================
  {
    id: 'w_pharmacy', category: 'pharmacy',
    uz: { lat: 'Dorixona', cyr: 'Дорихона' }, uzPhon: 'do-ri-xo-na',
    he: { voweled: 'בֵּית מִרְקַחַת', plain: 'בית מרקחת' }, hePhon: 'beit mir-ka-chat',
    en: 'Pharmacy',
    note: {
      en: 'Notice how both languages build "pharmacy" from "house" + "medicine": dori + xona (house) ↔ beit (house) + mirkachat!',
      he: 'מגניב! בשתי השפות "בית מרקחת" בנוי מ"בית" + "תרופה": dori (תרופה) + xona (בית/חדר)!',
      uz: { lat: 'Qiziq oʻxshashlik: dori+xona = בֵּית (uy) + מִרְקַחַת (dori)!', cyr: 'Қизиқ ўхшашлик: дори+хона = בֵּית (уй) + מִרְקַחַת (дори)!' }
    }
  },
  {
    id: 'w_medicine', category: 'pharmacy',
    uz: { lat: 'Dori', cyr: 'Дори' }, uzPhon: 'do-ri',
    he: { voweled: 'תְּרוּפָה', plain: 'תרופה' }, hePhon: 'tru-fa',
    en: 'Medicine'
  },
  {
    id: 'w_head', category: 'pharmacy',
    uz: { lat: 'Bosh', cyr: 'Бош' }, uzPhon: 'bosh',
    he: { voweled: 'רֹאשׁ', plain: 'ראש' }, hePhon: 'rosh',
    en: 'Head'
  },
  {
    id: 'w_pain', category: 'pharmacy',
    uz: { lat: 'Ogʻriq', cyr: 'Оғриқ' }, uzPhon: 'ogʻ-riq',
    he: { voweled: 'כְּאֵב', plain: 'כאב' }, hePhon: 'ke-ev',
    en: 'Pain / Ache'
  },
  {
    id: 'w_fever', category: 'pharmacy',
    uz: { lat: 'Isitma', cyr: 'Иситма' }, uzPhon: 'i-sit-ma',
    he: { voweled: 'חֹם', plain: 'חום' }, hePhon: 'chom',
    en: 'Fever (temperature)'
  },
  {
    id: 'w_cough', category: 'pharmacy',
    uz: { lat: 'Yoʻtal', cyr: 'Йўтал' }, uzPhon: 'yoʻ-tal',
    he: { voweled: 'שִׁעוּל', plain: 'שיעול' }, hePhon: 'shi-ul',
    en: 'Cough'
  },
  {
    id: 'w_prescription', category: 'pharmacy',
    uz: { lat: 'Retsept', cyr: 'Рецепт' }, uzPhon: 'ret-sept',
    he: { voweled: 'מִרְשָׁם', plain: 'מרשם' }, hePhon: 'mir-sham',
    en: 'Prescription'
  },
  {
    id: 'w_allergy', category: 'pharmacy', cognate: true,
    uz: { lat: 'Allergiya', cyr: 'Аллергия' }, uzPhon: 'al-ler-gi-ya',
    he: { voweled: 'אַלֶרְגְּיָה', plain: 'אלרגיה' }, hePhon: 'a-ler-gya',
    en: 'Allergy'
  },
  {
    id: 'p_headache', category: 'pharmacy',
    uz: { lat: 'Boshim ogʻriyapti', cyr: 'Бошим оғрияпти' }, uzPhon: 'bo-shim ogʻ-ri-yap-ti',
    he: { voweled: 'כּוֹאֵב לִי הָרֹאשׁ', plain: 'כואב לי הראש' }, hePhon: 'ko-ev li ha-rosh',
    en: 'I have a headache'
  },
  {
    id: 'p_have_fever', category: 'pharmacy',
    uz: { lat: 'Menda isitma bor', cyr: 'Менда иситма бор' }, uzPhon: 'men-da i-sit-ma bor',
    he: { voweled: 'יֵשׁ לִי חֹם', plain: 'יש לי חום' }, hePhon: 'yesh li chom',
    en: 'I have a fever'
  },
  {
    id: 'p_have_prescription', category: 'pharmacy',
    uz: { lat: 'Menda retsept bor', cyr: 'Менда рецепт бор' }, uzPhon: 'men-da ret-sept bor',
    he: { voweled: 'יֵשׁ לִי מִרְשָׁם', plain: 'יש לי מרשם' }, hePhon: 'yesh li mir-sham',
    en: 'I have a prescription'
  },
  {
    id: 'p_need_medicine', category: 'pharmacy',
    uz: { lat: 'Menga dori kerak', cyr: 'Менга дори керак' }, uzPhon: 'men-ga do-ri ke-rak',
    he: { voweled: 'אֲנִי צָרִיךְ תְּרוּפָה', plain: 'אני צריך תרופה' }, hePhon: 'a-ni tza-rich tru-fa',
    en: 'I need medicine'
  },
  {
    id: 'p_once_a_day', category: 'pharmacy',
    uz: { lat: 'Kuniga bir marta', cyr: 'Кунига бир марта' }, uzPhon: 'ku-ni-ga bir mar-ta',
    he: { voweled: 'פַּעַם בַּיּוֹם', plain: 'פעם ביום' }, hePhon: 'pa-am ba-yom',
    en: 'Once a day'
  },
  {
    id: 'p_after_food', category: 'pharmacy',
    uz: { lat: 'Ovqatdan keyin', cyr: 'Овқатдан кейин' }, uzPhon: 'ov-qat-dan ke-yin',
    he: { voweled: 'אַחֲרֵי הָאֹכֶל', plain: 'אחרי האוכל' }, hePhon: 'a-cha-rei ha-o-chel',
    en: 'After food / After eating'
  },

  // ==================== POST OFFICE (בדואר / POCHTADA) ====================
  {
    id: 'w_post', category: 'post',
    uz: { lat: 'Pochta', cyr: 'Почта' }, uzPhon: 'poch-ta',
    he: { voweled: 'דּוֹאַר', plain: 'דואר' }, hePhon: 'do-ar',
    en: 'Post office / Mail'
  },
  {
    id: 'w_package', category: 'post',
    uz: { lat: 'Joʻnatma', cyr: 'Жўнатма' }, uzPhon: 'joʻ-nat-ma',
    he: { voweled: 'חֲבִילָה', plain: 'חבילה' }, hePhon: 'cha-vi-la',
    en: 'Package / Parcel'
  },
  {
    id: 'w_letter', category: 'post',
    uz: { lat: 'Xat', cyr: 'Хат' }, uzPhon: 'xat',
    he: { voweled: 'מִכְתָּב', plain: 'מכתב' }, hePhon: 'mich-tav',
    en: 'Letter'
  },
  {
    id: 'w_stamp', category: 'post',
    uz: { lat: 'Marka', cyr: 'Марка' }, uzPhon: 'mar-ka',
    he: { voweled: 'בּוּל', plain: 'בול' }, hePhon: 'bul',
    en: 'Stamp'
  },
  {
    id: 'w_address', category: 'post',
    uz: { lat: 'Manzil', cyr: 'Манзил' }, uzPhon: 'man-zil',
    he: { voweled: 'כְּתֹבֶת', plain: 'כתובת' }, hePhon: 'kto-vet',
    en: 'Address'
  },
  {
    id: 'w_passport', category: 'post',
    uz: { lat: 'Pasport', cyr: 'Паспорт' }, uzPhon: 'pas-port',
    he: { voweled: 'דַּרְכּוֹן', plain: 'דרכון' }, hePhon: 'dar-kon',
    en: 'Passport / ID'
  },
  {
    id: 'w_queue', category: 'post',
    uz: { lat: 'Navbat', cyr: 'Навбат' }, uzPhon: 'nav-bat',
    he: { voweled: 'תּוֹר', plain: 'תור' }, hePhon: 'tor',
    en: 'Line / Queue'
  },
  {
    id: 'w_number', category: 'post',
    uz: { lat: 'Raqam', cyr: 'Рақам' }, uzPhon: 'ra-qam',
    he: { voweled: 'מִסְפָּר', plain: 'מספר' }, hePhon: 'mis-par',
    en: 'Number'
  },
  {
    id: 'w_phone', category: 'post', cognate: true,
    uz: { lat: 'Telefon', cyr: 'Телефон' }, uzPhon: 'te-le-fon',
    he: { voweled: 'טֶלֶפוֹן', plain: 'טלפון' }, hePhon: 'te-le-fon',
    en: 'Phone'
  },
  {
    id: 'p_send_package', category: 'post',
    uz: { lat: 'Men joʻnatma yubormoqchiman', cyr: 'Мен жўнатма юбормоқчиман' }, uzPhon: 'men joʻ-nat-ma yu-bor-moq-chi-man',
    he: { voweled: 'אֲנִי רוֹצֶה לִשְׁלֹחַ חֲבִילָה', plain: 'אני רוצה לשלוח חבילה' }, hePhon: 'a-ni ro-tze lish-lo-ach cha-vi-la',
    en: 'I want to send a package'
  },
  {
    id: 'p_pickup_package', category: 'post',
    uz: { lat: 'Menda joʻnatma bor', cyr: 'Менда жўнатма бор' }, uzPhon: 'men-da joʻ-nat-ma bor',
    he: { voweled: 'בָּאתִי לָקַחַת חֲבִילָה', plain: 'באתי לקחת חבילה' }, hePhon: 'ba-ti la-ka-chat cha-vi-la',
    en: 'I came to pick up a package'
  },
  {
    id: 'p_to_uzbekistan', category: 'post',
    uz: { lat: 'Oʻzbekistonga', cyr: 'Ўзбекистонга' }, uzPhon: 'oʻz-be-kis-ton-ga',
    he: { voweled: 'לְאוּזְבֵּקִיסְטָן', plain: 'לאוזבקיסטן' }, hePhon: 'le-uz-be-kis-tan',
    en: 'To Uzbekistan'
  },
  {
    id: 'p_from_israel', category: 'post',
    uz: { lat: 'Isroildan', cyr: 'Исроилдан' }, uzPhon: 'is-ro-il-dan',
    he: { voweled: 'מִיִּשְׂרָאֵל', plain: 'מישראל' }, hePhon: 'mi-yis-ra-el',
    en: 'From Israel'
  },
  {
    id: 'p_which_number', category: 'post',
    uz: { lat: 'Hozir qaysi raqam?', cyr: 'Ҳозир қайси рақам?' }, uzPhon: 'ho-zir qay-si ra-qam',
    he: { voweled: 'אֵיזֶה מִסְפָּר עַכְשָׁו?', plain: 'איזה מספר עכשיו?' }, hePhon: 'ei-ze mis-par ach-shav',
    en: 'Which number is it now?'
  },
  {
    id: 'p_my_turn', category: 'post',
    uz: { lat: 'Bu mening navbatim', cyr: 'Бу менинг навбатим' }, uzPhon: 'bu me-ning nav-ba-tim',
    he: { voweled: 'זֶה הַתּוֹר שֶׁלִּי', plain: 'זה התור שלי' }, hePhon: 'ze ha-tor she-li',
    en: 'This is my turn'
  }
];

export const LEXICON = [...BASE_LEXICON, ...LEXICON_EXTRA];

export const LEXICON_MAP = Object.fromEntries(LEXICON.map((item) => [item.id, item]));

export const COGNATES = LEXICON.filter((item) => item.cognate);
