import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import PageShell from '../components/higherEducation/PageShell';
import WorldMap from '../components/polyglot/WorldMap';
import SpeakButton from '../components/polyglot/SpeakButton';
import NotFound from './NotFound';
import { LANGUAGE_MAP, PHRASE_LABELS, coursePath, fsiWeeks } from '../data/polyglot/languages';
import { SUBJECT_MAP } from '../data/higherEducation/taxonomy';
import { nationCount, speakers, useUsage, useWorld } from '../lib/usePolyglot';
import { useLanguage } from '../context/LanguageContext';
import '../styles/polyglot.css';

function Guide({ l }) {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const t = (x) => (zh ? x.zh : x.en);
    const { world, status } = useWorld();
    const usage = useUsage(world, l.id);
    const info = world?.lang[l.id];
    const name = info ? t(info) : l.native;
    const path = coursePath(l);
    const subject = path && SUBJECT_MAP[`languages-${l.he}`];
    const nations = usage ? nationCount(usage.official) : 0;
    const names = (list) => list.map(x => t(x.t)).join(zh ? '、' : ', ');

    return (
        <PageShell title={name} crumbs={[{ to: '/polyglot', label: 'Polyglot' }]}>
            <header className="pg-lang-head">
                <h1>{name}</h1>
                {name !== l.native && <span lang={l.id} dir={l.rtl ? 'rtl' : undefined}>{l.native}</span>}
            </header>
            <dl className="pg-facts">
                {info && <div><dt>{zh ? '使用者' : 'Speakers'}</dt><dd>{speakers(info.sp, zh)}</dd></div>}
                <div><dt>{zh ? '語系' : 'Family'}</dt><dd>{t(l.family)}</dd></div>
                <div><dt>{zh ? '文字' : 'Script'}</dt><dd>{t(l.script)}</dd></div>
                <div><dt>{zh ? '基本語序' : 'Word order'}</dt><dd>{l.order}</dd></div>
                {l.tones && <div><dt>{zh ? '聲調' : 'Tones'}</dt><dd>{l.tones}</dd></div>}
                {l.fsi && <div><dt>{zh ? 'FSI 訓練時間' : 'FSI training'}</dt><dd>{fsiWeeks(l)} {zh ? '週（英語母語者）' : 'weeks (English speakers)'}</dd></div>}
            </dl>

            <section className="he-block">
                <h2>{zh ? '使用國家' : 'Where it is used'}</h2>
                {status === 'error' && <p className="he-notice" role="alert">{zh ? '地圖資料載入失敗。請重新整理頁面。' : 'The map did not load. Please refresh.'}</p>}
                {world && usage && (
                    <>
                        <WorldMap key={l.id} world={world} lang={l.id} usage={usage} onPick={() => {}} />
                        {usage.official.length > 0 && <p><strong>{zh ? `官方語言（${nations} 國${usage.official.length > nations ? `與 ${usage.official.length - nations} 個地區` : ''}）：` : `Official in ${nations} ${nations === 1 ? 'country' : 'countries'}${usage.official.length > nations ? ` and ${usage.official.length - nations} territories` : ''}: `}</strong>{names(usage.official)}</p>}
                        {usage.common.length > 0 && <p><strong>{zh ? '通用但非官方：' : 'Widely spoken in: '}</strong>{names(usage.common)}</p>}
                        <Link to={`/polyglot?lang=${l.id}`} className="pg-link">{zh ? '在世界地圖上比較其他語言' : 'Compare on the world map'}<ArrowRight size={15} /></Link>
                    </>
                )}
            </section>

            <div className="pg-two">
                <section className="he-block">
                    <h2>{zh ? '先會這五句' : 'Five phrases first'}</h2>
                    <ul className="pg-phrases">
                        {l.p.map(([text, sound], i) => (
                            <li key={text}>
                                <span className="pg-phrases__label">{t(PHRASE_LABELS[i])}</span>
                                <span className="pg-phrases__text"><span lang={l.id} dir={l.rtl ? 'rtl' : undefined}>{text}</span>{sound && <small>{sound}</small>}</span>
                                <SpeakButton text={text} lang={l.tts} label={zh ? `播放「${text}」` : `Play “${text}”`} />
                            </li>
                        ))}
                    </ul>
                    {l.tts && <p className="pg-note">{zh ? '使用裝置內建語音，部分裝置沒有這種語言的聲音。' : 'Uses your device’s voices. Some devices lack this language.'}</p>}
                </section>
                <section className="he-block">
                    <h2>{zh ? '對中文使用者來說' : 'For Mandarin speakers'}</h2>
                    <dl className="pg-ease">
                        <dt>{zh ? '容易的地方' : 'Easier'}</dt><dd>{t(l.easy)}</dd>
                        <dt>{zh ? '要多花時間' : 'Harder'}</dt><dd>{t(l.hard)}</dd>
                    </dl>
                    <h3>{zh ? '起步順序' : 'Where to begin'}</h3>
                    <ol className="pg-steps">{t(l.start).map(s => <li key={s}>{s}</li>)}</ol>
                </section>
            </div>

            <section className="he-block">
                <h2>{zh ? '接著學' : 'Keep going'}</h2>
                <div className="he-depts">
                    {l.site && <a href={l.site.url} target="_blank" rel="noopener noreferrer" className="he-dept"><span className="he-dept__name">{t(l.site)}<ExternalLink size={14} aria-hidden="true" /></span><span className="he-dept__subjects">{zh ? '從基礎開始練習的互動學習站' : 'Interactive practice from the basics'}</span></a>}
                    {subject && <Link to={path} className="he-dept"><span className="he-dept__name">{zh ? '大學開放課程' : 'Open university courses'}</span><span className="he-dept__subjects">{zh ? `高等教育・${subject.zh}` : `Higher Education: ${subject.en}`}</span></Link>}
                    <Link to="/polyglot/methods" className="he-dept"><span className="he-dept__name">{zh ? '學習方法' : 'Methods'}</span><span className="he-dept__subjects">{zh ? '安排時間，選擇適合的練習法' : 'Plan your time and choose how to practise'}</span></Link>
                </div>
                {world && (
                    <p className="pg-near">
                        <span>{zh ? '也看看：' : 'See also: '}</span>
                        {l.near.map(id => <Link key={id} to={`/polyglot/${id}`} className="he-chip">{t(world.lang[id])}</Link>)}
                    </p>
                )}
            </section>
        </PageShell>
    );
}

export default function PolyglotLanguage() {
    const l = LANGUAGE_MAP[useParams().langId];
    return l ? <Guide key={l.id} l={l} /> : <NotFound />;
}
