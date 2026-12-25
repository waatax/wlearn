import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/higherEducation/PageShell';
import SpeakButton from '../components/polyglot/SpeakButton';
import { AUSTRONESIAN, FAMILIES, SCRIPTS, SINO, STRUCTURES, TONES } from '../data/polyglot/linguistics';
import { LANGUAGE_MAP } from '../data/polyglot/languages';
import { useWorld } from '../lib/usePolyglot';
import { useLanguage } from '../context/LanguageContext';
import '../styles/polyglot.css';

const MAX = { m: Math.max(...FAMILIES.map(f => f.m)), n: Math.max(...FAMILIES.map(f => f.n)) };

function ToneShape({ points, short }) {
    const w = short ? 30 : 60;
    const xy = points.map((p, i) => `${10 + (w * i) / (points.length - 1)},${58 - p * 10}`).join(' ');
    return (
        <svg viewBox="0 0 80 58" aria-hidden="true">
            {[1, 2, 3, 4, 5].map(p => <line key={p} x1="4" x2="76" y1={58 - p * 10} y2={58 - p * 10} />)}
            <polyline points={xy} />
        </svg>
    );
}

export default function PolyglotKnowledge() {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const t = (x) => (zh ? x.zh : x.en);
    const { world } = useWorld();
    const [by, setBy] = useState('m');
    const [toneLang, setToneLang] = useState('zh');
    const langName = (id) => (world ? t(world.lang[id]) : LANGUAGE_MAP[id].native);
    const links = (ids) => ids.map(id => <Link key={id} to={`/polyglot/${id}`}>{langName(id)}</Link>);
    const families = [...FAMILIES].sort((a, b) => b[by] - a[by]);
    const sinoHead = zh ? ['漢字', '華語', '台語', '粵語', '越南語', '日語', '韓語'] : ['Characters', 'Mandarin', 'Taiwanese', 'Cantonese', 'Vietnamese', 'Japanese', 'Korean'];
    const ausHead = zh ? ['意思', '阿美語', '排灣語', '他加祿語', '印尼語', '馬達加斯加語', '毛利語'] : ['Meaning', 'Amis', 'Paiwan', 'Tagalog', 'Indonesian', 'Malagasy', 'Māori'];

    return (
        <PageShell title={zh ? '語言知識' : 'How languages work'} crumbs={[{ to: '/polyglot', label: 'Polyglot' }]}>
            <header className="he-dept-head"><h1>{zh ? '語言之間的關係與差異' : 'How languages relate and differ'}</h1></header>

            <section className="he-block">
                <div className="he-block__head">
                    <h2>{zh ? '十二個主要語系' : 'Twelve major families'}</h2>
                    <div className="he-filter pg-switch" role="group" aria-label={zh ? '排序方式' : 'Sort by'}>
                        <button type="button" className={by === 'm' ? 'is-active' : ''} aria-pressed={by === 'm'} onClick={() => setBy('m')}>{zh ? '使用人口' : 'Speakers'}</button>
                        <button type="button" className={by === 'n' ? 'is-active' : ''} aria-pressed={by === 'n'} onClick={() => setBy('n')}>{zh ? '語言數量' : 'Languages'}</button>
                    </div>
                </div>
                <ul className="pg-families">
                    {families.map(f => (
                        <li key={f.en}>
                            <strong>{t(f)}</strong>
                            <span className="pg-families__bar" aria-hidden="true"><i style={{ width: `${(f[by] / MAX[by]) * 100}%` }} /></span>
                            <span className="pg-families__n">{by === 'm' ? (zh ? `${(f.m / 100).toFixed(f.m < 1000 ? 2 : 1)} 億人` : `${f.m.toLocaleString()} million`) : (zh ? `${f.n.toLocaleString()} 種` : f.n.toLocaleString())}</span>
                            <p>{t(f.d)} {links(f.ex)}</p>
                        </li>
                    ))}
                </ul>
                <p className="pg-note">{zh ? '約略統計，整理自 Ethnologue 與 Glottolog；分類與數量依來源而異。' : 'Approximate figures compiled from Ethnologue and Glottolog. Counts vary by source.'}</p>
            </section>

            <section className="he-block">
                <h2>{zh ? '三種組成句子的方式' : 'Three ways to build a sentence'}</h2>
                <div className="pg-three">
                    {STRUCTURES.map(s => (
                        <article key={s.en}>
                            <h3>{t(s)}</h3>
                            <p>{t(s.d)}</p>
                            <p className="pg-example"><span lang={s.lang}>{s.s}</span><small>{t(s.g)}</small></p>
                            <p className="pg-links">{links(s.langs)}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="he-block">
                <h2>{zh ? '六種文字系統' : 'Six writing systems'}</h2>
                <div className="pg-three">
                    {SCRIPTS.map(s => (
                        <article key={s.en}>
                            <span className="pg-glyph" aria-hidden="true">{s.sample}</span>
                            <h3>{t(s)}</h3>
                            <p>{t(s.unit)}</p>
                            <p className="pg-links">{links(s.langs)}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="he-block">
                <h2>{zh ? '聲調長什麼樣子' : 'What tones look like'}</h2>
                <div className="he-filter" role="group" aria-label={zh ? '選擇語言' : 'Choose a language'}>
                    {TONES.map(x => <button key={x.id} type="button" className={x.id === toneLang ? 'is-active' : ''} aria-pressed={x.id === toneLang} onClick={() => setToneLang(x.id)}>{langName(x.id)}</button>)}
                </div>
                <ul className="pg-tones">
                    {TONES.find(x => x.id === toneLang).tones.map(([word, value, points, short]) => (
                        <li key={word}>
                            <ToneShape points={points} short={short} />
                            <span>{word}<small>{value}</small></span>
                            <SpeakButton text={word.split(' ')[toneLang === 'zh' ? 1 : 0]} lang={LANGUAGE_MAP[toneLang].tts} label={zh ? `播放 ${word}` : `Play ${word}`} />
                        </li>
                    ))}
                </ul>
                <p className="pg-note">{zh ? '五度標音：1 最低，5 最高。實際音高會因說話者和地區而不同。' : 'Five-level scale, 1 lowest and 5 highest. Real pitch varies by speaker and region.'}</p>
            </section>

            <section className="he-block">
                <h2>{zh ? '漢字詞在東亞各語言的樣子' : 'One Chinese word across East Asia'}</h2>
                <div className="pg-scroll"><table className="pg-table">
                    <thead><tr>{sinoHead.map(h => <th key={h}>{h}</th>)}</tr></thead>
                    <tbody>{SINO.map(([w, ...rest]) => <tr key={w}><th scope="row">{w}</th>{rest.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody>
                </table></div>
                <p className="pg-note">{zh ? '台語、粵語、越南語和韓語保留了 -p、-k 等古漢語字尾，日語則多加一個母音，例如「學」讀 gaku。' : 'Taiwanese, Cantonese, Vietnamese and Korean keep old endings such as -p and -k. Japanese adds a vowel, as in gaku.'}</p>
            </section>

            <section className="he-block">
                <h2>{zh ? '從臺灣到太平洋的南島同源詞' : 'Austronesian words from Taiwan to the Pacific'}</h2>
                <div className="pg-scroll"><table className="pg-table">
                    <thead><tr>{ausHead.map(h => <th key={h}>{h}</th>)}</tr></thead>
                    <tbody>{AUSTRONESIAN.map(([w, ...rest]) => <tr key={w.en}><th scope="row">{t(w)}</th>{rest.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody>
                </table></div>
            </section>
        </PageShell>
    );
}
