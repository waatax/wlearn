import React from 'react';
import { FileDown } from 'lucide-react';
import { useOcwData } from '../../lib/useOcwData';

const size = (kb) => (kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`);

// 整科教材的 PDF；給 chapter（從 0 起算）時直接開到該章起始頁
export default function Book({ subjectId, chapter, zh }) {
    const { data } = useOcwData('books/index');
    const book = data?.[subjectId];
    if (!book) return null;
    const [pages, kb, starts] = book;
    const page = chapter === undefined ? null : starts[chapter];
    return (
        <a className="he-book" href={`${import.meta.env.BASE_URL}ocw/books/${subjectId}.pdf${page ? `#page=${page}` : ''}`} target="_blank" rel="noopener noreferrer">
            <FileDown size={18} aria-hidden="true" />
            <span>{page
                ? (zh ? `在教材 PDF 讀本章（第 ${page} 頁起）` : `Read this chapter in the PDF textbook (from page ${page})`)
                : (zh ? '下載整科教材 PDF' : 'Download the PDF textbook (in Chinese)')}</span>
            <small>{zh ? `${pages} 頁，${size(kb)}` : `${pages} pages, ${size(kb)}`}</small>
        </a>
    );
}
