import React, { useState } from 'react';
import { BookOpen, ExternalLink, FileText, PlayCircle } from 'lucide-react';
import { SCHOOL_MAP } from '../../data/higherEducation/schools';

const LECTURE_ICON = { v: PlayCircle, n: FileText, s: BookOpen };

export function SchoolTag({ id, zh }) {
    return <span className="he-tag">{zh ? SCHOOL_MAP[id].short : SCHOOL_MAP[id].enShort}</span>;
}

export function LectureLink({ lecture: [source, title, url, kind], sources, zh }) {
    const [school, course] = sources[source];
    const Icon = LECTURE_ICON[kind] || BookOpen;
    return (
        <a href={url} target="_blank" rel="noopener noreferrer" title={course}>
            <Icon size={15} aria-hidden="true" />
            <span>{title}</span>
            <SchoolTag id={school} zh={zh} />
        </a>
    );
}

// 小節末的出處：這一節改寫自哪幾份講義
export function SectionSources({ files, sources, zh }) {
    return (
        <p className="he-from">
            {zh ? '整理自：' : 'Adapted from: '}
            {files.map(([source, title, url], i) => {
                const [school, course, , teacher] = sources[source];
                return (
                    <React.Fragment key={url}>
                        {i > 0 && (zh ? '；' : '; ')}
                        <a href={url} target="_blank" rel="noopener noreferrer">{title}</a>
                        {zh ? `（${SCHOOL_MAP[school].short}〈${course}〉${teacher ? `，${teacher}` : ''}）` : ` (${SCHOOL_MAP[school].enShort}, ${course}${teacher ? `, ${teacher}` : ''})`}
                    </React.Fragment>
                );
            })}
        </p>
    );
}

// 小節末引用的網路資料：政府、國際組織或學術機構的公開頁面
export function WebSources({ pages, zh }) {
    return (
        <p className="he-from">
            {zh ? '網路資料：' : 'Web sources: '}
            {pages.map(([title, publisher, url], i) => (
                <React.Fragment key={url}>
                    {i > 0 && (zh ? '；' : '; ')}
                    <a href={url} target="_blank" rel="noopener noreferrer">{title}</a>
                    {zh ? `（${publisher}）` : ` (${publisher})`}
                </React.Fragment>
            ))}
        </p>
    );
}

const fileSize = (kb) => (kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.max(1, kb)} KB`);

// 依課程分組的講義檔，直接連到學校網站上的原檔
export function Handouts({ files, sources, zh }) {
    const courses = [...new Set(files.map(f => f[0]))];
    return courses.map(source => {
        const [school, course, url, teacher] = sources[source];
        return (
            <div key={source} className="he-handouts">
                <p><a href={url} target="_blank" rel="noopener noreferrer">{course}</a><small>{zh ? SCHOOL_MAP[school].short : SCHOOL_MAP[school].enShort}{teacher && `｜${teacher}`}</small></p>
                <ul>
                    {files.filter(f => f[0] === source).map(([, title, file, type, kb]) => (
                        <li key={file}>
                            <a href={file} target="_blank" rel="noopener noreferrer">
                                <FileText size={15} aria-hidden="true" /><span>{title}</span><small>{type.toUpperCase()}・{fileSize(kb)}</small>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        );
    });
}

// 可內嵌的講課影片：先顯示縮圖，按下才載入 YouTube 播放器
export function VideoPlayer({ videos, sources, zh }) {
    const [at, setAt] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [source, title, url, , id] = videos[at];
    const [school, course] = sources[source];
    const pick = (i) => { setAt(i); setPlaying(true); };
    return (
        <div className="he-player">
            <div className="he-player__screen">
                {playing
                    ? <iframe key={id} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
                    : (
                        <button type="button" onClick={() => setPlaying(true)} aria-label={zh ? `播放：${title}` : `Play: ${title}`}>
                            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
                            <PlayCircle size={60} strokeWidth={1.4} aria-hidden="true" />
                        </button>
                    )}
            </div>
            <p className="he-player__now">
                <strong>{title}</strong>
                <a href={url} target="_blank" rel="noopener noreferrer">{zh ? SCHOOL_MAP[school].short : SCHOOL_MAP[school].enShort}｜{course}<ExternalLink size={13} aria-hidden="true" /></a>
            </p>
            {videos.length > 1 && (
                <ol className="he-player__list">
                    {videos.map(([s, t, u], i) => (
                        <li key={u + t}>
                            <button type="button" className={i === at ? 'is-active' : ''} aria-pressed={i === at} onClick={() => pick(i)}>
                                <span>{t}</span><SchoolTag id={sources[s][0]} zh={zh} />
                            </button>
                        </li>
                    ))}
                </ol>
            )}
        </div>
    );
}
