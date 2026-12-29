import { useStudyList } from '../../lib/useStudyList';

const steps = [
    ['先備檢查', '不翻書，寫下這科用到的兩個概念。說不清楚的先回系所地圖補修。', 'Check prerequisites', 'Name two concepts from memory. Revisit gaps on the department map.'],
    ['拆解範例', '選一章，讀一個解題或論證範例。在每一步旁寫下為什麼這樣做。', 'Explain an example', 'Choose a chapter. Annotate why each step of a solution or argument works.'],
    ['獨立應用', '闔上教材，換一組條件或案例自己做一次。對照範例，標出第一處差異。', 'Try a new case', 'Close the text and change one condition. Compare your attempt with the example and mark the first difference.'],
    ['隔天自測', '明天不看筆記重建解法，並說出一個不適用的情境。卡住就回到範例。', 'Recall tomorrow', 'Rebuild the solution tomorrow without notes. Give a case where it fails. Revisit the example if stuck.'],
];

export default function StudySteps({ id, zh }) {
    const [done, save, temporary] = useStudyList('wl:subject:' + id, [], steps.length);
    const offset = zh ? 0 : 2;
    return <details className="study-box">
        <summary>{zh ? '本章自學清單' : 'Chapter checklist'} · {done.length} / {steps.length}</summary>
        <p>{zh ? '每科保留一份進度。換章時取消勾選即可重用。' : 'One checklist per subject. Uncheck items to reuse it for another chapter.'}</p>
        {steps.map((step, i) => <label key={i}>
            <input type="checkbox" checked={done.includes(i)} onChange={e => save(e.target.checked ? [...done, i] : done.filter(n => n !== i))} />
            <span><strong>{step[offset]}</strong> {step[offset + 1]}</span>
        </label>)}
        <small role="status">{temporary ? (zh ? '無法儲存進度' : 'Progress could not be saved') : (zh ? '進度保留在此裝置' : 'Progress stays on this device')} · <a href="https://ies.ed.gov/ncee/wwc/PracticeGuide/1">IES · {zh ? '學習研究指南' : 'Practice guide'}</a></small>
    </details>;
}
