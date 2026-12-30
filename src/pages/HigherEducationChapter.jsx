import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react';
import PageShell from '../components/higherEducation/PageShell';
import Book from '../components/higherEducation/Book';
import Rich from '../components/higherEducation/Rich';
import { Handouts, LectureLink, SectionSources, VideoPlayer, WebSources } from '../components/higherEducation/Lectures';
import NotFound from './NotFound';
import { SUBJECT_MAP } from '../data/higherEducation/taxonomy';
import { SCHOOL_MAP } from '../data/higherEducation/schools';
import { useOcwData } from '../lib/useOcwData';
import { useUnitProgress } from '../lib/useUnitProgress';
import { useLanguage } from '../context/LanguageContext';
import { useGamification } from '../context/GamificationContext';

const PRACTICE = [['p', '作業與專題', 'Assignments'], ['e', '考試題', 'Exams']];

// 一章的完整內容：概念、小節、公式、例題、常見誤解與各校影片講義
// 小節詳解：「= 」開頭為獨立公式，「- 」開頭為條列，「> 」開頭為程式碼，「~ 」開頭為執行結果，其餘為段落
const Passage = ({ lines, zh }) => {
    const blocks = [];
    lines.forEach(line => {
        const kind = line.startsWith('= ') ? 'eq' : line.startsWith('- ') ? 'li' : line.startsWith('> ') || line === '>' ? 'code' : line.startsWith('~ ') ? 'out' : 'p';
        const text = kind === 'p' ? line : line.slice(2);
        if (['li', 'code', 'out'].includes(kind) && blocks.at(-1)?.kind === kind) blocks.at(-1).items.push(text);
        else blocks.push({ kind, items: [text] });
    });
    return blocks.map(({ kind, items }) => {
        if (kind === 'li') return <ul key={items[0]}>{items.map(t => <li key={t}><Rich>{t}</Rich></li>)}</ul>;
        if (kind === 'code') return <pre key={items[0]} className="he-sections__code"><code>{items.join('\n')}</code></pre>;
        if (kind === 'out') return <pre key={`out-${items[0]}`} className="he-sections__out"><b>{zh ? '執行結果' : 'Output'}</b><code>{items.join('\n')}</code></pre>;
        return kind === 'eq'
            ? <p key={items[0]} className="he-sections__eq"><Rich>{items[0]}</Rich></p>
            : <p key={items[0]}><Rich>{items[0]}</Rich></p>;
    });
};

// 題目列表：先看題目，點開才顯示解答；解答以 // 分步；可選擇啟用主動提取自評紀錄
function Questions({ items, zh, trackKey }) {
    const [marks, setMarks] = useState(() => {
        if (!trackKey) return {};
        try { return JSON.parse(localStorage.getItem(trackKey)) || {}; } catch { return {}; }
    });
    const setMark = (idx, status) => {
        if (!trackKey) return;
        setMarks(prev => {
            const next = { ...prev, [idx]: prev[idx] === status ? undefined : status };
            try { localStorage.setItem(trackKey, JSON.stringify(next)); } catch { /* ignore */ }
            return next;
        });
    };
    const masteredCount = trackKey ? items.filter((_, i) => marks[i] === 'ok').length : 0;

    return (
        <>
            {trackKey && (
                <div className="he-quiz-score">
                    <span>{zh ? `主動提取自評：已掌握 ${masteredCount} / ${items.length} 題` : `Active recall self-check: ${masteredCount} / ${items.length} mastered`}</span>
                    <progress value={masteredCount} max={items.length} />
                </div>
            )}
            {items.map(([question, answer], idx) => (
                <details key={question} className={`he-example${marks[idx] === 'ok' ? ' is-mastered' : marks[idx] === 'retry' ? ' is-retry' : ''}`}>
                    <summary><Rich>{question}</Rich><small>{zh ? '看解答' : 'Show answer'}</small></summary>
                    {answer.includes('//')
                        ? <ol>{answer.split('//').map(step => <li key={step}><Rich>{step.trim()}</Rich></li>)}</ol>
                        : <p><Rich>{answer}</Rich></p>}
                    {trackKey && (
                        <div className="he-quiz-actions">
                            <button type="button" className={marks[idx] === 'ok' ? 'is-ok' : ''} onClick={() => setMark(idx, 'ok')}>
                                <Check size={14} aria-hidden="true" />{zh ? '已掌握' : 'Got it'}
                            </button>
                            <button type="button" className={marks[idx] === 'retry' ? 'is-retry' : ''} onClick={() => setMark(idx, 'retry')}>
                                <RotateCcw size={14} aria-hidden="true" />{zh ? '標記再複習' : 'Review again'}
                            </button>
                        </div>
                    )}
                </details>
            ))}
        </>
    );
}

export default function HigherEducationChapter() {
    const { deptId, subjectId, chapter } = useParams();
    const { language } = useLanguage();
    const { addExp } = useGamification() || {};
    const zh = language === 'zh';
    const subject = SUBJECT_MAP[subjectId];
    const { data, status } = useOcwData(`subjects/${subjectId}`);
    const { done, toggle } = useUnitProgress(subjectId);
    const at = Number(chapter) - 1;
    const unit = data?.u[at];
    const c = unit?.c;

    useEffect(() => { window.scrollTo(0, 0); }, [chapter]);

    if (subject?.dept.id !== deptId || (data && !c)) return <NotFound />;
    const name = (x) => (zh ? x.zh : x.en);
    const base = `/higher-education/${deptId}/${subjectId}`;
    const finished = unit && done.includes(unit.t);
    const videos = unit?.l.filter(l => l[4]) || [];
    const others = unit?.l.filter(l => !l[4]) || [];
    const practice = data ? PRACTICE.filter(([k]) => data.m[k]) : [];
    const before = data?.u[at - 1];
    const after = data?.u[at + 1];

    return (
        <PageShell title={unit?.t || name(subject)} crumbs={[
            { to: '/higher-education', label: zh ? '高等教育' : 'Higher Education' },
            { to: `/higher-education/${deptId}`, label: name(subject.dept) },
            { to: base, label: name(subject) },
        ]}>
            {status === 'error' && <p className="he-notice" role="alert">{zh ? '章節內容載入失敗。請檢查網路後重新整理頁面。' : 'The chapter did not load. Check your connection and refresh.'}</p>}
            {c && (
                <div className="he-learn is-chapter">
                    <nav className="he-toc" aria-label={zh ? '各章' : 'Chapters'}>
                        {data.u.map((u, i) => (
                            <Link key={u.t} to={`${base}/${i + 1}`} aria-current={i === at ? 'page' : undefined}>
                                <span>{i + 1}</span>{u.t}{done.includes(u.t) && <Check size={14} aria-label={zh ? '已學完' : 'Done'} />}
                            </Link>
                        ))}
                    </nav>
                    <article className="he-learn__main he-chapter" lang="zh-Hant">
                        <header>
                            <p className="he-chapter__no">{zh ? `第 ${at + 1} 章，共 ${data.u.length} 章` : `Chapter ${at + 1} of ${data.u.length}`}</p>
                            <h1>{unit.t}</h1>
                            <p className="he-chapter__question"><Rich>{c.q}</Rich></p>
                            <Book subjectId={subjectId} chapter={at} zh={zh} />
                        </header>

                        <section>
                            {c.p.map(p => <p key={p} className="he-prose"><Rich>{p}</Rich></p>)}
                        </section>

                        <section>
                            <h2>{zh ? '本章內容' : 'Outline'}</h2>
                            <ol className="he-sections">
                                {c.s.map(([title, text, more, from, web], i) => (
                                    <li key={title}>
                                        <h3><span>{at + 1}.{i + 1}</span>{title}</h3>
                                        <p className={more ? 'he-sections__lead' : undefined}><Rich>{text}</Rich></p>
                                        {more && <Passage lines={more} zh={zh} />}
                                        {from?.length > 0 && <SectionSources files={from} sources={data.x} zh={zh} />}
                                        {web && <WebSources pages={web} zh={zh} />}
                                    </li>
                                ))}
                            </ol>
                            {c.s.some(section => section[3]?.length) && (
                                <p className="he-licence">{zh
                                    ? '標有「整理自」的小節，由列出的講義翻譯、改寫並整合而成，原作者未參與或背書。這些小節依原授權，以'
                                    : 'Sections with sources are translated and adapted from the listed notes; the original authors have not endorsed them. They are shared under '}
                                    <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0</a>{zh ? ' 釋出。' : '.'}</p>
                            )}
                        </section>

                        {c.e.length > 0 && (
                            <section>
                                <h2>{c.e.some(([f]) => /[=≈≤≥∝<>]/.test(f) && /[A-Za-zΑ-ω]/.test(f)) ? (zh ? '關鍵公式' : 'Key equations') : (zh ? '重點架構' : 'Key structure')}</h2>
                                <dl className="he-formulas">
                                    {c.e.map(([formula, note]) => <div key={formula}><dt><Rich>{formula}</Rich></dt><dd><Rich>{note}</Rich></dd></div>)}
                                </dl>
                            </section>
                        )}

                        {c.x.length > 0 && (
                            <section>
                                <h2>{zh ? '例題' : 'Worked example'}</h2>
                                <Questions items={c.x} zh={zh} />
                            </section>
                        )}

                        {c.w.length > 0 && (
                            <section>
                                <h2>{zh ? '常見誤解' : 'Common misconceptions'}</h2>
                                {c.w.map(([wrong, right]) => (
                                    <dl key={wrong} className="he-myth">
                                        <div><dt>{zh ? '誤解' : 'Myth'}</dt><dd><Rich>{wrong}</Rich></dd></div>
                                        <div><dt>{zh ? '實際' : 'Fact'}</dt><dd><Rich>{right}</Rich></dd></div>
                                    </dl>
                                ))}
                            </section>
                        )}

                        {c.t && (
                            <section>
                                <h2>{zh ? '學習檢核' : 'Check your understanding'}</h2>
                                <p>{zh ? '先不看內文試著回答，再打開解答比對並標記掌握度。答不出來的，回到對應小節重讀。' : 'Try each question before opening the answer, mark your recall, and revisit any section you missed.'}</p>
                                <Questions key={`${subjectId}-${chapter}`} items={c.t} zh={zh} trackKey={`wl:quiz:${subjectId}:${chapter}`} />
                            </section>
                        )}

                        {c.b && (
                            <section>
                                <h2>{zh ? '課本章節對照' : 'Textbook chapters'}</h2>
                                <dl className="he-formulas he-textbooks">
                                    {c.b.map(([book, chapters, url]) => (
                                        <div key={book}>
                                            <dt>{url ? <a href={url} target="_blank" rel="noopener noreferrer">{book}</a> : book}</dt>
                                            <dd>{chapters}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </section>
                        )}

                        {unit.l.length > 0 && (
                            <section>
                                <h2>{zh ? '看課與讀講義' : 'Lectures and notes'}</h2>
                                {videos.length > 0 && <VideoPlayer key={unit.t} videos={videos} sources={data.x} zh={zh} />}
                                {others.length > 0 && (
                                    <ul className="he-lectures">
                                        {others.map(l => <li key={l[1] + l[2]}><LectureLink lecture={l} sources={data.x} zh={zh} /></li>)}
                                    </ul>
                                )}
                            </section>
                        )}

                        {unit.h && (
                            <section>
                                <h2>{zh ? '講義與投影片原檔' : 'Lecture notes and slides'}</h2>
                                <Handouts files={unit.h} sources={data.x} zh={zh} />
                            </section>
                        )}

                        {practice.length > 0 && (
                            <section>
                                <h2>{zh ? '練習' : 'Practice'}</h2>
                                <ul className="he-practice">
                                    {practice.flatMap(([k, z, e]) => data.m[k].slice(0, 3).map(([source, url]) => (
                                        <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{data.x[source][1]}</a><small>{zh ? `${SCHOOL_MAP[data.x[source][0]].short} ${z}` : `${SCHOOL_MAP[data.x[source][0]].enShort} ${e}`}</small></li>
                                    )))}
                                </ul>
                            </section>
                        )}

                        <button
                            type="button"
                            className={`he-finish${finished ? ' is-done' : ''}`}
                            aria-pressed={finished}
                            onClick={() => {
                                if (!finished && addExp) {
                                    addExp(25, zh ? `完成高等教育章節：${unit.t}` : `Completed chapter: ${unit.t}`);
                                }
                                toggle(unit.t);
                            }}
                        >
                            <Check size={18} aria-hidden="true" />{finished ? (zh ? '已學完這一章' : 'Chapter done') : (zh ? '標記這一章為學完 (+25 EXP)' : 'Mark chapter as done (+25 EXP)')}
                        </button>

                        <nav className="he-pager" aria-label={zh ? '前後章' : 'Previous and next chapter'}>
                            {before ? <Link to={`${base}/${at}`}><ArrowLeft size={16} aria-hidden="true" /><span>{before.t}</span></Link> : <span />}
                            {after
                                ? <Link to={`${base}/${at + 2}`}><span>{after.t}</span><ArrowRight size={16} aria-hidden="true" /></Link>
                                : <Link to={base}><span>{zh ? `回到${subject.zh}` : `Back to ${subject.en}`}</span><ArrowRight size={16} aria-hidden="true" /></Link>}
                        </nav>
                    </article>
                </div>
            )}
        </PageShell>
    );
}
