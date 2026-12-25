import React from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/higherEducation/PageShell';
import { BOOKS, CEFR, COVERAGE, METHODS, PLAN, THEORIES } from '../data/polyglot/methods';
import { useLanguage } from '../context/LanguageContext';
import '../styles/polyglot.css';

export default function PolyglotMethods() {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const t = (x) => (zh ? x.zh : x.en);
    return (
        <PageShell title={zh ? '學習方法' : 'Methods'} crumbs={[{ to: '/polyglot', label: 'Polyglot' }]}>
            <header className="he-dept-head">
                <h1>{zh ? '怎麼把一種外語學起來' : 'How to learn a language'}</h1>
            </header>

            <section className="he-block">
                <h2>{zh ? '每週時間分成四等份' : 'Split the week into four'}</h2>
                <ol className="pg-plan">{PLAN.map(p => <li key={p.en}><strong>{t(p)}</strong><span>{t(p.d)}</span></li>)}</ol>
                <p className="pg-note">{zh ? '依 Paul Nation 的四股均衡原則。' : 'Based on Paul Nation’s four strands.'}</p>
            </section>

            <section className="he-block">
                <h2>{zh ? '八種練習法' : 'Eight ways to practise'}</h2>
                <div className="pg-methods">
                    {METHODS.map(m => (
                        <details key={m.id}>
                            <summary><strong>{t(m)}</strong><span>{t(m.use)}</span></summary>
                            <p>{t(m.d)}</p>
                            <ol className="pg-steps">{t(m.s).map(s => <li key={s}>{s}</li>)}</ol>
                        </details>
                    ))}
                </div>
            </section>

            <div className="pg-two">
                <section className="he-block">
                    <h2>{zh ? '要認識多少字' : 'How many words you need'}</h2>
                    <table className="pg-table">
                        <thead><tr><th>{zh ? '認識的詞族' : 'Word families'}</th><th>{zh ? '聽懂口語' : 'Speech covered'}</th><th>{zh ? '看懂文章' : 'Text covered'}</th></tr></thead>
                        <tbody>{COVERAGE.map(c => <tr key={c.n}><th scope="row">{c.n.toLocaleString()}</th><td>{c.s}%</td><td>{c.w}%</td></tr>)}</tbody>
                    </table>
                    <p className="pg-note">{zh ? '以英語為例的約略值，表示內容中認得的字佔多少。到 95% 可勉強理解，98% 左右就能輕鬆閱讀。' : 'Approximate figures for English. About 95% allows basic understanding, and 98% comfortable reading.'}</p>
                </section>
                <section className="he-block">
                    <h2>{zh ? '每個程度能做什麼' : 'What each level can do'}</h2>
                    <table className="pg-table">
                        <thead><tr><th>CEFR</th><th>{zh ? '累計時數' : 'Total hours'}</th><th>{zh ? '能做到' : 'You can'}</th></tr></thead>
                        <tbody>{CEFR.map(c => <tr key={c.l}><th scope="row">{c.l}</th><td>{zh ? c.h : c.h.replace('約', 'about')}</td><td>{t(c)}</td></tr>)}</tbody>
                    </table>
                    <p className="pg-note">{zh ? '時數是英語課程常用的指導時數估計，其他語言可能需要更久。' : 'Hours are common guided-learning estimates for English. Other languages may take longer.'}</p>
                </section>
            </div>

            <section className="he-block">
                <h2>{zh ? '背後的研究' : 'The research behind it'}</h2>
                <dl className="pg-theory">
                    {THEORIES.map(x => <div key={x.en}><dt>{t(x)}<small>{x.by}</small></dt><dd>{t(x.d)}</dd></div>)}
                </dl>
            </section>

            <section className="he-block">
                <h2>{zh ? '說書庫裡的相關書' : 'Related books'}</h2>
                <div className="he-depts">
                    {BOOKS.map(b => <Link key={b.id} to={`/book/${b.id}`} className="he-dept"><span className="he-dept__name">{t(b)}</span><span className="he-dept__subjects">{t(b.d)}</span></Link>)}
                </div>
            </section>
        </PageShell>
    );
}
