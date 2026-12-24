import React from 'react';
import { Bookmark, ExternalLink } from 'lucide-react';
import { SCHOOL_MAP } from '../../data/higherEducation/schools';
import { useLanguage } from '../../context/LanguageContext';

export default function CourseRow({ course, saved, onToggle, hideSchool = false }) {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const school = SCHOOL_MAP[course.s];
    const meta = [course.n, course.t, course.y].filter(Boolean).join(' · ');

    return (
        <li className="he-course">
            {!hideSchool && <span className="he-course__school">{zh ? school.short : school.enShort}</span>}
            <a href={course.u} target="_blank" rel="noopener noreferrer">
                <span className="he-course__title">{course.c}<ExternalLink size={12} aria-hidden="true" /></span>
                {meta && <span className="he-course__meta">{meta}</span>}
            </a>
            <button
                type="button"
                className={`he-save ${saved ? 'is-saved' : ''}`}
                onClick={() => onToggle(course.u)}
                aria-pressed={saved}
                aria-label={(zh ? (saved ? '取消儲存 ' : '儲存 ') : (saved ? 'Unsave ' : 'Save ')) + course.c}
            >
                <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />
            </button>
        </li>
    );
}
