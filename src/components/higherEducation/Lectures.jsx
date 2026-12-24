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
