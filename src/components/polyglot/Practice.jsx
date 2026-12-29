import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LANGUAGES, LANGUAGE_MAP, coursePath } from '../../data/polyglot/languages';
import { useStudyList } from '../../lib/useStudyList';
import SpeakButton from './SpeakButton';

const cues = [
    ['第一次見到新同學，開口打招呼。', 'Greet a new classmate.'],
    ['店員幫你找到遺失的包包，向他致謝。', 'Thank the clerk who found your bag.'],
    ['你不小心擋住別人的路，簡短致歉。', 'Apologise for blocking the way.'],
    ['在市場看到喜歡的水果，詢問價格。', 'Ask the price of fruit at a market.'],
    ['聚會結束，向朋友道別。', 'Say farewell after a party.'],
];

function Round({ l, zh }) {
    const all = l.p.map((_, i) => i);
    const [queue, save, temporary] = useStudyList('wl:phrases:' + l.id, all);
    const [show, reveal] = useState(false);
    const i = queue[0];
    const [answer, sound] = l.p[i] || [];
    const path = coursePath(l);
    function advance(next) {
        reveal(false);
        save(next);
    }
    return <>
        <progress max={all.length} value={all.length - queue.length} aria-label={zh ? '已掌握' : 'Recalled'} />
        <div aria-live="polite">
            {queue.length ? <>
                <small>{zh ? '還有 ' + queue.length + ' 句，先試著說出口' : queue.length + ' left · Say it aloud first'}</small>
                <h2>{cues[i][zh ? 0 : 1]}</h2>
                {show && <div className="study-tools">
                    <strong lang={l.id} dir="auto">{answer}</strong>{sound && <span>{sound}</span>}
                    <SpeakButton text={answer} lang={l.tts} label={zh ? '播放例句' : 'Play phrase'} />
                </div>}
            </> : <h2>{zh ? '五句都想起來了！明天換個情境再試一次。' : 'All five recalled! Try a new situation tomorrow.'}</h2>}
        </div>
        <div className="study-tools">
            {!queue.length ? <button onClick={() => advance(all)}>{zh ? '重新練習' : 'Start over'}</button>
                : !show ? <button className="study-primary" onClick={() => reveal(true)}>{zh ? '核對例句' : 'Check phrase'}</button>
                : <>
                    <button className="study-primary" onClick={() => advance(queue.slice(1))}>{zh ? '想起來了' : 'Recalled'}</button>
                    <button onClick={() => advance([...queue.slice(1), i])}>{zh ? '再練一次' : 'Try again'}</button>
                </>}
            <Link to={'/polyglot/' + l.id}>{zh ? '語言指南' : 'Language guide'} ↗</Link>
            {path && <Link to={path}>{zh ? '大學課程' : 'University courses'} ↗</Link>}
        </div>
        <small>{temporary ? (zh ? '無法儲存進度' : 'Progress could not be saved') : (zh ? '每種語言的進度分別保存在此裝置' : 'Progress saved locally by language')}</small>
    </>;
}

export default function Practice({ zh, initial }) {
    const [id, choose] = useState(initial || 'ja');
    return <section className="study-box">
        <div className="study-tools">
            <h2>{zh ? '五句情境練習' : 'Five everyday situations'}</h2>
            <select aria-label={zh ? '練習語言' : 'Practice language'} value={id} onChange={e => choose(e.target.value)}>
                {LANGUAGES.map(l => <option key={l.id} value={l.id}>{l.native}</option>)}
            </select>
        </div>
        <Round key={id} l={LANGUAGE_MAP[id]} zh={zh} />
    </section>;
}
