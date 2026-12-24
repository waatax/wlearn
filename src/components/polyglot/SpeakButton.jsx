import React from 'react';
import { Volume2 } from 'lucide-react';

const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

// 使用裝置內建語音朗讀；沒有對應語音的裝置可能不會出聲
export default function SpeakButton({ text, lang, label }) {
    if (!supported || !lang) return null;
    const speak = () => {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang;
        u.rate = 0.85;
        const voice = window.speechSynthesis.getVoices().find(v => v.lang.replace('_', '-').toLowerCase().startsWith(lang.slice(0, 2)));
        if (voice) u.voice = voice;
        window.speechSynthesis.speak(u);
    };
    return <button type="button" className="pg-speak" onClick={speak} aria-label={label}><Volume2 size={17} /></button>;
}
