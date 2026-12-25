import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { SITES, SITE_MAP, SKILLS } from '../../data/polyglot/sites';
import { useLanguage } from '../../context/LanguageContext';

const out = { target: '_blank', rel: 'noopener noreferrer' };

// Polyglot 首頁：選一個練習項目，四個學習站同時換成對應的入口。
export function SiteBoard() {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const [skill, setSkill] = useState('start');
    return (
        <section className="he-college" id="sites">
            <h2>{zh ? '四個學習站，選一種開始練' : 'Four sites to practise on'}</h2>
            <div className="pg-regions pg-skills" role="group" aria-label={zh ? '想練的項目' : 'What to practise'}>
                {SKILLS.map(s => (
                    <button key={s.id} type="button" aria-pressed={skill === s.id} onClick={() => setSkill(s.id)}>{zh ? s.zh : s.en}</button>
                ))}
            </div>
            <div className="pg-sites">
                {SITES.map(s => {
                    const link = s.links[skill];
                    const label = zh ? s.label.zh : s.label.en;
                    return (
                        <article key={s.lang}>
                            <h3>{label}<small>{zh ? s.name.zh : s.name.en}</small></h3>
                            <p>{zh ? s.about.zh : s.about.en}</p>
                            {link
                                ? <a href={link[0]} {...out} className="he-btn">{zh ? link[1] : link[2]}<ExternalLink size={15} aria-hidden="true" /></a>
                                : <p className="pg-sites__none">{zh ? '這一站沒有獨立的這類練習。' : 'No separate section for this here.'}</p>}
                            <div className="pg-sites__more">
                                <a href={s.url} {...out}>{zh ? '網站首頁' : 'Site home'}</a>
                                <Link to={`/polyglot/${s.lang}`}>{zh ? `認識${label}` : `About ${label}`}</Link>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}

// 語言頁：列出該站所有練習入口。
export function SiteModules({ lang }) {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const site = SITE_MAP[lang];
    if (!site) return null;
    return (
        <section className="he-block pg-site">
            <h2>{zh ? `在「${site.name.zh}」練習` : `Practise on ${site.name.en}`}</h2>
            <p>{zh ? site.about.zh : site.about.en}</p>
            <p className="pg-site__go">
                <a href={site.links.start[0]} {...out} className="he-btn">{zh ? '從零開始' : 'Start from zero'}<ExternalLink size={15} aria-hidden="true" /></a>
                {site.links.test && <a href={site.links.test[0]} {...out} className="pg-link">{zh ? '學過一些，先測程度' : 'Know some? Check your level'}<ArrowRight size={15} /></a>}
                <a href={site.url} {...out} className="pg-link">{zh ? '網站首頁' : 'Site home'}<ArrowRight size={15} /></a>
            </p>
            <ul className="pg-modules">
                {SKILLS.filter(s => s.id !== 'start' && s.id !== 'test' && site.links[s.id]).map(s => (
                    <li key={s.id}><a href={site.links[s.id][0]} {...out}><small>{zh ? s.zh : s.en}</small><strong>{zh ? site.links[s.id][1] : site.links[s.id][2]}</strong></a></li>
                ))}
            </ul>
        </section>
    );
}

// 地圖側欄：選到有學習站的語言或國家時顯示。
export function SitePrompt({ lang }) {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const site = SITE_MAP[lang];
    if (!site) return null;
    return (
        <p className="pg-prompt">
            <strong>{zh ? `學${site.label.zh}：${site.name.zh}` : `Learn ${site.label.en}: ${site.name.en}`}</strong>
            <a href={site.links.start[0]} {...out}>{zh ? '從零開始' : 'Start from zero'}</a>
            {site.links.test && <a href={site.links.test[0]} {...out}>{zh ? '測程度' : 'Check your level'}</a>}
            <a href={site.links.speak[0]} {...out}>{zh ? '練會話' : 'Practise speaking'}</a>
        </p>
    );
}
