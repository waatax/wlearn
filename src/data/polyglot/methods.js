// 學習方法頁的內容，整理自第二語言習得研究與多語學習者的常用做法。

export const PLAN = [
    { zh: '理解輸入', en: 'Meaningful input', d: { zh: '聽和讀大致看得懂、又有興趣的內容', en: 'Listen to and read things you mostly understand and enjoy' } },
    { zh: '開口與寫作', en: 'Meaningful output', d: { zh: '對話、錄音、寫短日記，把學到的用出來', en: 'Talk, record yourself or write short notes to use what you know' } },
    { zh: '刻意學語言', en: 'Deliberate study', d: { zh: '發音、單字卡、文法與糾錯', en: 'Pronunciation, word cards, grammar and correction' } },
    { zh: '練流暢度', en: 'Fluency practice', d: { zh: '只用已經會的字，練到更快、更順', en: 'Use only words you know and get faster with them' } },
];

export const COVERAGE = [
    { n: 1000, w: 78, s: 84 }, { n: 2000, w: 86, s: 90 }, { n: 3000, w: 92, s: 95 }, { n: 4000, w: 95, s: 96 },
    { n: 6000, w: 97, s: 98 }, { n: 9000, w: 98, s: 99 },
];

export const CEFR = [
    { l: 'A1', h: '約 100', zh: '自我介紹，回答簡單的生活問題', en: 'Introduce yourself and answer simple questions' },
    { l: 'A2', h: '180–200', zh: '購物、問路，描述日常與過去的事', en: 'Shop, ask the way, describe routines and past events' },
    { l: 'B1', h: '350–400', zh: '獨立旅行，說明意見和理由', en: 'Travel on your own and explain opinions' },
    { l: 'B2', h: '500–600', zh: '和母語者自然交談，參與工作討論', en: 'Talk naturally with native speakers and discuss work' },
    { l: 'C1', h: '700–800', zh: '理解長篇文章與言外之意', en: 'Follow long texts and implied meaning' },
    { l: 'C2', h: '1,000–1,200', zh: '精準表達細微差異', en: 'Express fine shades of meaning precisely' },
];

export const METHODS = [
    {
        id: 'input', zh: '分級沉浸', en: 'Graded immersion', use: { zh: '建立語感與聽讀能力', en: 'Builds intuition, listening and reading' },
        d: { zh: '選擇大約 95% 以上看得懂的材料，大量聽和讀。聽不懂的內容只當背景播放，幫助很有限。', en: 'Listen to and read a lot of material you understand at about 95% or more. Playing speech you cannot follow in the background helps very little.' },
        s: { zh: ['初級用圖像清楚的影片和分級讀物', '中級改用目標語字幕，關掉中文字幕', '一頁要查五次以上，就換簡單一點的'], en: ['Beginners: videos with clear visuals and graded readers', 'Intermediate: subtitles in the target language only', 'More than five lookups on a page means drop a level'] },
    },
    {
        id: 'srs', zh: '例句間隔複習', en: 'Spaced sentence review', use: { zh: '記住高頻字與搭配', en: 'Keeps common words and collocations' },
        d: { zh: '從真實內容挑出只有一個生字的句子做成卡片，讓軟體安排複習時間。單字留在句子裡，比較容易想起用法。', en: 'Turn sentences with exactly one unknown word into cards and let software schedule reviews. Words stay attached to their use.' },
        s: { zh: ['先學最常用的一千個字', '每天新增 10 到 15 張，複習控制在 20 分鐘內', '每張卡都附上聲音'], en: ['Start with the 1,000 most common words', 'Add 10 to 15 cards a day and cap review at 20 minutes', 'Put audio on every card'] },
    },
    {
        id: 'shadow', zh: '影子跟讀', en: 'Shadowing', use: { zh: '改善節奏、連音與語調', en: 'Improves rhythm, linking and intonation' },
        d: { zh: '跟著錄音幾乎同步開口，而不是等整句播完才重複。', en: 'Speak almost at the same time as the recording instead of waiting for the sentence to end.' },
        s: { zh: ['先聽一分鐘片段，標出停頓和重音', '看稿同步唸五遍', '不看稿跟讀並錄音，再和原音比較'], en: ['Hear a one-minute clip and mark pauses and stress', 'Read along with it five times', 'Shadow without text, record, and compare'] },
    },
    {
        id: 'pairs', zh: '最小對比聽辨', en: 'Minimal pair training', use: { zh: '聽出母語裡沒有的音', en: 'Teaches sounds your first language lacks' },
        d: { zh: '反覆聽只差一個音的字並立即對答案，材料最好來自多位說話者。越早做，之後記單字越省力。', en: 'Listen to words that differ by one sound and check at once, ideally with several speakers. Doing this early makes vocabulary easier.' },
        s: { zh: ['列出目標語中華語沒有的音', '用成對錄音測驗，例如 ship 與 sheep、ma 與 mã', '看著鏡子確認唇形，並學會基本國際音標'], en: ['List sounds that Mandarin lacks', 'Quiz yourself with pairs such as ship and sheep, or ma and mã', 'Check lip shape in a mirror and learn basic IPA'] },
    },
    {
        id: 'translate', zh: '雙向回譯', en: 'Two-way translation', use: { zh: '從看得懂進步到寫得準', en: 'Moves you from understanding to accuracy' },
        d: { zh: '把一段短文譯成中文，隔天只看中文譯回原文，再逐句比較差異。', en: 'Translate a short text into your language, translate it back the next day, then compare line by line.' },
        s: { zh: ['選 100 到 200 字的對話', '隔天回譯，不看原文', '把差異做成複習卡'], en: ['Pick a dialogue of 100 to 200 words', 'Translate back the next day without looking', 'Turn the differences into cards'] },
    },
    {
        id: '432', zh: '4-3-2 口說', en: '4-3-2 speaking', use: { zh: '減少停頓，加快反應', en: 'Reduces pauses and speeds recall' },
        d: { zh: '同一個主題連講三次，分別用四、三、兩分鐘。內容不變，只練提取速度。', en: 'Tell the same story three times in four, three and two minutes. The content stays the same while speed grows.' },
        s: { zh: ['選一個不需要查字典的題目', '三輪之間各休息一分鐘', '錄音後數停頓次數'], en: ['Choose a topic you can cover without a dictionary', 'Rest one minute between rounds', 'Record and count your pauses'] },
    },
    {
        id: 'ladder', zh: '用外語學外語', en: 'Laddering', use: { zh: '學第三種以上語言', en: 'For a third language and beyond' },
        d: { zh: '用已經穩定的外語當教材語言，例如用英語學西班牙語，或用日語學韓語，同時維持原本的外語。', en: 'Use a solid foreign language to study the next, such as English for Spanish or Japanese for Korean, and keep both active.' },
        s: { zh: ['第一外語先到 B2 左右', '選結構相近的下一個語言', '兩種近親語言不要同時從零開始'], en: ['Reach about B2 in the first foreign language', 'Pick a next language with similar structure', 'Do not start two close relatives together'] },
    },
    {
        id: 'maintain', zh: '分場景維持多語', en: 'One language per setting', use: { zh: '避免混淆與遺忘', en: 'Prevents mixing and forgetting' },
        d: { zh: '讓每種語言固定對應生活中的場景，例如技術文件讀英語、美食影片看日語。', en: 'Tie each language to a part of life, such as technical reading in English and cooking videos in Japanese.' },
        s: { zh: ['一次只主攻一種語言', '其他語言以娛樂聽讀維持', '每週各留一次開口機會'], en: ['Focus on one language at a time', 'Maintain others through fun listening and reading', 'Speak each one at least once a week'] },
    },
];

export const THEORIES = [
    { zh: '可理解輸入', en: 'Comprehensible input', by: 'Stephen Krashen', d: { zh: '人在理解訊息時習得語言，材料應略高於目前程度，焦慮則會妨礙吸收。後續研究大多認同輸入必要，但不認為只靠輸入就足夠。', en: 'We acquire language by understanding messages slightly above our level, and anxiety gets in the way. Later research mostly agrees input is necessary but not sufficient.' } },
    { zh: '輸出假說', en: 'Output hypothesis', by: 'Merrill Swain', d: { zh: '開口和寫作會讓人發現自己說不出來的地方，並迫使大腦處理文法。', en: 'Speaking and writing show you what you cannot yet say and force you to process grammar.' } },
    { zh: '互動假說', en: 'Interaction hypothesis', by: 'Michael Long', d: { zh: '對話中的澄清、重述與確認，會把語言調整到剛好學得到的程度。', en: 'Clarifying, rephrasing and checking in conversation tune language to a level you can learn from.' } },
    { zh: '四股均衡', en: 'Four strands', by: 'Paul Nation', d: { zh: '課程時間平均分給輸入、輸出、語言學習與流暢度練習。', en: 'Divide study time evenly between input, output, deliberate study and fluency.' } },
    { zh: '年齡與學習力', en: 'Age and learning', by: 'Hartshorne, Tenenbaum & Pinker (2018)', d: { zh: '約六十七萬人的網路測驗推估，文法學習力在 17 歲左右之前都維持高檔，之後下降。成人仍能學好外語，只是需要更多時間與方法。', en: 'An online test of about 670,000 people estimated that grammar-learning ability stays high until around 17 and then falls. Adults still learn well, with more time and method.' } },
];

export const BOOKS = [
    { id: 'book_60', zh: '學習如何學習', en: 'Learning How to Learn', d: { zh: '專注與發散思考，以及把知識組成區塊', en: 'Focused and diffuse thinking, and chunking' } },
    { id: 'book_306', zh: '超牢記憶法', en: 'Make It Stick', d: { zh: '主動回想、間隔與交錯練習', en: 'Active recall, spacing and interleaving' } },
    { id: 'book_93', zh: '刻意練習', en: 'Peak', d: { zh: '拆解弱點並取得即時回饋', en: 'Isolate weak points and get quick feedback' } },
    { id: 'book_192', zh: '原子習慣', en: 'Atomic Habits', d: { zh: '把每天接觸外語變成習慣', en: 'Make daily contact with a language a habit' } },
    { id: 'book_601', zh: '思考的物質', en: 'The Stuff of Thought', d: { zh: '從語言看人如何思考', en: 'Language as a window into how we think' } },
];
