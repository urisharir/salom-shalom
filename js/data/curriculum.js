/**
 * Structured two-way curriculum generator:
 * - Course 'uz-from-he' / 'uz-from-en': Learn Uzbek (6 units, 19 lessons)
 * - Course 'he-from-uz': Learn Hebrew (6 units, 19 lessons)
 *
 * Strictly enforces progressive letter unlocking in Unit 1 (Stages 1–4):
 * every early word consists ONLY of letters unlocked up to that stage!
 */
import { UZBEK_ALPHABET } from './alphabetUz.js';
import { HEBREW_ALPHABET } from './alphabetHe.js';
import { LEXICON_MAP } from './lexicon.js';
import { DIALOGUE_MAP } from './dialogues.js';
import { UZBEK_UNITS_EXTRA, HEBREW_UNITS_EXTRA, COURSE_SECTIONS } from './curriculumExtra.js';

export { COURSE_SECTIONS };

export function getCourseUnits(targetLang) {
  return targetLang === 'he'
    ? [...HEBREW_UNITS, ...HEBREW_UNITS_EXTRA]
    : [...UZBEK_UNITS, ...UZBEK_UNITS_EXTRA];
}

// ============================================================================
// LEARN UZBEK PATH (for Hebrew or English speakers)
// ============================================================================
const UZBEK_UNITS = [
  {
    id: 'uz_u1', index: 0, theme: 'teal', icon: 'pen',
    title: { en: 'First Letters & First Words', he: 'אותיות ראשונות ומילים ראשונות', uz: { lat: 'Ilk harflar', cyr: 'Илк ҳарфлар' } },
    desc: { en: 'Unlock the alphabet gradually — read, trace & pronounce real words from day one!', he: 'לומדים אותיות בהדרגה — קוראים, כותבים והוגים מילים אמיתיות כבר מהשיעור הראשון!' },
    grammar: [
      {
        title: { en: 'Latin & Cyrillic Uzbek', he: 'כתב לטיני וקירילי באוזבקית' },
        body: {
          en: 'Modern official Uzbek uses the Latin alphabet (29 letters + ʼ), while many speakers also read Cyrillic Uzbek. Use the Latin/Cyrillic toggle anytime to switch seamlessly!',
          he: 'האוזבקית הרשמית כיום כתובה בלטינית (29 אותיות + ʼ), אך דוברים רבים רגילים גם לקירילית. אפשר לעבור בין שני הכתבים בלחיצה אחת!'
        },
        examples: ['w_salom', 'w_non', 'w_olma']
      },
      {
        title: { en: 'Unique Uzbek Sounds (Huge Hebrew Advantage!)', he: 'היתרון הגדול של דוברי עברית באוזבקית' },
        body: {
          en: 'X = throat "kh" (Hebrew ח/כ), H = soft "h" (Hebrew ה), Gʻ = voiced throat "gh" (Modern Israeli ר!), O = open "aw", Oʻ = rounded "o" (go).',
          he: 'דוברי עברית מרוויחים בגדול: X נשמעת בדיוק כמו ח׳, H כמו ה׳, Gʻ כמעט זהה ל־ר׳ הישראלית שלנו, ו־Sh כמו שׁ׳!'
        },
        examples: ['w_thanks', 'w_goodbye', 'w_pain']
      }
    ],
    lessons: [
      {
        id: 'uz_l1_1', type: 'alphabet', stage: 1,
        title: { en: 'Stage 1: S, A, L, O, M, N, I, T', he: 'שלב 1: S, A, L, O, M, N, I, T' },
        subtitle: { en: 'Trace letters & read salom, non, olma, ona, ota, limon!', he: 'תרגול כתיבה + מילים ראשונות: salom, non, olma, ona!' },
        letters: ['uz_s', 'uz_a', 'uz_l', 'uz_o', 'uz_m', 'uz_n', 'uz_i', 'uz_t'],
        traceLetters: ['uz_s', 'uz_o', 'uz_n', 'uz_l'],
        words: ['w_salom', 'w_non', 'w_olma', 'w_ima', 'w_aba', 'w_name', 'w_limon', 'w_soat']
      },
      {
        id: 'uz_l1_2', type: 'alphabet', stage: 2,
        title: { en: 'Stage 2: E, U, R, B, K, D, Y', he: 'שלב 2: E, U, R, B, K, D, Y' },
        subtitle: { en: 'Read men, sen, sut, dori, kitob, kerak, bir, ikki!', he: 'קוראים: men, sen, sut, dori, kitob, kerak, bir!' },
        letters: ['uz_e', 'uz_u', 'uz_r', 'uz_b', 'uz_k', 'uz_d', 'uz_y'],
        traceLetters: ['uz_u', 'uz_r', 'uz_k', 'uz_d'],
        words: ['w_men', 'w_sen', 'w_milk', 'w_medicine', 'w_book', 'w_needed', 'n_1', 'n_2', 'w_banana']
      },
      {
        id: 'uz_l1_3', type: 'alphabet', stage: 3,
        title: { en: 'Stage 3: Oʻ, Gʻ, Q, X, H, Sh, Ch', he: 'שלב 3: הצלילים המיוחדים (Oʻ, Gʻ, Q, X, H, Sh, Ch)' },
        subtitle: { en: 'Master rahmat, yoʻq, xayr, choy, shakar, yaxshi, qancha!', he: 'שולטים ב־rahmat, yoʻq, xayr, choy, shakar, yaxshi!' },
        letters: ['uz_h', 'uz_x', 'uz_q', 'uz_o_okina', 'uz_g_okina', 'uz_sh', 'uz_ch'],
        traceLetters: ['uz_o_okina', 'uz_g_okina', 'uz_q', 'uz_x', 'uz_sh'],
        words: ['w_thanks', 'w_yes', 'w_no', 'w_goodbye', 'w_tea', 'w_sugar', 'w_good', 'w_how_much', 'w_pain']
      },
      {
        id: 'uz_l1_4', type: 'alphabet', stage: 4,
        title: { en: 'Stage 4: V, Z, P, G, F, J, Ng, ʼ', he: 'שלב 4: V, Z, P, G, F, J, Ng, ʼ' },
        subtitle: { en: 'Complete the alphabet: suv, siz, sovun, pul, pochta, telefon!', he: 'משלימים את האלפבית: suv, siz, sovun, pul, pochta!' },
        letters: ['uz_v', 'uz_z', 'uz_p', 'uz_g', 'uz_f', 'uz_j', 'uz_ng', 'uz_tutuq'],
        traceLetters: ['uz_v', 'uz_z', 'uz_p', 'uz_j'],
        words: ['w_water', 'w_at', 'w_soap', 'w_salt', 'w_money', 'w_post', 'w_phone', 'w_package']
      }
    ]
  },

  {
    id: 'uz_u2', index: 1, theme: 'green', icon: 'chat',
    title: { en: 'Greetings & Politeness', he: 'ברכות, נימוס והיכרות' },
    desc: { en: 'Start friendly conversations with your Uzbek-speaking friend.', he: 'מתחילים שיחה ידידותית ומנומסת באוזבקית.' },
    grammar: [
      {
        title: { en: 'No Grammatical Gender + Polite "Siz"', he: 'אין זכר ונקבה + "Siz" לנימוס' },
        body: {
          en: 'Good news! Unlike Hebrew, Uzbek has ZERO grammatical gender — the same verb works for men and women. Use "Siz" (you) with anyone you want to show respect to!',
          he: 'חדשות מעולות! בניגוד לעברית, באוזבקית אין בכלל זכר ונקבה — אותו משפט מתאים לגבר ולאישה. לנימוס משתמשים תמיד ב־Siz.'
        },
        examples: ['p_how_are_you', 'p_whats_your_name', 'p_im_good']
      }
    ],
    lessons: [
      {
        id: 'uz_l2_1', type: 'scenario',
        title: { en: 'Hello, Thanks & Goodbye', he: 'שלום, תודה ולהתראות' },
        subtitle: { en: 'Salom, Rahmat, Iltimos, Kechirasiz, Xayr', he: 'Salom, Rahmat, Iltimos, Kechirasiz, Xayr' },
        words: ['w_salom', 'w_thanks', 'w_thanks_much', 'w_please', 'w_sorry', 'w_goodbye'],
        sentences: ['p_good_morning', 'p_good_evening']
      },
      {
        id: 'uz_l2_2', type: 'scenario',
        title: { en: 'Meeting & Introductions', he: 'היכרות ושמות' },
        subtitle: { en: 'Ismingiz nima? Mening ismim... Tanishganimdan xursandman', he: 'מה שמך? קוראים לי... נעים מאוד' },
        words: ['w_name', 'w_men', 'w_at', 'p_whats_your_name', 'p_my_name_is', 'p_nice_to_meet'],
        sentences: ['p_whats_your_name', 'p_nice_to_meet']
      },
      {
        id: 'uz_l2_3', type: 'scenario',
        title: { en: 'How Are You? & Conversation Helpers', he: 'מה שלומך? וביטויי עזרה בשיחה' },
        subtitle: { en: 'Qalaysiz? Yaxshiman! Men tushunmadim, sekinroq ayting', he: 'מה שלומך? לא הבנתי, לאט יותר בבקשה' },
        words: ['w_good', 'p_how_are_you', 'p_im_good', 'p_didnt_understand', 'p_speak_slower'],
        sentences: ['p_im_good', 'p_didnt_understand', 'p_speak_slower']
      }
    ]
  },

  {
    id: 'uz_u3', index: 2, theme: 'gold', icon: 'coins',
    title: { en: 'Numbers, Prices & Needs', he: 'מספרים, מחירים ו"אני צריך"' },
    desc: { en: 'Count, ask prices, and say what you want or need.', he: 'סופרים, שואלים כמה זה עולה, ואומרים מה רוצים או צריכים.' },
    grammar: [
      {
        title: { en: 'Verb at the End (SOV) & "Menga ... kerak"', he: 'הפועל בסוף המשפט + "Menga ... kerak"' },
        body: {
          en: 'Uzbek puts the verb at the END: "Men non xohlayman" (literally "I bread want"). To say "I need X", say "Menga X kerak" (literally "To-me X necessary")!',
          he: 'באוזבקית הפועל מגיע בסוף המשפט: "Men non xohlayman" (מילולית: אני לחם רוצה). כדי לומר "אני צריך X", אומרים: "Menga X kerak" (לי X דרוש)!'
        },
        examples: ['p_i_want_bread', 'p_i_need_water', 'p_how_much_cost']
      }
    ],
    lessons: [
      {
        id: 'uz_l3_1', type: 'scenario',
        title: { en: 'Numbers 1–9', he: 'מספרים 1–9' },
        subtitle: { en: 'Bir, Ikki, Uch, Toʻrt, Besh, Olti, Yetti, Sakkiz, Toʻqqiz', he: 'Bir, Ikki, Uch, Toʻrt, Besh, Olti, Yetti, Sakkiz, Toʻqqiz' },
        words: ['n_1', 'n_2', 'n_3', 'n_4', 'n_5', 'n_6', 'n_7', 'n_8', 'n_9'],
        sentences: []
      },
      {
        id: 'uz_l3_2', type: 'scenario',
        title: { en: 'Bigger Numbers & Asking Prices', he: 'מספרים גדולים ומחירים' },
        subtitle: { en: 'Oʻn, Yigirma, Ellik, Yuz · Bu qancha turadi?', he: '10, 20, 50, 100 · כמה זה עולה?' },
        words: ['n_10', 'n_20', 'n_50', 'n_100', 'w_how_much', 'w_money', 'p_how_much_cost'],
        sentences: ['p_how_much_cost']
      },
      {
        id: 'uz_l3_3', type: 'scenario',
        title: { en: 'I Want & I Need', he: 'אני רוצה ואני צריך' },
        subtitle: { en: 'Bor / Yoʻq · Men ... xohlayman · Menga ... kerak', he: 'יש / אין · אני רוצה · אני צריך' },
        words: ['w_this', 'w_there_is', 'w_needed', 'w_want', 'p_i_need_water', 'p_i_want_bread'],
        sentences: ['p_i_need_water', 'p_i_want_bread']
      }
    ]
  },

  {
    id: 'uz_u4', index: 3, theme: 'terracotta', icon: 'cart',
    title: { en: 'At the Supermarket', he: 'בסופרמרקט' },
    desc: { en: 'Groceries, asking where items are, and paying at the checkout.', he: 'קניות יומיומיות, שאלות במעברים ותשלום בקופה.' },
    grammar: [
      {
        title: { en: 'Suffix "-da" = "in / at" & Asking "Where?"', he: 'סיומת "-da" (ב־) ושאלת "איפה?"' },
        body: {
          en: 'Instead of prepositions before nouns, Uzbek attaches suffixes to the END! "-da" means "in/at": supermarketda (at the supermarket), qayerda? (where?).',
          he: 'במקום אותיות יחס לפני המילה (ב־, ל־, מ־), באוזבקית מצמידים סיומות לסוף המילה! "-da" = ב־: supermarketda (בסופרמרקט), qayerda? (איפה?).'
        },
        examples: ['p_where_is_bread', 'p_where_is_milk', 'p_pay_card']
      }
    ],
    lessons: [
      {
        id: 'uz_l4_1', type: 'scenario',
        title: { en: 'Everyday Groceries', he: 'מצרכים בסיסיים' },
        subtitle: { en: 'Non, Sut, Tuxum, Pishloq, Olma, Choy, Shakar, Tuz', he: 'לחם, חלב, ביצים, גבינה, תפוח, תה, סוכר, מלח' },
        words: ['w_non', 'w_milk', 'w_eggs', 'w_cheese', 'w_tea', 'w_sugar', 'w_salt', 'w_soap'],
        sentences: ['p_i_want_bread']
      },
      {
        id: 'uz_l4_2', type: 'scenario',
        title: { en: 'Finding Things in the Store', he: 'למצוא מוצרים בחנות' },
        subtitle: { en: 'Doʻkon, Sabzavot, Meva · Non qayerda? Sut qayerda?', he: 'חנות, ירקות, פירות · איפה הלחם? איפה החלב?' },
        words: ['w_shop', 'w_supermarket', 'w_vegetables', 'w_fruit', 'w_where', 'p_where_is_bread', 'p_where_is_milk'],
        sentences: ['p_where_is_bread', 'p_where_is_milk']
      },
      {
        id: 'uz_l4_3', type: 'scenario',
        title: { en: 'At the Checkout', he: 'בקופה' },
        subtitle: { en: 'Kassa, Paket, Karta, Naqd pul, Chek', he: 'קופה, שקית, כרטיס, מזומן, קבלה' },
        words: ['w_checkout', 'w_bag', 'w_card', 'w_cash', 'w_receipt', 'p_need_bag', 'p_pay_card', 'p_receipt_please'],
        sentences: ['p_need_bag', 'p_pay_card', 'p_receipt_please']
      }
    ]
  },

  {
    id: 'uz_u5', index: 4, theme: 'coral', icon: 'pharmacy',
    title: { en: 'At the Pharmacy', he: 'בבית המרקחת' },
    desc: { en: 'Explain symptoms, prescriptions, and understand dosage instructions.', he: 'להסביר תסמינים, מרשמים והוראות לקיחת תרופות.' },
    grammar: [
      {
        title: { en: 'Saying "I have..." = "Menda ... bor"', he: 'איך אומרים "יש לי..." — "Menda ... bor"' },
        body: {
          en: '"Men" (I) + "-da" (at) = "Menda" (at me) + "bor" (there is)! So "Menda retsept bor" literally means "At-me prescription exists" — just like Hebrew "Yesh li mirsham"!',
          he: 'ממש דומה לעברית! "Menda" (אצלי) + שם עצם + "bor" (יש). למשל: "Menda retsept bor" = יש לי מרשם, "Menda isitma bor" = יש לי חום!'
        },
        examples: ['p_have_prescription', 'p_have_fever', 'p_headache']
      }
    ],
    lessons: [
      {
        id: 'uz_l5_1', type: 'scenario',
        title: { en: 'Symptoms & Aches', he: 'תסמינים וכאבים' },
        subtitle: { en: 'Bosh, Ogʻriq, Isitma, Yoʻtal · Boshim ogʻriyapti', he: 'ראש, כאב, חום, שיעול · כואב לי הראש' },
        words: ['w_head', 'w_pain', 'w_fever', 'w_cough', 'p_headache', 'p_have_fever'],
        sentences: ['p_headache', 'p_have_fever']
      },
      {
        id: 'uz_l5_2', type: 'scenario',
        title: { en: 'Talking to the Pharmacist', he: 'שיחה עם הרוקח' },
        subtitle: { en: 'Dorixona, Dori, Retsept, Allergiya', he: 'בית מרקחת, תרופה, מרשם, אלרגיה' },
        words: ['w_pharmacy', 'w_medicine', 'w_prescription', 'w_allergy', 'p_have_prescription', 'p_need_medicine'],
        sentences: ['p_have_prescription', 'p_need_medicine']
      },
      {
        id: 'uz_l5_3', type: 'scenario',
        title: { en: 'Dosage & Timing', he: 'מינון והוראות שימוש' },
        subtitle: { en: 'Kuniga bir marta · Ovqatdan keyin', he: 'פעם ביום · אחרי האוכל' },
        words: ['w_medicine', 'p_once_a_day', 'p_after_food', 'p_need_medicine'],
        sentences: ['p_once_a_day', 'p_after_food']
      }
    ]
  },

  {
    id: 'uz_u6', index: 5, theme: 'cobalt', icon: 'mail',
    title: { en: 'At the Post Office', he: 'בדואר' },
    desc: { en: 'Send or collect packages, give your address, and navigate the queue.', he: 'לשלוח ולאסוף חבילות, לתת כתובת ולהסתדר בתור בדואר.' },
    grammar: [
      {
        title: { en: 'Direction Suffixes: "-ga" (to) & "-dan" (from)', he: 'סיומות כיוון: "-ga" (ל־) ו־"-dan" (מ־)' },
        body: {
          en: 'Attach "-ga" for "to" (Oʻzbekistonga = to Uzbekistan) and "-dan" for "from" (Isroildan = from Israel). Clean and regular every time!',
          he: 'סיומת "-ga" = ל־/אל (Oʻzbekistonga = לאוזבקיסטן), וסיומת "-dan" = מ־ (Isroildan = מישראל). פשוט ועקבי!'
        },
        examples: ['p_to_uzbekistan', 'p_from_israel', 'p_send_package']
      }
    ],
    lessons: [
      {
        id: 'uz_l6_1', type: 'scenario',
        title: { en: 'Mail, Packages & Addresses', he: 'דואר, חבילות וכתובת' },
        subtitle: { en: 'Pochta, Joʻnatma, Xat, Marka, Manzil', he: 'דואר, חבילה, מכתב, בול, כתובת' },
        words: ['w_post', 'w_package', 'w_letter', 'w_stamp', 'w_address'],
        sentences: ['p_pickup_package']
      },
      {
        id: 'uz_l6_2', type: 'scenario',
        title: { en: 'Sending & Picking Up', he: 'שליחה ואיסוף חבילה' },
        subtitle: { en: 'Pasport · Oʻzbekistonga · Isroildan', he: 'דרכון · לאוזבקיסטן · מישראל' },
        words: ['w_passport', 'w_phone', 'p_to_uzbekistan', 'p_from_israel', 'p_send_package', 'p_pickup_package'],
        sentences: ['p_send_package', 'p_pickup_package']
      },
      {
        id: 'uz_l6_3', type: 'scenario',
        title: { en: 'Waiting in Line', he: 'התור בדואר' },
        subtitle: { en: 'Navbat, Raqam · Hozir qaysi raqam? Bu mening navbatim', he: 'תור, מספר · איזה מספר עכשיו? זה התור שלי' },
        words: ['w_queue', 'w_number', 'p_which_number', 'p_my_turn'],
        sentences: ['p_which_number', 'p_my_turn']
      }
    ]
  }
];

// ============================================================================
// LEARN HEBREW PATH (for Uzbek speakers living in Israel!)
// ============================================================================
const HEBREW_UNITS = [
  {
    id: 'he_u1', index: 0, theme: 'teal', icon: 'pen',
    title: {
      en: 'First Letters & First Words',
      uz: { lat: 'Ilk harflar va ilk soʻzlar', cyr: 'Илк ҳарфлар ва илк сўзлар' }
    },
    desc: {
      en: 'Read right-to-left, trace Hebrew Print & Cursive, and unlock real words step by step!',
      uz: { lat: 'Oʻngdan chapga oʻqing, harflarni chizing va ilk soʻzlarni bosqichma-bosqich oching!', cyr: 'Ўнгдан чапга ўқинг, ҳарфларни чизинг ва илк сўзларни босқичма-босқич очинг!' }
    },
    grammar: [
      {
        title: {
          en: 'Right-to-Left & Vowel Marks (Niqqud)',
          uz: { lat: 'Oʻngdan chapga va unli belgilar (Niqqud)', cyr: 'Ўнгдан чапга ва унли белгилар (Ниққуд)' }
        },
        body: {
          en: 'Hebrew reads from RIGHT to LEFT! Vowel dots (niqqud) are shown in Units 1–3 and gradually fade out in Units 4–6 so you can read real Israeli signs and messages.',
          uz: { lat: 'Ibroniy tili OʻNGDAN CHAPGA oʻqiladi! 1–3 boʻlimlarda unli nuqtalar (niqqud) koʻrsatiladi, 4–6 boʻlimlarda esa Isroildagi haqiqiy yozuvlar kabi asta-sekin yashirinadi (xohlasangiz bosib koʻrishingiz mumkin).', cyr: 'Иброний тили ЎНГДАН ЧАПГА ўқилади! 1–3 бўлимларда унли нуқталар (ниққуд) кўрсатилади, 4–6 бўлимларда эса Исроилдаги ҳақиқий ёзувлар каби аста-секин яширинади.' }
        },
        examples: ['w_salom', 'w_thanks', 'w_water']
      },
      {
        title: {
          en: '5 Final Letters (Sofit)',
          uz: { lat: 'Soʻz oxiridagi 5 ta maxsus harf (Sofit)', cyr: 'Сўз охиридаги 5 та махсус ҳарф (Софит)' }
        },
        body: {
          en: 'Five Hebrew letters change shape at the very end of a word: מ→ם, נ→ן, כ→ך, פ→ף, צ→ץ. For example: שָׁלוֹם ends in square ם!',
          uz: { lat: 'Beshta harf soʻz oxirida boshqa shakl oladi: מ→ם (m), נ→ן (n), כ→ך (x), פ→ף (f), צ→ץ (ts). Masalan: שָׁלוֹם (shalom) kvadrat ם bilan tugaydi!', cyr: 'Бешта ҳарф сўз охирида бошқа шакл олади: מ→ם (м), נ→ן (н), כ→ך (х), פ→ף (ф), צ→ץ (ц). Масалан: שָׁלוֹם (шалом) квадрат ם билан тугайди!' }
        },
        examples: ['w_salom', 'w_limon', 'w_money']
      }
    ],
    lessons: [
      {
        id: 'he_l1_1', type: 'alphabet', stage: 1,
        title: { en: 'Stage 1: א, ב, ל, מ, ם, ש, ו', uz: { lat: '1-bosqich: א, ב, ל, מ, ם, ש, ו', cyr: '1-босқич: א, ב, ל, מ, ם, ש, ו' } },
        subtitle: { en: 'Read & trace שָׁלוֹם, אַבָּא, לֹא, שֵׁם, שֶׁל!', uz: { lat: 'שָׁלוֹם (salom), אַבָּא (ota), לֹא (yoʻq), שֵׁם (ism)!', cyr: 'שָׁלוֹם (салом), אַבָּא (ота), לֹא (йўқ), שֵׁם (исм)!' } },
        letters: ['he_alef', 'he_bet', 'he_lamed', 'he_mem', 'he_mem_sofit', 'he_shin', 'he_vav'],
        traceLetters: ['he_shin', 'he_lamed', 'he_mem_sofit', 'he_alef', 'he_bet'],
        words: ['w_salom', 'w_aba', 'w_no', 'w_name', 'w_there', 'w_of', 'w_come']
      },
      {
        id: 'he_l1_2', type: 'alphabet', stage: 2,
        title: { en: 'Stage 2: ה, י, נ, ן, ת, ד', uz: { lat: '2-bosqich: ה, י, נ, ן, ת, ד', cyr: '2-босқич: ה, י, נ, ן, ת, ד' } },
        subtitle: { en: 'Unlock תּוֹדָה, אִמָּא, מַיִם, אֲנִי, מָה, בַּיִת, לִימוֹן!', uz: { lat: 'תּוֹדָה (rahmat), אִמָּא (ona), מַיִם (suv), אֲנִי (men), לִימוֹן!', cyr: 'תּוֹדָה (раҳмат), אִמָּא (она), מַיִם (сув), אֲנִי (мен), לִימוֹן!' } },
        letters: ['he_he', 'he_yod', 'he_nun', 'he_nun_sofit', 'he_tav', 'he_dalet'],
        traceLetters: ['he_tav', 'he_dalet', 'he_he', 'he_nun_sofit'],
        words: ['w_thanks', 'w_ima', 'w_water', 'w_men', 'w_sen', 'w_what', 'w_today', 'w_house', 'w_limon', 'w_banana']
      },
      {
        id: 'he_l1_3', type: 'alphabet', stage: 3,
        title: { en: 'Stage 3: כ, ך, ח, ר, ק, ע', uz: { lat: '3-bosqich: כ, ך, ח, ר, ק, ע', cyr: '3-босқич: כ, ך, ח, ר, ק, ע' } },
        subtitle: { en: 'Unlock כֵּן, לֶחֶם, חָלָב, בּוֹקֶר, כַּמָּה, דּוֹאַר, חֲבִילָה!', uz: { lat: 'כֵּן (ha), לֶחֶם (non), חָלָב (sut), בּוֹקֶר (tong), דּוֹאַר (pochta)!', cyr: 'כֵּן (ҳа), לֶחֶם (нон), חָלָב (сут), בּוֹקֶר (тонг), דּוֹאַר (почта)!' } },
        letters: ['he_kaf', 'he_kaf_sofit', 'he_chet', 'he_resh', 'he_qof', 'he_ayin'],
        traceLetters: ['he_chet', 'he_resh', 'he_kaf', 'he_qof'],
        words: ['w_yes', 'w_non', 'w_milk', 'w_morning', 'w_evening', 'w_how_much', 'w_post', 'w_head', 'w_package', 'w_letter', 'w_please']
      },
      {
        id: 'he_l1_4', type: 'alphabet', stage: 4,
        title: { en: 'Stage 4: ס, ט, פ, ף, צ, ץ, ג, ז', uz: { lat: '4-bosqich: ס, ט, פ, ף, צ, ץ, ג, ז', cyr: '4-босқич: ס, ט, פ, ף, צ, ץ, ג, ז' } },
        subtitle: { en: 'Complete all 27 letters: טוֹב, סְלִיחָה, סֻכָּר, כֶּסֶף, אֵיפֹה, תְּרוּפָה!', uz: { lat: 'טוֹב (yaxshi), סְלִיחָה (kechirasiz), סֻכָּר (shakar), כֶּסֶף (pul)!', cyr: 'טוֹב (яхши), סְלִיחָה (кечирасиз), סֻכָּר (шакар), כֶּסֶף (пул)!' } },
        letters: ['he_samekh', 'he_tet', 'he_pe', 'he_pe_sofit', 'he_tzadi', 'he_tzadi_sofit', 'he_gimel', 'he_zayin'],
        traceLetters: ['he_samekh', 'he_tet', 'he_pe', 'he_tzadi', 'he_zayin'],
        words: ['w_good', 'w_sorry', 'w_sugar', 'w_soap', 'w_money', 'w_where', 'w_medicine', 'w_cheese', 'w_this', 'w_card']
      }
    ]
  },

  {
    id: 'he_u2', index: 1, theme: 'green', icon: 'chat',
    title: { en: 'Greetings & Daily Chat', uz: { lat: 'Salomlashish va suhbat', cyr: 'Саломлашиш ва суҳбат' } },
    desc: { en: 'Friendly everyday Israeli greetings and helpful phrases.', uz: { lat: 'Isroilda har kuni ishlatiladigan salomlashish va foydali iboralar.', cyr: 'Исроилда ҳар куни ишлатиладиган саломлашиш ва фойдали иборалар.' } },
    grammar: [
      {
        title: { en: 'Masculine & Feminine in Hebrew', uz: { lat: 'Ibroniychada erkak va ayol shakllari', cyr: 'Ибронийчада эркак ва аёл шакллари' } },
        body: {
          en: 'Hebrew verbs and "you" change slightly for men vs women: אַתָּה (ata = you m.), אַתְּ (at = you f.); רוֹצֶה (rotze = want m.), רוֹצָה (rotza = want f.).',
          uz: { lat: 'Oʻzbek tilidan farqli, ibroniychada soʻzlar jinsga qarab biroz oʻzgaradi: אַתָּה (ata — erkak "sen"), אַתְּ (at — ayol "sen"). Ayol shakllari koʻpincha "-a" bilan tugaydi!', cyr: 'Ўзбек тилидан фарқли, ибронийчада сўзлар жинсга қараб бироз ўзгаради: אַתָּה (ата — эркак), אַתְּ (ат — аёл). Аёл шакллари кўпинча "-а" билан тугайди!' }
        },
        examples: ['w_sen', 'w_at', 'p_how_are_you']
      }
    ],
    lessons: [
      {
        id: 'he_l2_1', type: 'scenario',
        title: { en: 'Shalom, Toda & Slicha', uz: { lat: 'Shalom, Toda va Slixa', cyr: 'Шалом, Тода ва Слиха' } },
        subtitle: { en: 'שָׁלוֹם, תּוֹדָה, בְּבַקָּשָׁה, סְלִיחָה, לְהִתְרָאוֹת', uz: { lat: 'Salom, Rahmat, Iltimos, Kechirasiz, Xayr', cyr: 'Салом, Раҳмат, Илтимос, Кечирасиз, Хайр' } },
        words: ['w_salom', 'w_thanks', 'w_thanks_much', 'w_please', 'w_sorry', 'w_goodbye'],
        sentences: ['p_good_morning', 'p_good_evening']
      },
      {
        id: 'he_l2_2', type: 'scenario',
        title: { en: 'Introductions', uz: { lat: 'Tanishish', cyr: 'Танишиш' } },
        subtitle: { en: 'אֵיךְ קוֹרְאִים לְךָ? קוֹרְאִים לִי... נָעִים מְאוֹד', uz: { lat: 'Ismingiz nima? Mening ismim... Tanishganimdan xursandman', cyr: 'Исмингиз нима? Менинг исмим... Танишганимдан хурсандман' } },
        words: ['w_name', 'w_men', 'w_sen', 'p_whats_your_name', 'p_my_name_is', 'p_nice_to_meet'],
        sentences: ['p_whats_your_name', 'p_nice_to_meet']
      },
      {
        id: 'he_l2_3', type: 'scenario',
        title: { en: 'How Are You? & Asking to Slow Down', uz: { lat: 'Ahvol soʻrash va sekinroq soʻrash', cyr: 'Аҳвол сўраш ва секинроқ сўраш' } },
        subtitle: { en: 'מָה שְׁלוֹמְךָ? הַכֹּל טוֹב · לֹא הֵבַנְתִּי · יוֹתֵר לְאַט', uz: { lat: 'Qalaysiz? Tushunmadim · Sekinroq ayting', cyr: 'Қалайсиз? Тушунмадим · Секинроқ айтинг' } },
        words: ['w_good', 'p_how_are_you', 'p_im_good', 'p_didnt_understand', 'p_speak_slower'],
        sentences: ['p_im_good', 'p_didnt_understand', 'p_speak_slower']
      }
    ]
  },

  {
    id: 'he_u3', index: 2, theme: 'gold', icon: 'coins',
    title: { en: 'Numbers, Prices & Needs', uz: { lat: 'Raqamlar, narxlar va ehtiyojlar', cyr: 'Рақамлар, нархлар ва эҳтиёжлар' } },
    desc: { en: 'Count shekels, ask prices, and say "I want / I need".', uz: { lat: 'Shekellarni sanang, narx soʻrang va nima kerakligini ayting.', cyr: 'Шекелларни сананг, нарх сўранг ва нима кераклигини айтинг.' } },
    grammar: [
      {
        title: { en: '"Yesh" (Bor) & "Ein" (Yoʻq) + "Ani rotze / tzarich"', uz: { lat: 'יֵשׁ (Bor) / אֵין (Yoʻq) va "Men xohlayman / kerak"', cyr: 'יֵשׁ (Бор) / אֵין (Йўқ) ва "Мен хоҳлайман / керак"' } },
        body: {
          en: 'In Hebrew, the verb comes in the MIDDLE (Subject → Verb → Object): אֲנִי רוֹצֶה לֶחֶם (I want bread), אֲנִי צָרִיךְ מַיִם (I need water).',
          uz: { lat: 'Ibroniychada feʼl OʻRTADA keladi: אֲנִי (men) + רוֹצֶה (xohlayman) + לֶחֶם (non)! "Bor" = יֵשׁ (yesh), "Yoʻq" = אֵין (ein).', cyr: 'Ибронийчада феъл ЎРТАДА келади: אֲנִי (мен) + רוֹצֶה (хоҳлайман) + לֶחֶם (нон)! "Бор" = יֵשׁ (йеш), "Йўқ" = אֵין (эйн).' }
        },
        examples: ['p_i_want_bread', 'p_i_need_water', 'p_how_much_cost']
      }
    ],
    lessons: [
      {
        id: 'he_l3_1', type: 'scenario',
        title: { en: 'Numbers 1–9', uz: { lat: 'Raqamlar 1–9', cyr: 'Рақамлар 1–9' } },
        subtitle: { en: 'אַחַת, שְׁתַּיִם, שָׁלוֹשׁ, אַרְבַּע, חָמֵשׁ, שֵׁשׁ, שֶׁבַע, שְׁמוֹנֶה, תֵּשַׁע', uz: { lat: 'Bir, Ikki, Uch, Toʻrt, Besh, Olti, Yetti, Sakkiz, Toʻqqiz', cyr: 'Бир, Икки, Уч, Тўрт, Беш, Олти, Етти, Саккиз, Тўққиз' } },
        words: ['n_1', 'n_2', 'n_3', 'n_4', 'n_5', 'n_6', 'n_7', 'n_8', 'n_9'],
        sentences: []
      },
      {
        id: 'he_l3_2', type: 'scenario',
        title: { en: 'Prices & Tens', uz: { lat: 'Oʻnliklar va narx soʻrash', cyr: 'Ўнликлар ва нарх сўраш' } },
        subtitle: { en: 'עֶשֶׂר, עֶשְׂרִים, חֲמִשִּׁים, מֵאָה · כַּמָּה זֶה עוֹלֶה?', uz: { lat: '10, 20, 50, 100 · Bu qancha turadi?', cyr: '10, 20, 50, 100 · Бу қанча туради?' } },
        words: ['n_10', 'n_20', 'n_50', 'n_100', 'w_how_much', 'w_money', 'p_how_much_cost'],
        sentences: ['p_how_much_cost']
      },
      {
        id: 'he_l3_3', type: 'scenario',
        title: { en: 'I Want & I Need', uz: { lat: 'Xohlayman va kerak', cyr: 'Хоҳлайман ва керак' } },
        subtitle: { en: 'יֵשׁ / אֵין · אֲנִי רוֹצֶה · אֲנִי צָרִיךְ', uz: { lat: 'Bor / Yoʻq · Men xohlayman · Menga kerak', cyr: 'Бор / Йўқ · Мен хоҳлайман · Менга керак' } },
        words: ['w_this', 'w_there_is', 'w_there_is_not', 'w_needed', 'w_want', 'p_i_need_water', 'p_i_want_bread'],
        sentences: ['p_i_need_water', 'p_i_want_bread']
      }
    ]
  },

  {
    id: 'he_u4', index: 3, theme: 'terracotta', icon: 'cart',
    title: { en: 'At the Supermarket', uz: { lat: 'Supermarketda', cyr: 'Супермаркетда' } },
    desc: { en: 'Shop confidently in Israel — niqqud starts fading like real store signs!', uz: { lat: 'Isroil doʻkonlarida bemalol xarid qiling — endi haqiqiy yozuvlarni oʻqiysiz!', cyr: 'Исроил дўконларида бемалол харид қилинг — энди ҳақиқий ёзувларни ўқийсиз!' } },
    grammar: [
      {
        title: { en: 'Prefix "ה־" (ha-) = "the" & "בְּ־" (be-) = "in/by"', uz: { lat: '"ה־" (aniq artikl) va "בְּ־" (bilan / -da) old qoʻshimchalari', cyr: '"ה־" (аниқ артикл) ва "בְּ־" (билан / -да) олд қўшимчалари' } },
        body: {
          en: 'Hebrew attaches short letters to the BEGINNING of words! לֶחֶם (bread) → הַלֶּחֶם (the bread). כַּרְטִיס (card) → בְּכַרְטִיס (by card)!',
          uz: { lat: 'Oʻzbek tilida qoʻshimchalar oxiriga qoʻshiladi, ibroniychada esa BOSHIGA! Masalan: לֶחֶם (non) → הַלֶּחֶם (oʻsha non); כַּרְטִיס (karta) → בְּכַרְטִיס (karta bilan)!', cyr: 'Ўзбек тилида қўшимчалар охирига қўшилади, ибронийчада эса БОШИГА! Масалан: לֶחֶם (нон) → הַלֶּחֶם; כַּרְטִיס (карта) → בְּכַרְטִיס (карта билан)!' }
        },
        examples: ['p_where_is_bread', 'p_pay_card', 'p_need_bag']
      }
    ],
    lessons: [
      {
        id: 'he_l4_1', type: 'scenario',
        title: { en: 'Everyday Groceries', uz: { lat: 'Kundalik mahsulotlar', cyr: 'Кундалик маҳсулотлар' } },
        subtitle: { en: 'לחם, חלב, ביצים, גבינה, תה, סוכר, מלח, סבון', uz: { lat: 'Non, sut, tuxum, pishloq, choy, shakar, tuz, sovun', cyr: 'Нон, сут, тухум, пишлоқ, чой, шакар, туз, совун' } },
        words: ['w_non', 'w_milk', 'w_eggs', 'w_cheese', 'w_tea', 'w_sugar', 'w_salt', 'w_soap'],
        sentences: ['p_i_want_bread']
      },
      {
        id: 'he_l4_2', type: 'scenario',
        title: { en: 'Finding Items in the Aisles', uz: { lat: 'Doʻkonda mahsulot topish', cyr: 'Дўконда маҳсулот топиш' } },
        subtitle: { en: 'איפה הלחם? איפה החלב? ירקות, פירות', uz: { lat: 'Non qayerda? Sut qayerda? Sabzavot, meva', cyr: 'Нон қаерда? Сут қаерда? Сабзавот, мева' } },
        words: ['w_shop', 'w_supermarket', 'w_vegetables', 'w_fruit', 'w_where', 'p_where_is_bread', 'p_where_is_milk'],
        sentences: ['p_where_is_bread', 'p_where_is_milk']
      },
      {
        id: 'he_l4_3', type: 'scenario',
        title: { en: 'At the Checkout (Kupa)', uz: { lat: 'Kassada toʻlash', cyr: 'Кассада тўлаш' } },
        subtitle: { en: 'קופה, שקית, כרטיס, מזומן, קבלה', uz: { lat: 'Kassa, paket, karta, naqd pul, chek', cyr: 'Касса, пакет, карта, нақд пул, чек' } },
        words: ['w_checkout', 'w_bag', 'w_card', 'w_cash', 'w_receipt', 'p_need_bag', 'p_pay_card', 'p_receipt_please'],
        sentences: ['p_need_bag', 'p_pay_card', 'p_receipt_please']
      }
    ]
  },

  {
    id: 'he_u5', index: 4, theme: 'coral', icon: 'pharmacy',
    title: { en: 'At the Pharmacy', uz: { lat: 'Dorixonada (Beit Mirkachat)', cyr: 'Дорихонада (Бейт Миркахат)' } },
    desc: { en: 'Describe aches, show a prescription, and understand pharmacist advice.', uz: { lat: 'Ogʻriqlarni tushuntirish, retsept koʻrsatish va dori ichish tartibini tushunish.', cyr: 'Оғриқларни тушунтириш, рецепт кўрсатиш ва дори ичиш тартибини тушуниш.' } },
    grammar: [
      {
        title: { en: '"Yesh li..." (Menda ... bor) & "Koev li..." (Ogʻriyapti)', uz: { lat: '"יֵשׁ לִי" (Menda bor) va "כּוֹאֵב לִי" (Ogʻriyapti)', cyr: '"יֵשׁ לִי" (Менда бор) ва "כּוֹאֵב לִי" (Оғрияпти)' } },
        body: {
          en: 'Just like Uzbek "Menda ... bor", Hebrew has no verb "to have" — it uses יֵשׁ לִי (there-is to-me)! E.g. יֵשׁ לִי מִרְשָׁם (I have a prescription).',
          uz: { lat: 'Xuddi oʻzbekcha "Menda ... bor" kabi! יֵשׁ לִי (yesh li) = menda bor. Masalan: יֵשׁ לִי חֹם (menda isitma bor), כּוֹאֵב לִי הָרֹאשׁ (boshim ogʻriyapti)!', cyr: 'Худди ўзбекча "Менда ... бор" каби! יֵשׁ לִי (йеш ли) = менда бор. Масалан: יֵשׁ לִי חֹם (менда иситма бор), כּוֹאֵב לִי הָרֹאשׁ (бошим оғрияпти)!' }
        },
        examples: ['p_have_prescription', 'p_have_fever', 'p_headache']
      }
    ],
    lessons: [
      {
        id: 'he_l5_1', type: 'scenario',
        title: { en: 'Symptoms & Pain', uz: { lat: 'Alomatlar va ogʻriq', cyr: 'Аломатлар ва оғриқ' } },
        subtitle: { en: 'ראש, כאב, חום, שיעול · כואב לי הראש', uz: { lat: 'Bosh, ogʻriq, isitma, yoʻtal · Boshim ogʻriyapti', cyr: 'Бош, оғриқ, иситма, йўтал · Бошим оғрияпти' } },
        words: ['w_head', 'w_pain', 'w_fever', 'w_cough', 'p_headache', 'p_have_fever'],
        sentences: ['p_headache', 'p_have_fever']
      },
      {
        id: 'he_l5_2', type: 'scenario',
        title: { en: 'Asking the Pharmacist', uz: { lat: 'Dorixonachi bilan suhbat', cyr: 'Дорихоначи билан суҳбат' } },
        subtitle: { en: 'בית מרקחת, תרופה, מרשם, אלרגיה', uz: { lat: 'Dorixona, dori, retsept, allergiya', cyr: 'Дорихона, дори, рецепт, аллергия' } },
        words: ['w_pharmacy', 'w_medicine', 'w_prescription', 'w_allergy', 'p_have_prescription', 'p_need_medicine'],
        sentences: ['p_have_prescription', 'p_need_medicine']
      },
      {
        id: 'he_l5_3', type: 'scenario',
        title: { en: 'Dosage Instructions', uz: { lat: 'Dori ichish tartibi', cyr: 'Дори ичиш тартиби' } },
        subtitle: { en: 'פעם ביום · אחרי האוכל', uz: { lat: 'Kuniga bir marta · Ovqatdan keyin', cyr: 'Кунига бир марта · Овқатдан кейин' } },
        words: ['w_medicine', 'p_once_a_day', 'p_after_food', 'p_need_medicine'],
        sentences: ['p_once_a_day', 'p_after_food']
      }
    ]
  },

  {
    id: 'he_u6', index: 5, theme: 'cobalt', icon: 'mail',
    title: { en: 'At the Post Office (Do\'ar)', uz: { lat: 'Pochtada (Doar)', cyr: 'Почтада (Доар)' } },
    desc: { en: 'Send parcels to Uzbekistan, pick up packages, and check your queue number!', uz: { lat: 'Oʻzbekistonga joʻnatma yuborish, posilka olish va navbat raqamini tushunish!', cyr: 'Ўзбекистонга жўнатма юбориш, посилка олиш ва навбат рақамини тушуниш!' } },
    grammar: [
      {
        title: { en: 'Prefixes "לְ־" (-ga / to) & "מִ־" (-dan / from)', uz: { lat: '"לְ־" (-ga) va "מִ־" (-dan) old qoʻshimchalari', cyr: '"לְ־" (-га) ва "מִ־" (-дан) олд қўшимчалари' } },
        body: {
          en: 'Attach לְ־ at the start for "to" (לְאוּזְבֵּקִיסְטָן = to Uzbekistan) and מִ־ for "from" (מִיִּשְׂרָאֵל = from Israel)!',
          uz: { lat: 'Oʻzbekcha "-ga" oʻrniga soʻz BOSHIGA לְ־ qoʻshiladi: לְאוּזְבֵּקִיסְטָן (Oʻzbekistonga)! "-dan" oʻrniga מִ־: מִיִּשְׂרָאֵל (Isroildan)!', cyr: 'Ўзбекча "-га" ўрнига сўз БОШИГА לְ־ қўшилади: לְאוּזְבֵּקִיסְטָן (Ўзбекистонга)! "-дан" ўрнига מִ־: מִיִּשְׂרָאֵל (Исроилдан)!' }
        },
        examples: ['p_to_uzbekistan', 'p_from_israel', 'p_send_package']
      }
    ],
    lessons: [
      {
        id: 'he_l6_1', type: 'scenario',
        title: { en: 'Mail, Packages & Addresses', uz: { lat: 'Pochta, joʻnatma va manzil', cyr: 'Почта, жўнатма ва манзил' } },
        subtitle: { en: 'דואר, חבילה, מכתב, בול, כתובת', uz: { lat: 'Pochta, joʻnatma, xat, marka, manzil', cyr: 'Почта, жўнатма, хат, марка, манзил' } },
        words: ['w_post', 'w_package', 'w_letter', 'w_stamp', 'w_address'],
        sentences: ['p_pickup_package']
      },
      {
        id: 'he_l6_2', type: 'scenario',
        title: { en: 'Sending & Collecting', uz: { lat: 'Yuborish va olish', cyr: 'Юбориш ва олиш' } },
        subtitle: { en: 'דרכון · לאוזבקיסטן · מישראל · לשלוח חבילה', uz: { lat: 'Pasport · Oʻzbekistonga · Isroildan', cyr: 'Паспорт · Ўзбекистонга · Исроилдан' } },
        words: ['w_passport', 'w_phone', 'p_to_uzbekistan', 'p_from_israel', 'p_send_package', 'p_pickup_package'],
        sentences: ['p_send_package', 'p_pickup_package']
      },
      {
        id: 'he_l6_3', type: 'scenario',
        title: { en: 'Waiting in Line (Tor)', uz: { lat: 'Navbatda turish (Tor)', cyr: 'Навбатда туриш (Тор)' } },
        subtitle: { en: 'תור, מספר · איזה מספר עכשיו? זה התור שלי', uz: { lat: 'Navbat, raqam · Hozir qaysi raqam? Bu mening navbatim', cyr: 'Навбат, рақам · Ҳозир қайси рақам? Бу менинг навбатим' } },
        words: ['w_queue', 'w_number', 'p_which_number', 'p_my_turn'],
        sentences: ['p_which_number', 'p_my_turn']
      }
    ]
  }
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Generates an engaging, well-paced sequence of Duolingo-style exercises for any lesson!
 */
export function buildLessonExercises(lesson, unitIndex, courseMeta) {
  const { targetLang } = courseMeta;
  const exercises = [];

  if (lesson.type === 'alphabet') {
    const alphabet = targetLang === 'he' ? HEBREW_ALPHABET : UZBEK_ALPHABET;
    const lessonLetters = (lesson.letters || [])
      .map((id) => alphabet.find((l) => l.id === id))
      .filter(Boolean);
    const traceSet = new Set(lesson.traceLetters || []);

    // 1. Introduce & trace key new letters (paced cleanly: intro -> trace for selected letters)
    const featuredLetters = lessonLetters.slice(0, 5);
    for (const letter of featuredLetters) {
      exercises.push({ type: 'intro_letter', letter, unitIndex });
      if (traceSet.has(letter.id)) {
        exercises.push({ type: 'trace', letter, unitIndex });
      }
    }

    // 2. Listen & Pick the right letter (sound recognition!)
    const listenLetters = shuffle(lessonLetters).slice(0, 3);
    for (const letter of listenLetters) {
      const distractors = shuffle(lessonLetters.filter((x) => x.id !== letter.id)).slice(0, 3);
      exercises.push({
        type: 'listen_letter',
        letter,
        options: shuffle([letter, ...distractors]),
        unitIndex
      });
    }

    // 3. Match Pairs: Letters <-> Sounds
    if (lessonLetters.length >= 4) {
      exercises.push({
        type: 'match_letters',
        letters: shuffle(lessonLetters).slice(0, 4),
        unitIndex
      });
    }

    // 4. Immediately read, listen & speak REAL words made strictly from unlocked letters!
    const words = (lesson.words || []).map((id) => LEXICON_MAP[id]).filter(Boolean);
    const sampleWords = words.slice(0, 4);
    if (sampleWords.length > 0) {
      exercises.push({ type: 'intro_word', item: sampleWords[0], unitIndex });
      sampleWords.slice(0, 4).forEach((item, idx) => {
        const distractorPool = words.filter((w) => w.id !== item.id);
        const distractors = shuffle(distractorPool).slice(0, 3);
        exercises.push({
          type: idx % 2 === 0 ? 'read_choice' : 'listen_word_choice',
          item,
          options: shuffle([item, ...distractors]),
          unitIndex
        });
      });
      // Speaking exercise with a real unlocked word!
      exercises.push({ type: 'speak', item: sampleWords[0], unitIndex });
    }
    return exercises;
  }

  if (lesson.type === 'dialogue') {
    const dialogue = DIALOGUE_MAP[lesson.dialogueId];
    if (!dialogue) return exercises;
    exercises.push({ type: 'dialogue', dialogue, unitIndex });
    (dialogue.questions || []).forEach((q, qIndex) => {
      exercises.push({ type: 'dialogue_q', dialogue, question: q, qIndex, unitIndex });
    });
    return exercises;
  }

  // ==================== SCENARIO / VOCABULARY / GRAMMAR LESSON ====================
  const words = (lesson.words || []).map((id) => LEXICON_MAP[id]).filter(Boolean);
  const sentences = (lesson.sentences || []).map((id) => LEXICON_MAP[id]).filter(Boolean);
  const allPool = Array.from(new Set([...words, ...sentences]));

  // 1. Introduce up to 3 key new words/phrases with audio + cultural/grammar notes
  for (const item of words.slice(0, Math.min(3, words.length))) {
    exercises.push({ type: 'intro_word', item, unitIndex });
  }

  // 2. Listen & choose meaning (comprehension)
  for (const item of words.slice(0, 2)) {
    const distractors = pickDistractors(item, allPool, 3);
    exercises.push({
      type: 'listen_word_choice',
      item,
      options: shuffle([item, ...distractors]),
      unitIndex
    });
  }

  // 3. Target-script -> Native meaning (reading!)
  if (words.length >= 3) {
    const item = words[2];
    const distractors = pickDistractors(item, allPool, 3);
    exercises.push({
      type: 'read_choice',
      item,
      options: shuffle([item, ...distractors]),
      unitIndex
    });
  }

  // 4. Match Pairs (4–5 words)
  if (words.length >= 4) {
    exercises.push({
      type: 'match_words',
      items: shuffle(words).slice(0, Math.min(5, words.length)),
      unitIndex
    });
  }

  // 5. Fill-in-the-Blank Grammar Drill (cloze!) for multi-word sentences
  const multiWordItems = sentences.length > 0 ? sentences : words.filter((w) => countWords(w, targetLang) >= 2);
  if (multiWordItems.length > 0) {
    const clozeItem = multiWordItems[0];
    exercises.push({
      type: 'cloze',
      item: clozeItem,
      distractorPool: allPool.filter((w) => w.id !== clozeItem.id),
      unitIndex
    });
  }

  // 6. Duolingo Word-Bank Sentence Builder (for multi-word phrases!)
  const bankCandidates = multiWordItems.length > 1 ? multiWordItems.slice(1, 3) : multiWordItems.slice(0, 1);
  for (const item of bankCandidates) {
    exercises.push({
      type: 'word_bank',
      item,
      distractorPool: allPool.filter((w) => w.id !== item.id),
      unitIndex
    });
  }

  // 7. Native -> Target script choice
  if (words.length >= 4) {
    const item = words[Math.min(3, words.length - 1)];
    const distractors = pickDistractors(item, allPool, 3);
    exercises.push({
      type: 'reverse_choice',
      item,
      options: shuffle([item, ...distractors]),
      unitIndex
    });
  }

  // 8. Automatic Spaced Spiral Review: reinforce 1 earlier-unit word from Unit 3+
  if (unitIndex >= 2) {
    const earlierPool = collectEarlierUnitWords(targetLang, unitIndex, allPool);
    if (earlierPool.length > 0) {
      const reviewItem = shuffle(earlierPool)[0];
      const distractors = pickDistractors(reviewItem, [...earlierPool, ...allPool], 3);
      exercises.push({
        type: 'listen_word_choice',
        item: reviewItem,
        options: shuffle([reviewItem, ...distractors]),
        isSpacedReview: true,
        unitIndex
      });
    }
  }

  // 9. Speaking Practice (key phrase or word!)
  const speakItem = sentences[0] || words[0];
  if (speakItem) {
    exercises.push({ type: 'speak', item: speakItem, unitIndex });
  }

  return exercises;
}

function collectEarlierUnitWords(targetLang, currentUnitIndex, excludeItems) {
  const excludeIds = new Set(excludeItems.map((x) => x.id));
  const units = getCourseUnits(targetLang);
  const found = [];
  const seen = new Set();
  for (const u of units) {
    if (u.index >= currentUnitIndex) break;
    for (const l of u.lessons) {
      for (const wid of (l.words || [])) {
        if (!excludeIds.has(wid) && !seen.has(wid) && LEXICON_MAP[wid]) {
          seen.add(wid);
          found.push(LEXICON_MAP[wid]);
        }
      }
    }
  }
  return found;
}

/**
 * Builds a personalized review lesson from the user's missed/weak words!
 */
export function buildWeakReviewExercises(weakWordIds, courseMeta) {
  const items = weakWordIds.map((id) => LEXICON_MAP[id]).filter(Boolean).slice(0, 6);
  const fallbackPool = Object.values(LEXICON_MAP);
  const exercises = [];

  for (const item of items) {
    const distractors = pickDistractors(item, fallbackPool, 3);
    exercises.push({
      type: 'listen_word_choice',
      item,
      options: shuffle([item, ...distractors]),
      unitIndex: 3
    });
  }
  if (items.length >= 4) {
    exercises.push({ type: 'match_words', items: items.slice(0, 4), unitIndex: 3 });
  }
  if (items[0]) {
    exercises.push({ type: 'speak', item: items[0], unitIndex: 3 });
  }
  return exercises;
}

function pickDistractors(target, pool, count) {
  const primary = shuffle(pool.filter((x) => x.id !== target.id));
  if (primary.length >= count) return primary.slice(0, count);
  const extra = shuffle(
    Object.values(LEXICON_MAP).filter((x) => x.id !== target.id && !primary.some((p) => p.id === x.id))
  );
  return [...primary, ...extra].slice(0, count);
}

function countWords(item, lang) {
  const text = lang === 'he' ? item.he.plain : item.uz.lat;
  return text.trim().split(/\s+/).length;
}
