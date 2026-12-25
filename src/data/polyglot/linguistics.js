// 語言知識頁的內容：語系、句子結構、文字、聲調與跨語言同源詞

export const FAMILIES = [
    { zh: '印歐語系', en: 'Indo-European', n: 448, m: 3350, ex: ['en', 'es', 'fr', 'de', 'ru', 'hi'], d: { zh: '使用者最多，從印度延伸到歐洲與美洲。', en: 'The most speakers, from India to Europe and the Americas.' } },
    { zh: '漢藏語系', en: 'Sino-Tibetan', n: 458, m: 1450, ex: ['zh', 'nan'], d: { zh: '包含漢語族、藏語與緬甸語。', en: 'Includes the Sinitic languages, Tibetan and Burmese.' } },
    { zh: '尼日－剛果語系', en: 'Niger-Congo', n: 1545, m: 620, ex: ['sw'], d: { zh: '語言數量最多，許多語言有豐富的名詞類別。', en: 'The most languages, many with rich noun classes.' } },
    { zh: '亞非語系', en: 'Afro-Asiatic', n: 377, m: 520, ex: ['ar'], d: { zh: '包含阿拉伯語、希伯來語、豪薩語與阿姆哈拉語。', en: 'Includes Arabic, Hebrew, Hausa and Amharic.' } },
    { zh: '南島語系', en: 'Austronesian', n: 1257, m: 400, ex: ['id', 'ms', 'fil'], d: { zh: '多數學者認為由臺灣擴散，西到馬達加斯加，東到復活節島。', en: 'Most scholars trace it to Taiwan. It reaches Madagascar and Easter Island.' } },
    { zh: '達羅毗荼語系', en: 'Dravidian', n: 85, m: 255, ex: [], d: { zh: '分布在南印度，例如坦米爾語與泰盧固語。', en: 'Southern India, such as Tamil and Telugu.' } },
    { zh: '突厥語系', en: 'Turkic', n: 41, m: 200, ex: ['tr'], d: { zh: '從土耳其到中亞，以後綴和母音和諧著稱。', en: 'From Turkey to Central Asia, known for suffixes and vowel harmony.' } },
    { zh: '日本語系', en: 'Japonic', n: 12, m: 126, ex: ['ja'], d: { zh: '包含日語與琉球諸語。', en: 'Japanese and the Ryukyuan languages.' } },
    { zh: '南亞語系', en: 'Austroasiatic', n: 167, m: 117, ex: ['vi'], d: { zh: '包含越南語與高棉語。', en: 'Includes Vietnamese and Khmer.' } },
    { zh: '壯侗語系', en: 'Kra-Dai', n: 91, m: 93, ex: ['th'], d: { zh: '包含泰語、寮語與壯語。', en: 'Includes Thai, Lao and Zhuang.' } },
    { zh: '韓語系', en: 'Koreanic', n: 2, m: 81, ex: ['ko'], d: { zh: '包含韓語與濟州語。', en: 'Korean and Jeju.' } },
    { zh: '烏拉爾語系', en: 'Uralic', n: 38, m: 25, ex: [], d: { zh: '包含芬蘭語、愛沙尼亞語與匈牙利語。', en: 'Includes Finnish, Estonian and Hungarian.' } },
];

export const STRUCTURES = [
    { zh: '孤立語', en: 'Isolating', langs: ['zh', 'vi', 'th'], d: { zh: '字形幾乎不變，靠語序和虛詞表達時間與關係。', en: 'Words barely change. Order and small particles carry the grammar.' }, s: 'Tôi đã ăn cơm rồi.', g: { zh: '我＋已＋吃＋飯＋了', en: 'I + already + eat + rice + already' }, lang: 'vi' },
    { zh: '黏著語', en: 'Agglutinative', langs: ['ja', 'ko', 'tr'], d: { zh: '在詞根後依序加上詞綴，每個詞綴通常只有一個意思。', en: 'Affixes stack on a stem, each usually with one meaning.' }, s: 'ev-ler-im-de', g: { zh: '房子＋複數＋我的＋在：在我的房子們裡', en: 'house + plural + my + in: in my houses' }, lang: 'tr' },
    { zh: '屈折語', en: 'Fusional', langs: ['es', 'ru', 'de', 'ar'], d: { zh: '一個詞尾同時表示人稱、數量與時態。', en: 'One ending can mark person, number and tense together.' }, s: 'Hablé con ellos ayer.', g: { zh: 'habl- 說；-é 我、單數、過去：我昨天和他們談過', en: 'habl- speak; -é I, singular, past: I spoke with them yesterday' }, lang: 'es' },
];

export const SCRIPTS = [
    { zh: '語素文字', en: 'Logographic', sample: '漢字', unit: { zh: '一個字對應一個音節和意義', en: 'One character for a syllable and a meaning' }, langs: ['zh', 'ja'] },
    { zh: '音節文字', en: 'Syllabary', sample: 'あ ア', unit: { zh: '一個符號對應一個音拍', en: 'One sign per syllable or mora' }, langs: ['ja'] },
    { zh: '輔音文字', en: 'Abjad', sample: 'كتاب', unit: { zh: '主要寫子音，短母音常省略', en: 'Writes consonants and often omits short vowels' }, langs: ['ar'] },
    { zh: '元音附標文字', en: 'Abugida', sample: 'कि กา', unit: { zh: '子音為主，母音以附加符號標示', en: 'Consonants carry vowel marks' }, langs: ['hi', 'th'] },
    { zh: '字母文字', en: 'Alphabet', sample: 'Aa Яя', unit: { zh: '子音和母音各有字母', en: 'Separate letters for consonants and vowels' }, langs: ['en', 'es', 'vi', 'ru'] },
    { zh: '特徵文字', en: 'Featural', sample: '한글', unit: { zh: '字母形狀反映發音部位，再組成方塊音節', en: 'Letter shapes reflect articulation and combine into blocks' }, langs: ['ko'] },
];

// 五度標音：1 最低、5 最高
export const TONES = [
    { id: 'zh', tones: [['mā 媽', '55', [5, 5]], ['má 麻', '35', [3, 5]], ['mǎ 馬', '214', [2, 1, 4]], ['mà 罵', '51', [5, 1]]] },
    { id: 'nan', tones: [['1 衫 sann', '44', [4, 4]], ['2 短 té', '53', [5, 3]], ['3 褲 khòo', '21', [2, 1]], ['4 闊 khuah', '32', [3, 2], 1], ['5 人 lâng', '24', [2, 4]], ['7 鼻 phīnn', '33', [3, 3]], ['8 直 ti̍t', '4', [4, 4], 1]] },
    { id: 'vi', tones: [['ma 鬼', '33', [3, 3]], ['mà 但是', '21', [2, 1]], ['má 臉頰', '35', [3, 5]], ['mả 墳墓', '313', [3, 1, 3]], ['mã 馬', '3ʔ5', [3, 2, 5]], ['mạ 秧苗', '21ʔ', [2, 1], 1]] },
    { id: 'th', tones: [['คา 卡住', '33', [3, 3]], ['ข่า 南薑', '21', [2, 1]], ['ค่า 價值', '51', [5, 1]], ['ค้า 買賣', '45', [4, 5]], ['ขา 腿', '24', [2, 1, 4]]] },
];

export const SINO = [
    ['大學', 'dàxué', 'tāi-ha̍k', 'daai6 hok6', 'đại học', 'daigaku', '대학 daehak'],
    ['獨立', 'dúlì', 'to̍k-li̍p', 'duk6 laap6', 'độc lập', 'dokuritsu', '독립 dongnip'],
    ['世界', 'shìjiè', 'sè-kài', 'sai3 gaai3', 'thế giới', 'sekai', '세계 segye'],
    ['歷史', 'lìshǐ', 'li̍k-sú', 'lik6 si2', 'lịch sử', 'rekishi', '역사 yeoksa'],
    ['音樂', 'yīnyuè', 'im-ga̍k', 'jam1 ngok6', 'âm nhạc', 'ongaku', '음악 eumak'],
    ['電話', 'diànhuà', 'tiān-uē', 'din6 waa2', 'điện thoại', 'denwa', '전화 jeonhwa'],
];

export const AUSTRONESIAN = [
    [{ zh: '眼睛', en: 'eye' }, 'mata', 'maca', 'mata', 'mata', 'maso', 'mata'],
    [{ zh: '五', en: 'five' }, 'lima', 'lima', 'lima', 'lima', 'dimy', 'rima'],
    [{ zh: '二', en: 'two' }, 'tosa', 'dusa', 'dalawa', 'dua', 'roa', 'rua'],
    [{ zh: '月亮', en: 'moon' }, 'folad', 'qiljas', 'buwan', 'bulan', 'volana', 'marama'],
];
