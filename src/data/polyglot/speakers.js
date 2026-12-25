// 全球使用人口（百萬人）：[母語, 總計]，總計含第二語言使用者。
// 來源：Ethnologue 2026，數字取自 Wikipedia「List of languages by total number of speakers」。
// 阿拉伯語採現代標準阿拉伯語；它透過學校學習，各地方言另計，因此沒有母語人口。
export const SPEAKERS = {
    en: [372, 1493], zh: [988, 1183], hi: [347, 611], es: [487, 561], ar: [0, 335], fr: [75, 334],
    bn: [234, 274], pt: [252, 269], id: [78, 255], ur: [78, 246], ru: [133, 210], de: [76, 133],
    ja: [124, 126], mr: [83, 99], vi: [86, 97], te: [83, 96], sw: [4, 95], tr: [86, 94],
    ko: [82, 82], th: [27, 71], it: [60, 66],
};

// 聯合國估計的 2026 年世界人口（百萬人），用來換算占比
export const WORLD_POPULATION = 8300;

export const TOP_LANGS = Object.keys(SPEAKERS).sort((a, b) => SPEAKERS[b][1] - SPEAKERS[a][1]).slice(0, 12);

export const worldShare = (id) => SPEAKERS[id][1] / WORLD_POPULATION * 100;
