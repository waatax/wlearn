import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const units = (text) => text.split('、');

function Branch({ title, count, children }) {
    return (
        <section className="he-org__branch">
            <h3>{title}{count > 0 && <small>{count}</small>}</h3>
            <ul>{children}</ul>
        </section>
    );
}

// 大學組織圖：決策層在上，下分行政單位、學院、研究與附屬單位三支。
// colleges 是學院；沒有學院編制的學校改以領域分組（grouped）。
// govern 裡含頓號的項目是同層的多個單位，其餘依序為由上而下的職務。
export default function OrgChart({ govern = [], colleges, attached = [], grouped = false }) {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const chain = govern.filter(x => !x.includes('、'));
    const admin = govern.filter(x => x.includes('、')).flatMap(units);
    const others = attached.filter(Boolean).flatMap(units);

    return (
        <div className="he-org">
            {chain.length > 0 && <ol className="he-org__chain">{chain.map(x => <li key={x}>{x}</li>)}</ol>}
            <div className="he-org__branches">
                {admin.length > 0 && (
                    <Branch title={zh ? '行政單位' : 'Administration'}>{admin.map(x => <li key={x}>{x}</li>)}</Branch>
                )}
                <Branch title={zh ? '教學單位' : 'Colleges and schools'} count={grouped ? 0 : colleges.length}>
                    {colleges.map(([name, en, depts], i) => (
                        <li key={name}><a href={`#college-${i + 1}`}>{zh ? name : en || name}{depts.length > 1 && <small>{depts.length}</small>}</a></li>
                    ))}
                </Branch>
                {others.length > 0 && (
                    <Branch title={zh ? '研究與附屬單位' : 'Research and affiliated units'}>{others.map(x => <li key={x}>{x}</li>)}</Branch>
                )}
            </div>
        </div>
    );
}
