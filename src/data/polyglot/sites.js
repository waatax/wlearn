// 四個姊妹學習站與各練習的入口。網址都指向該站既有的頁面，站內改版時只需更新這裡。

const BASE = 'https://waatax.github.io';

export const SKILLS = [
    { id: 'start', zh: '從零開始', en: 'Start from zero' },
    { id: 'test', zh: '測程度', en: 'Check your level' },
    { id: 'sound', zh: '發音', en: 'Pronunciation' },
    { id: 'words', zh: '單字', en: 'Vocabulary' },
    { id: 'phrases', zh: '短句', en: 'Phrases' },
    { id: 'listen', zh: '聽力', en: 'Listening' },
    { id: 'speak', zh: '會話與跟讀', en: 'Speaking' },
    { id: 'read', zh: '閱讀', en: 'Reading' },
    { id: 'grammar', zh: '文法', en: 'Grammar' },
    { id: 'game', zh: '闖關', en: 'Game mode' },
    { id: 'exam', zh: '考試與測驗', en: 'Exams and quizzes' },
];

// links：練習項目 → [網址, 中文說明, 英文說明]
export const SITES = [
    {
        lang: 'en', label: { zh: '英語', en: 'English' }, url: `${BASE}/ENG/`, name: { zh: 'English Quest', en: 'English Quest' },
        about: { zh: '八個階段、40 個單元，同一篇材料練聽說讀寫，一路走到近母語。', en: 'Eight stages and 40 units. Each one trains listening, speaking, reading and writing on the same text.' },
        links: {
            start: [`${BASE}/ENG/path/`, '從零到近母語主線', 'Path from zero'],
            test: [`${BASE}/ENG/quest/#placement`, '程度檢測', 'Placement check'],
            sound: [`${BASE}/ENG/#phonics`, '自然拼讀', 'Phonics'],
            words: [`${BASE}/ENG/#words`, '9,500 張字卡', '9,500 word cards'],
            phrases: [`${BASE}/ENG/#flashcards`, '單字片語閃卡', 'Phrase flashcards'],
            listen: [`${BASE}/ENG/#listening`, '通勤會話', 'Commute dialogues'],
            speak: [`${BASE}/ENG/fluency/`, '情境實戰', 'Real-life tasks'],
            read: [`${BASE}/ENG/#jh`, '國中閱讀', 'Junior-high reading'],
            grammar: [`${BASE}/ENG/#grammar`, '圖解文法', 'Illustrated grammar'],
            game: [`${BASE}/ENG/quest/`, '英語闖關', 'English Quest game'],
            exam: [`${BASE}/ENG/path/#exams`, '19 項英美考試', '19 English exams'],
        },
    },
    {
        lang: 'ja', label: { zh: '日語', en: 'Japanese' }, url: `${BASE}/JPN/`, name: { zh: '東京日語散步', en: 'Tokyo Japanese walk' },
        about: { zh: '走進東京的生活情境開口練習，再用八個階段補齊文法、重音與閱讀。', en: 'Speak in everyday Tokyo scenes, then build grammar, pitch and reading over eight stages.' },
        links: {
            start: [`${BASE}/JPN/#path/0`, '第 0 階：聲音與文字', 'Stage 0: sounds and kana'],
            test: [`${BASE}/JPN/#path/test`, '測起點', 'Find your stage'],
            sound: [`${BASE}/JPN/#train/prosody`, '重音與韻律', 'Pitch and rhythm'],
            words: [`${BASE}/JPN/#words`, '日語單字', 'Vocabulary'],
            phrases: [`${BASE}/JPN/#library`, '日語句庫', 'Sentence library'],
            listen: [`${BASE}/JPN/#train/ears`, '聽音辨義', 'Ear training'],
            speak: [`${BASE}/JPN/#story`, '東京情境劇場', 'Tokyo story theatre'],
            read: [`${BASE}/JPN/#train/read`, '28 篇分級讀物', '28 graded readers'],
            grammar: [`${BASE}/JPN/#train/grammar/1`, '70 單元文法', '70 grammar units'],
            exam: [`${BASE}/JPN/#exam`, '日檢 N5 到 N1', 'JLPT N5 to N1'],
        },
    },
    {
        lang: 'vi', label: { zh: '越南語', en: 'Vietnamese' }, url: `${BASE}/Viet/`, name: { zh: '越語學習通', en: 'Vietnamese in everyday scenes' },
        about: { zh: '從咖啡店點單開始說，七個階段、28 個單元，專為台灣華語使用者設計。', en: 'Begin by ordering coffee. Seven stages and 28 units made for Mandarin speakers in Taiwan.' },
        links: {
            start: [`${BASE}/Viet/#/mastery`, '從零到近母語', 'Path from zero'],
            test: [`${BASE}/Viet/#/mastery?view=placement`, '程度檢測', 'Placement check'],
            sound: [`${BASE}/Viet/#/alphabet`, '字母與聲調', 'Letters and tones'],
            words: [`${BASE}/Viet/#/flashcards`, '間隔記憶閃卡', 'Spaced flashcards'],
            phrases: [`${BASE}/Viet/#/sentences`, '300 句短句', '300 phrases'],
            listen: [`${BASE}/Viet/#/listen`, '越語隨身聽', 'Audio lessons'],
            speak: [`${BASE}/Viet/#/session`, '情境練習室', 'Scene practice'],
            grammar: [`${BASE}/Viet/#/grammar`, '語法與拼句', 'Grammar'],
            game: [`${BASE}/Viet/#/quest`, '越語闖關', 'Vietnamese game'],
            exam: [`${BASE}/Viet/#/quiz`, 'iVPT 測驗', 'iVPT quiz'],
        },
    },
    {
        lang: 'id', label: { zh: '印尼語', en: 'Indonesian' }, url: `${BASE}/Indonesia/`, name: { zh: '印尼文學習網', en: 'Indo Learning Hub' },
        about: { zh: '先學 30 個核心句，再擴充到 300 句，搭配十大名城的生活情境。', en: 'Learn 30 core sentences, grow to 300, and practise scenes from ten Indonesian cities.' },
        links: {
            start: [`${BASE}/Indonesia/#sentences-view`, '先學 30 個核心句', 'Sentences first'],
            sound: [`${BASE}/Indonesia/#alphabet-view`, '字母發音', 'Letters and sounds'],
            words: [`${BASE}/Indonesia/#vocab-10k-view`, '萬字核心庫', '10k word bank'],
            phrases: [`${BASE}/Indonesia/#scenarios-view`, '七大情境', 'Seven scenarios'],
            listen: [`${BASE}/Indonesia/#module-view`, '實境會話', 'Dialogues'],
            speak: [`${BASE}/Indonesia/#shadowing-view`, '跟讀評分', 'Shadowing score'],
            read: [`${BASE}/Indonesia/#reading-view`, '平行閱讀室', 'Parallel reading'],
            grammar: [`${BASE}/Indonesia/#grammar-view`, '核心語法', 'Core grammar'],
            game: [`${BASE}/Indonesia/quest/`, 'Indo Quest 闖關', 'Indo Quest game'],
            exam: [`${BASE}/Indonesia/#quiz-view`, '拼圖測驗', 'Puzzle quiz'],
        },
    },
];

export const SITE_MAP = Object.fromEntries(SITES.map(s => [s.lang, s]));
