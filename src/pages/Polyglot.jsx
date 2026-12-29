import Practice from '../components/polyglot/Practice';
import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import PageShell from '../components/higherEducation/PageShell';
import WorldMap from '../components/polyglot/WorldMap';
import { SiteBoard, SitePrompt } from '../components/polyglot/Sites';
import { GROUPS, LANGUAGES, LANGUAGE_MAP, fsiWeeks } from '../data/polyglot/languages';
import { SITE_MAP } from '../data/polyglot/sites';
import { SPEAKERS, TOP_LANGS, worldShare } from '../data/polyglot/speakers';
import { WORLD_LANGS, nationCount, percent, rankByNations, speakers, useUsage, useWorld } from '../lib/usePolyglot';
import { useLanguage } from '../context/LanguageContext';
import '../styles/polyglot.css';

const STATUS = {
    1: { zh: '官方', en: 'Official' },
    2: { zh: '地方官方', en: 'Regional' },
    3: { zh: '行政通用', en: 'Administrative' },
};
const CHIP_LIMIT = 12;

const headcount = (n, zh) => {
    if (zh) return n >= 1e8 ? `${(Math.round(n / 1e7) / 10).toFixed(1)} 億` : n >= 1e4 ? `${Math.round(n / 1e4).toLocaleString()} 萬` : '<1 萬';
    return n >= 1e9 ? `${(n / 1e9).toFixed(2)}B` : n >= 1e6 ? `${Math.round(n / 1e6)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : '<1K';
};

function Sort({ value, onChange, label, options }) {
    return (
        <div className="pg-sort" role="group" aria-label={label}>
            {options.map(([id, text]) => <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>{text}</button>)}
        </div>
    );
}

function CountryChips({ title, list, sort, zh, onPick }) {
    const [open, setOpen] = useState(false);
    if (!list.length) return null;
    // usageOf 已依使用人數排好；依比例時主權國家在前，屬地在後
    const sorted = sort === 'share' ? [...list].sort((a, b) => !!a.t.dep - !!b.t.dep || b.pct - a.pct) : list;
    const shown = open ? sorted : sorted.slice(0, CHIP_LIMIT);
    return (
        <>
            <h3>{title}</h3>
            <div className="pg-chips">
                {shown.map(({ id, t, pct }) => (
                    <button key={id} type="button" onClick={() => onPick(id)}>{zh ? t.zh : t.en}<small>{sort === 'share' ? percent(pct) : headcount(t.pop * pct / 100, zh)}</small></button>
                ))}
                {list.length > CHIP_LIMIT && !open && (
                    <button type="button" className="is-more" onClick={() => setOpen(true)}>{zh ? `顯示全部 ${list.length} 個` : `Show all ${list.length}`}</button>
                )}
            </div>
        </>
    );
}

function LanguagePanel({ world, lang, usage, zh, onCountry, onClear }) {
    const l = world.lang[lang];
    const profile = LANGUAGE_MAP[lang];
    const nations = nationCount(usage.official);
    const [sort, setSort] = useState('people');
    return (
        <>
            <button type="button" className="pg-back" onClick={onClear}><ArrowLeft size={15} />{zh ? '所有語言' : 'All languages'}</button>
            <h2>{zh ? l.zh : l.en}</h2>
            <p className="pg-panel__lead">
                {profile && <span lang={lang}>{profile.native}</span>}
                <span>{zh ? `${speakers(l.sp, true)}會說` : `${speakers(l.sp, false)} speakers`}</span>
                <span>{nations ? (zh ? `${nations} 國的官方語言` : `Official in ${nations} ${nations === 1 ? 'country' : 'countries'}`) : (zh ? '不是任何國家的全國官方語言' : 'Not a national official language')}</span>
            </p>
            {profile && <Link to={`/polyglot/${lang}`} className="he-btn">{zh ? `開始認識${l.zh}` : `Explore ${l.en}`}<ArrowRight size={16} /></Link>}
            <SitePrompt lang={lang} />
            <Sort value={sort} onChange={setSort} label={zh ? '國家排序方式' : 'Sort countries by'} options={[['people', zh ? '依使用人數' : 'By speakers'], ['share', zh ? '依人口比例' : 'By share']]} />
            <CountryChips key={`${lang}o`} title={zh ? '列為官方語言' : 'Official in'} list={usage.official} sort={sort} zh={zh} onPick={onCountry} />
            <CountryChips key={`${lang}c`} title={zh ? '通用但非官方' : 'Widely spoken in'} list={usage.common} sort={sort} zh={zh} onPick={onCountry} />
        </>
    );
}

function CountryPanel({ world, country, lang, zh, onLang, onBack }) {
    const t = world.terr[country];
    const learn = t.l.filter(([id, pct, status]) => SITE_MAP[id] && (status === 1 || pct >= 30)).slice(0, 2);
    return (
        <>
            <button type="button" className="pg-back" onClick={onBack}>
                <ArrowLeft size={15} />
                {lang ? (zh ? world.lang[lang].zh : world.lang[lang].en) : (zh ? '所有語言' : 'All languages')}
            </button>
            <h2>{zh ? t.zh : t.en}</h2>
            <p className="pg-panel__lead"><span>{zh ? `人口${speakers(t.pop, true)}` : `Population ${speakers(t.pop, false)}`}</span></p>
            <h3>{zh ? '當地使用的語言' : 'Languages used here'}</h3>
            <ul className="pg-bars">
                {t.l.map(([id, pct, status]) => (
                    <li key={id}>
                        <button type="button" onClick={() => onLang(id)}>
                            <span className="pg-bars__name">{zh ? world.lang[id].zh : world.lang[id].en}{STATUS[status] && <small>{zh ? STATUS[status].zh : STATUS[status].en}</small>}</span>
                            <span className="pg-bars__pct">{percent(pct)}</span>
                            <span className="pg-bars__bar" aria-hidden="true"><i style={{ width: `${Math.min(pct, 100)}%` }} /></span>
                        </button>
                    </li>
                ))}
            </ul>
            <p className="pg-note">{zh ? '百分比是會說的人口比例，一人可會多種語言，所以總和會超過 100%。' : 'Shares count everyone who speaks a language. People can speak several, so totals exceed 100%.'}</p>
            {learn.map(([id]) => <SitePrompt key={id} lang={id} />)}
        </>
    );
}

function OverviewPanel({ world, zh, onLang }) {
    const [sort, setSort] = useState('people');
    const byNations = useMemo(() => rankByNations(world, 12), [world]);
    const people = sort === 'people';
    const rows = people ? TOP_LANGS.map(id => [id, SPEAKERS[id][1]]) : byNations;
    const max = rows[0][1];
    return (
        <>
            <h2>{zh ? '前 12 大語言' : 'Top 12 languages'}</h2>
            <Sort value={sort} onChange={setSort} label={zh ? '語言排序方式' : 'Rank languages by'} options={[['people', zh ? '依使用人口' : 'By speakers'], ['nations', zh ? '依官方國家數' : 'By countries']]} />
            <ol className="pg-rank">
                {rows.map(([id, n], i) => (
                    <li key={id}>
                        <button type="button" onClick={() => onLang(id)}>
                            <span className="pg-rank__no">{i + 1}</span>
                            <span className="pg-rank__name">{zh ? world.lang[id].zh : world.lang[id].en}{WORLD_LANGS.includes(id) && <i className={`is-${id}`} aria-hidden="true" />}</span>
                            <span className="pg-rank__n">{people ? headcount(n * 1e6, zh) : (zh ? `${n} 國` : n)}</span>
                            {people && <strong>{worldShare(id).toFixed(1)}%</strong>}
                            <span className="pg-rank__bar" aria-hidden="true">
                                {people
                                    ? <><i style={{ width: `${SPEAKERS[id][0] / max * 100}%` }} /><i className="is-second" style={{ width: `${(n - SPEAKERS[id][0]) / max * 100}%` }} /></>
                                    : <i style={{ width: `${n / max * 100}%` }} />}
                            </span>
                        </button>
                    </li>
                ))}
            </ol>
            {people && <p className="pg-key pg-rank__key"><span><i className="is-native" />{zh ? '母語' : 'Native'}</span><span><i className="is-second" />{zh ? '第二語言' : 'Second language'}</span></p>}
            <p className="pg-note">
                {people && (zh ? '% 是占世界人口的比例。阿拉伯語指現代標準阿拉伯語，各地方言另計。' : '% is the share of world population. Arabic means Modern Standard Arabic; dialects are counted separately. ')}
                {zh ? '圓點是地圖上的顏色，代表該國的主要語言。' : 'Dots match the map colours, which show each country’s main language.'}
            </p>
        </>
    );
}

function Finder({ world, zh, onLang, onCountry }) {
    const [q, setQ] = useState('');
    const word = q.trim().toLowerCase();
    const hits = useMemo(() => {
        if (!word) return [];
        const has = (x, extra = '') => `${x.zh} ${x.en} ${extra}`.toLowerCase().includes(word);
        const langs = Object.entries(world.lang).filter(([id, l]) => has(l, LANGUAGE_MAP[id]?.native)).sort((a, b) => b[1].sp - a[1].sp).slice(0, 6);
        const terrs = Object.entries(world.terr).filter(([, t]) => has(t)).sort((a, b) => b[1].pop - a[1].pop).slice(0, 6);
        return [...langs.map(([id, x]) => ({ id, x, lang: true })), ...terrs.map(([id, x]) => ({ id, x }))];
    }, [word, world]);
    const pick = (h) => { (h.lang ? onLang : onCountry)(h.id); setQ(''); };
    return (
        <form className="pg-finder" onSubmit={e => { e.preventDefault(); if (hits[0]) pick(hits[0]); }}>
            <div className="he-search">
                <Search size={18} aria-hidden="true" />
                <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={zh ? '搜尋語言或國家，例如：法語、越南' : 'Search a language or country, e.g. French, Vietnam'} aria-label={zh ? '搜尋語言或國家' : 'Search a language or country'} />
                {q && <button type="button" onClick={() => setQ('')} aria-label={zh ? '清除搜尋' : 'Clear search'}><X size={16} /></button>}
            </div>
            {word && (
                <ul className="pg-finder__list">
                    {hits.map(h => (
                        <li key={(h.lang ? 'l' : 'c') + h.id}><button type="button" onClick={() => pick(h)}>{zh ? h.x.zh : h.x.en}<small>{h.lang ? (zh ? '語言' : 'Language') : (zh ? '國家或地區' : 'Place')}</small></button></li>
                    ))}
                    {!hits.length && <li className="he-empty">{zh ? '找不到。試試中文或英文全名。' : 'Nothing found. Try the full name.'}</li>}
                </ul>
            )}
        </form>
    );
}

function CountryTable({ world, zh }) {
    const [open, setOpen] = useState(false);
    const rows = useMemo(() => Object.entries(world.terr).filter(([, t]) => !t.dep).sort((a, b) => (zh ? a[1].zh.localeCompare(b[1].zh, 'zh-Hant') : a[1].en.localeCompare(b[1].en))), [world, zh]);
    const names = (list) => list.map(x => (zh ? world.lang[x[0]].zh : world.lang[x[0]].en)).join(zh ? '、' : ', ') || '–';
    return (
        <details className="he-fold" onToggle={e => setOpen(e.currentTarget.open)}>
            <summary>{zh ? '國家與語言對照表' : 'Table of countries and languages'}<small>{zh ? `${rows.length} 國` : `${rows.length} countries`}</small></summary>
            {open && (
                <div className="pg-scroll">
                    <table className="pg-table">
                        <thead><tr><th>{zh ? '國家' : 'Country'}</th><th>{zh ? '全國官方語言' : 'National official languages'}</th><th>{zh ? '其他常用語言' : 'Other widely used languages'}</th></tr></thead>
                        <tbody>
                            {rows.map(([id, t]) => (
                                <tr key={id}><th scope="row">{zh ? t.zh : t.en}</th><td>{names(t.l.filter(x => x[2] === 1))}</td><td>{names(t.l.filter(x => x[2] !== 1 && x[1] >= 5))}</td></tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </details>
    );
}

export default function Polyglot() {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const { world, status } = useWorld();
    const [params, setParams] = useSearchParams();
    const [focus, setFocus] = useState(null);
    const lang = world?.lang[params.get('lang')] ? params.get('lang') : null;
    const country = world?.terr[params.get('country')] ? params.get('country') : null;
    const usage = useUsage(world, lang);

    const go = (next) => setParams(Object.fromEntries(Object.entries(next).filter(([, v]) => v)), { preventScrollReset: true });
    const pickLang = (id) => { setFocus(null); go({ lang: id }); };
    const pickCountry = (id) => go({ lang, country: id });
    const findCountry = (id) => { setFocus(id); go({ country: id }); };

    return (
        <PageShell title={zh ? 'Polyglot 語言學習' : 'Polyglot'}>
            <header className="he-hero pg-hero">
                <h1>{zh ? '世界上哪裡說什麼語言' : 'Who speaks what, and where'}</h1>
                {world && <Finder world={world} zh={zh} onLang={pickLang} onCountry={findCountry} />}
                <div className="study-tools"><a href="#practice">{zh ? "練習五句日常用語" : "Practise five phrases"} ↓</a><Link to="/polyglot/methods">{zh ? "安排學習計畫" : "Plan your study"} →</Link></div>
            </header>

            {status === 'error' && <p className="he-notice" role="alert">{zh ? '地圖資料載入失敗。請檢查網路後重新整理頁面。' : 'The map did not load. Check your connection and refresh.'}</p>}
            {status === 'loading' && <div className="pg-wait" role="status">{zh ? '地圖載入中' : 'Loading map'}</div>}

            {world && (
                <section className="pg-atlas" aria-label={zh ? '世界語言地圖' : 'World language map'}>
                    <WorldMap key={`${lang}|${focus}`} world={world} lang={lang} usage={usage} country={country} focus={focus} onPick={pickCountry} />
                    <aside className="pg-panel" aria-live="polite">
                        {country
                            ? <CountryPanel world={world} country={country} lang={lang} zh={zh} onLang={pickLang} onBack={() => { setFocus(null); go({ lang }); }} />
                            : lang
                                ? <LanguagePanel world={world} lang={lang} usage={usage} zh={zh} onCountry={pickCountry} onClear={() => go({})} />
                                : <OverviewPanel world={world} zh={zh} onLang={pickLang} />}
                    </aside>
                </section>
            )}
            <div id="practice"><Practice key={lang} initial={LANGUAGE_MAP[lang]?.id} zh={zh} /></div>
            <SiteBoard />

            {world && (
                <section className="he-college">
                    <h2>{zh ? `${LANGUAGES.length} 種語言介紹` : `${LANGUAGES.length} language guides`}</h2>
                    {GROUPS.map(g => (
                        <div key={g.id} className="pg-group">
                            <h3>{zh ? g.zh : g.en}</h3>
                            <div className="pg-langs">
                                {LANGUAGES.filter(l => l.group === g.id).sort((a, b) => world.lang[b.id].sp - world.lang[a.id].sp).map(l => (
                                    <Link key={l.id} to={`/polyglot/${l.id}`}>
                                        <strong>{zh ? world.lang[l.id].zh : world.lang[l.id].en}</strong>
                                        <span lang={l.id} dir={l.rtl ? 'rtl' : undefined}>{l.native}</span>
                                        <small>{[speakers(world.lang[l.id].sp, zh), l.fsi && (zh ? `FSI ${fsiWeeks(l)} 週` : `FSI ${fsiWeeks(l)} weeks`)].filter(Boolean).join('・')}</small>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                    <p className="pg-note">{zh ? 'FSI 週數是美國外交學院訓練英語母語者達到專業工作程度的全日班時間。' : 'FSI weeks are full-time classes for English speakers to reach professional working level.'}</p>
                </section>
            )}

            {world && <CountryTable world={world} zh={zh} />}

            <section className="he-college">
                <h2>{zh ? '學得更有方法' : 'Learn how to learn languages'}</h2>
                <div className="he-depts">
                    <Link to="/polyglot/methods" className="he-dept"><span className="he-dept__name">{zh ? '學習方法' : 'Methods'}</span><span className="he-dept__subjects">{zh ? '時間怎麼分配、要背多少單字，以及八種練習法' : 'How to split your time, how many words you need, and eight ways to practise'}</span></Link>
                    <Link to="/polyglot/knowledge" className="he-dept"><span className="he-dept__name">{zh ? '語言知識' : 'How languages work'}</span><span className="he-dept__subjects">{zh ? '語系、句子結構、文字、聲調與同源詞' : 'Families, structure, scripts, tones and shared words'}</span></Link>
                </div>
            </section>

            <p className="pg-source">
                {zh ? '各語言的全球使用人口：' : 'Speakers worldwide: '}<a href="https://en.wikipedia.org/wiki/List_of_languages_by_total_number_of_speakers" target="_blank" rel="noopener noreferrer">{zh ? 'Ethnologue 2026（經 Wikipedia）' : 'Ethnologue 2026 (via Wikipedia)'}</a>
                {zh ? '，占比以世界人口 83 億計算；台語與菲律賓語等採 CLDR。各國的語言與人口：' : ', shares based on 8.3 billion people; Taiwanese, Filipino and others use CLDR. Languages by country: '}<a href="https://cldr.unicode.org/" target="_blank" rel="noopener noreferrer">Unicode CLDR{world ? ` ${world.cldr}` : ''}</a>
                {zh ? '，為估計值，含第二語言使用者，統計方法不同，各國加總與全球總數不會一致。法語、俄語與阿拉伯語在少數國家的官方地位已依現況修正。國界：' : ', estimates that include second-language speakers. Methods differ, so country figures do not add up to the worldwide totals. The status of French, Russian and Arabic is corrected for a few countries. Borders: '}
                <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth</a>
                {zh ? '，僅供示意。' : ', for illustration only.'}
            </p>
        </PageShell>
    );
}
