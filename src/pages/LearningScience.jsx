import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import GlobalHeader from '../components/GlobalHeader';
import Sidebar from '../components/Sidebar';
import GamificationHUD from '../components/GamificationHUD';
import BottomNavbar from '../components/BottomNavbar';
import ReadingComfortControls from '../components/ReadingComfortControls';
import { useLanguage } from '../context/LanguageContext';
import { useGamification } from '../context/GamificationContext';
import {
    LEARNING_DIMENSIONS,
    LEARNING_MENTAL_MODELS,
    LEARNING_DIAGNOSTICS_QUESTIONS,
    LEARNING_COMPARISON_MATRIX,
    SCIENTIFIC_READING_FRAMEWORK,
    COGNITIVE_BIAS_CODEX
} from '../data/learningFrameworkData';
import {
    BrainModesDiagram,
    EbbinghausCurveChart,
    LearningPyramidDiagram,
    CognitiveLoadDiagram,
    HabitLoopDiagram,
    FirstPrinciplesFlowDiagram,
    FlowStateMatrixChart,
    FeynmanFourStepInfograph,
    CodeSecondBrainDiagram,
    SystemDynamicsLoopDiagram,
    RetrievalPracticeComparisonChart,
    CompoundingKnowledgeChart,
    SQ3RReadingDiagram,
    LeitnerBoxDiagram,
    UltradianRhythmDiagram,
    MungerLatticeworkDiagram
} from '../components/learning/LearningDiagrams';

import {
    Brain,
    Zap,
    Flame,
    Compass,
    Layers,
    Workflow,
    BookOpen,
    Sparkles,
    CheckCircle2,
    ArrowRight,
    ArrowUpRight,
    Search,
    X,
    Menu,
    Globe,
    HelpCircle,
    RefreshCw,
    Award,
    TrendingUp,
    ChevronRight,
    AlertTriangle,
    Target,
    Activity,
    Compass as CompassIcon,
    Cpu,
    Database,
    Repeat,
    Maximize2,
    Crosshair,
    RotateCw,
    Network,
    Shuffle,
    Waves,
    MessageSquareQuote,
    Bookmark,
    Copy,
    Check,
    CheckSquare,
    Square,
    BarChart3,
    Clock,
    Shield,
    Lightbulb,
    FileCheck
} from 'lucide-react';

const ICON_MAP = {
    Brain,
    Zap,
    Flame,
    Compass,
    Layers,
    Workflow,
    BookOpen,
    Sparkles,
    Cpu,
    Database,
    Repeat,
    Maximize2,
    Crosshair,
    RotateCw,
    Network,
    Shuffle,
    Waves,
    MessageSquareQuote,
    Activity,
    Clock,
    Shield
};

export default function LearningScience() {
    const { language } = useLanguage();
    const { addExp } = useGamification();
    const navigate = useNavigate();

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [allBooks, setAllBooks] = useState([]);
    const [loadingBooks, setLoadingBooks] = useState(true);

    // Active Section / Tab: 'dimensions', 'models', 'diagnostic', 'closed_loop'
    const [activeTab, setActiveTab] = useState('dimensions');
    const [selectedDimId, setSelectedDimId] = useState('neuroscience');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedModelCategory, setSelectedModelCategory] = useState('all');

    // Diagnostic State (7 Questions)
    const [answers, setAnswers] = useState({});
    const [diagnosticSubmitted, setDiagnosticSubmitted] = useState(false);

    // Formula copy & protocol progress states
    const [copiedModelId, setCopiedModelId] = useState(null);
    const [completedProtocols, setCompletedProtocols] = useState(() => {
        try {
            const saved = localStorage.getItem('welearn_completed_protocols');
            return saved ? JSON.parse(saved) : {};
        } catch {
            return {};
        }
    });

    // Interactive Lab States
    const [feynmanConcept, setFeynmanConcept] = useState('第一性原理');
    const [feynmanText, setFeynmanText] = useState('');
    const [feynmanResult, setFeynmanResult] = useState(null);

    const [habitAnchor, setHabitAnchor] = useState('早晨泡完咖啡後');
    const [habitMicroAction, setHabitMicroAction] = useState('花 2 分鐘在白紙上默寫 1 個心智模型');
    const [copiedHabitCard, setCopiedHabitCard] = useState(false);

    // Cognitive Bias State & Filter
    const [selectedBiasCategory, setSelectedBiasCategory] = useState('all');
    const [biasSearchQuery, setBiasSearchQuery] = useState('');
    const [copiedBiasId, setCopiedBiasId] = useState(null);

    const handleCopyBiasCard = (bias) => {
        const text = `【${bias.name[language]} (${bias.name.en})】\n分類：${bias.category} · 危害程度：${bias.severity}\n演化根源：${bias.evolutionaryRoot[language]}\n典型陷阱：${bias.trapScenario[language]}\n破局對策：${bias.antidoteProtocol[language]}\n聯動模型：${bias.mentalModelLink}\n推薦書單：${bias.sourceBook}`;
        navigator.clipboard.writeText(text).then(() => {
            setCopiedBiasId(bias.id);
            if (addExp) {
                addExp(20, language === 'zh' ? '複製認知偏誤破局處方卡' : 'Copied Bias Antidote Card');
            }
            setTimeout(() => setCopiedBiasId(null), 2200);
        });
    };

    const filteredBiases = useMemo(() => {
        return COGNITIVE_BIAS_CODEX.filter(b => {
            const matchCategory = selectedBiasCategory === 'all' || b.category === selectedBiasCategory;
            const q = biasSearchQuery.toLowerCase().trim();
            const matchQuery = !q ||
                b.name.zh.toLowerCase().includes(q) ||
                b.name.en.toLowerCase().includes(q) ||
                b.tag.toLowerCase().includes(q) ||
                b.trapScenario.zh.toLowerCase().includes(q) ||
                b.antidoteProtocol.zh.toLowerCase().includes(q);
            return matchCategory && matchQuery;
        });
    }, [selectedBiasCategory, biasSearchQuery]);

    // Vulnerable Biases State for Personal Rationality Shield
    const [myVulnerableBiases, setMyVulnerableBiases] = useState(() => {
        try {
            const saved = localStorage.getItem('welearn_vulnerable_biases');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });
    const [copiedShield, setCopiedShield] = useState(false);

    const toggleVulnerableBias = (biasId) => {
        setMyVulnerableBiases(prev => {
            const exists = prev.includes(biasId);
            const next = exists ? prev.filter(id => id !== biasId) : [...prev, biasId];
            try {
                localStorage.setItem('welearn_vulnerable_biases', JSON.stringify(next));
            } catch {
                // ignore
            }
            if (!exists && addExp) {
                addExp(10, language === 'zh' ? '標記認知防護偏誤盲點' : 'Marked Vulnerable Bias');
            }
            return next;
        });
    };

    const handleExportShield = () => {
        if (myVulnerableBiases.length === 0) return;
        const selectedList = COGNITIVE_BIAS_CODEX.filter(b => myVulnerableBiases.includes(b.id));
        const text = `【我的個人理性決策防護罩清單 (Personal Rationality Shield)】\n日期：${new Date().toLocaleDateString()}\n防禦偏誤總數：${selectedList.length} 項\n` +
            selectedList.map((b, i) =>
                `\n${i + 1}. 【${b.name[language]} (${b.category} · 危害：${b.severity})】\n` +
                `   典型陷阱：${b.trapScenario[language]}\n` +
                `   破局處方：${b.antidoteProtocol[language]}\n` +
                `   聯動模型：${b.mentalModelLink}\n` +
                `   推薦著作：${b.sourceBook}`
            ).join('\n') +
            `\n\n— 保持清醒，戰勝演化神經陷阱！(Generated by WeLearn)`;

        navigator.clipboard.writeText(text).then(() => {
            setCopiedShield(true);
            if (addExp) {
                addExp(30, language === 'zh' ? '匯出個人決策防護罩' : 'Exported Rationality Shield');
            }
            setTimeout(() => setCopiedShield(false), 2200);
        });
    };

    const renderBookSourceLink = (sourceStr) => {
        if (!sourceStr) return null;
        const match = sourceStr.match(/(S\d+-\d+|VS-\d+)/);
        if (match && match[0]) {
            const code = match[0];
            return (
                <Link
                    to={`/book/${code}`}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        color: '#0284c7',
                        textDecoration: 'none',
                        fontWeight: '750',
                        transition: 'all 0.15s ease'
                    }}
                    title={language === 'zh' ? '點擊跳轉至本書深度導讀與影音精華' : 'View book detail'}
                >
                    <span>{sourceStr}</span>
                    <ArrowUpRight size={13} />
                </Link>
            );
        }
        return <span>{sourceStr}</span>;
    };

    const toggleProtocol = (key) => {
        setCompletedProtocols(prev => {
            const isCurrentlyDone = !!prev[key];
            const next = { ...prev, [key]: !isCurrentlyDone };
            try {
                localStorage.setItem('welearn_completed_protocols', JSON.stringify(next));
            } catch {
                // ignore
            }
            if (!isCurrentlyDone && addExp) {
                addExp(20, language === 'zh' ? '打卡一項認知實踐協議' : 'Practiced Action Protocol');
            }
            return next;
        });
    };

    const handleCopyModelFormula = (model) => {
        const text = `【${model.name[language]}】心智模型\n類別：${model.category} · ${model.tag}\n行動公式：${model.formula}\n核心本質：${model.description[language]}\n深層原理：${(model.deepPrinciples || []).join('；')}\n推薦源典：${model.sourceBook}`;
        navigator.clipboard.writeText(text).then(() => {
            setCopiedModelId(model.id);
            setTimeout(() => setCopiedModelId(null), 2200);
        });
    };

    const handleCopyHabitCard = () => {
        const text = `【原子微習慣契約】\n觸發提示：在「${habitAnchor}」之後\n微動作：我會「${habitMicroAction}」\n獎勵機制：在 WeLearn 習慣記錄表打勾解鎖成長點數！`;
        navigator.clipboard.writeText(text).then(() => {
            setCopiedHabitCard(true);
            setTimeout(() => setCopiedHabitCard(false), 2200);
        });
    };

    const handleEvaluateFeynman = () => {
        if (!feynmanText.trim()) {
            alert(language === 'zh' ? '請先輸入您向 8 歲小孩解釋的口述大白話！' : 'Please input your plain-language explanation first!');
            return;
        }

        const jargons = ['公理', '先驗', '演繹', '基模', '神經可塑性', '認知負荷', '突觸', '正反饋', '系統動力學', '外在負荷', 'paradigm', 'heuristic'];
        const foundJargons = jargons.filter(j => feynmanText.includes(j));
        const wordCount = feynmanText.length;

        let score = 95;
        let advice = language === 'zh' ? '極具洞見！通俗生動，完全符合 8 歲小孩理解水平。' : 'Excellent! Crystal clear and free of convoluted jargon.';

        if (foundJargons.length > 0) {
            score -= foundJargons.length * 15;
            advice = language === 'zh'
                ? `檢測到術語黑話：【${foundJargons.join('、')}】。建議將它們替換為日常物品或生活故事比喻！`
                : `Detected jargon: ${foundJargons.join(', ')}. Replace them with everyday metaphors.`;
        }

        if (wordCount < 15) {
            score -= 20;
            advice += language === 'zh' ? ' 解釋略顯過於簡略，建議補充 1 個生動的生活比喻。' : ' Too brief; append a relatable analogy.';
        }

        setFeynmanResult({
            score: Math.max(score, 40),
            foundJargons,
            advice
        });
    };

    // Ref for scrolling
    const contentRef = useRef(null);

    // Load Books Data from public/books.json
    useEffect(() => {
        fetch(import.meta.env.BASE_URL + 'books.json')
            .then(res => res.json())
            .then(data => {
                setAllBooks(data || []);
                setLoadingBooks(false);
            })
            .catch(err => {
                console.error('Failed to load books.json', err);
                setLoadingBooks(false);
            });
    }, []);

    // Currently Selected Dimension
    const activeDimension = useMemo(() => {
        return LEARNING_DIMENSIONS.find(d => d.id === selectedDimId) || LEARNING_DIMENSIONS[0];
    }, [selectedDimId]);

    // Curated Books for active dimension
    const curatedBooksForActiveDim = useMemo(() => {
        if (!allBooks.length) return [];
        const targetCodes = activeDimension.bookCodes || [];
        return targetCodes
            .map(code => allBooks.find(b => b.code === code))
            .filter(Boolean);
    }, [allBooks, activeDimension]);

    // Search filter across curated books
    const filteredCuratedBooks = useMemo(() => {
        if (!searchQuery.trim()) return curatedBooksForActiveDim;
        const q = searchQuery.toLowerCase();
        return curatedBooksForActiveDim.filter(b => {
            const titleZh = b.title_cn || '';
            const titleEn = b.title_en || '';
            const author = b.author || '';
            const desc = b.description || '';
            const tags = (b.tags || []).join(' ');
            return titleZh.toLowerCase().includes(q) ||
                titleEn.toLowerCase().includes(q) ||
                author.toLowerCase().includes(q) ||
                desc.toLowerCase().includes(q) ||
                tags.toLowerCase().includes(q);
        });
    }, [curatedBooksForActiveDim, searchQuery]);

    // Filtered Mental Models
    const filteredMentalModels = useMemo(() => {
        if (selectedModelCategory === 'all') return LEARNING_MENTAL_MODELS;
        return LEARNING_MENTAL_MODELS.filter(m => m.category === selectedModelCategory);
    }, [selectedModelCategory]);

    // Diagnostic Calculation (7 Questions, max 28)
    const diagnosticResult = useMemo(() => {
        if (!diagnosticSubmitted) return null;
        let totalScore = 0;
        const dimScores = {
            neuroscience: 0,
            memory: 0,
            mindset: 0,
            underlying_logic: 0,
            action_systems: 0,
            mental_models: 0,
            metacognition: 0
        };

        LEARNING_DIAGNOSTICS_QUESTIONS.forEach(q => {
            const selectedOptIndex = answers[q.id];
            if (selectedOptIndex !== undefined) {
                const opt = q.options[selectedOptIndex];
                totalScore += opt.score;
                dimScores[q.dimension] = (dimScores[q.dimension] || 0) + opt.score;
            }
        });

        // Determine Archetype
        let archetype = {
            title: language === 'zh' ? '全閉環認知大師' : 'Holistic Cognitive Master',
            desc: language === 'zh'
                ? '您在腦科學節奏、主動提取、成長心態、蒙格格柵模型與實踐閉環上具備極為均衡且深厚的頂級理解，是罕見的終身認知複利實踐者！'
                : 'You possess a balanced and deep mastery across brain rhythms, active recall, growth mindset, and closed-loop execution!',
            color: '#16a34a',
            badge: 'S-Tier'
        };

        if (totalScore < 14) {
            archetype = {
                title: language === 'zh' ? '直覺型探索者 (亟需科學體系升級)' : 'Intuitive Seeker (Needs Framework)',
                desc: language === 'zh'
                    ? '您目前主要依賴直覺與被動輸入，容易掉入「劃重點假象」與「疲勞戰術」。建議從「主動回想」與「專注發散切換」開始改造！'
                    : 'Currently relying on intuitive habits and passive consumption. Focus on active recall and focused-diffuse rhythm switching.',
                color: '#ea580c',
                badge: 'C-Tier'
            };
        } else if (totalScore < 20) {
            archetype = {
                title: language === 'zh' ? '敏銳吸收者 (待強化輸出閉環)' : 'Keen Synthesizer (Lacks Output Loop)',
                desc: language === 'zh'
                    ? '您有良好的思維與理解力，但在「3:7 輸出倒逼輸入」與「費曼白話教學」上仍有顯著提升空間，跨越輸出門檻即可爆發。'
                    : 'Strong comprehension and mindset, but requires deliberate output loops and the Feynman technique to compound gains.',
                color: '#0284c7',
                badge: 'B-Tier'
            };
        } else if (totalScore < 25) {
            archetype = {
                title: language === 'zh' ? '高階系統思考者 (近全能)' : 'Advanced Systems Thinker',
                desc: language === 'zh'
                    ? '您在多數維度上表現卓越，能自覺運用底層邏輯與心智模型解決難題，持續優化個人外部第二大腦資產即可邁向大師之巔。'
                    : 'Exceptional cross-disciplinary acumen and systems thinking, nearing holistic mastery.',
                color: '#8b5cf6',
                badge: 'A-Tier'
            };
        }

        // Recommend Books based on lowest dimension
        const sortedDims = Object.entries(dimScores).sort((a, b) => a[1] - b[1]);
        const weakestDimId = sortedDims[0][0];
        const weakestDimObj = LEARNING_DIMENSIONS.find(d => d.id === weakestDimId) || LEARNING_DIMENSIONS[0];
        const recommendedBooks = (weakestDimObj.bookCodes || [])
            .map(code => allBooks.find(b => b.code === code))
            .filter(Boolean)
            .slice(0, 3);

        return {
            totalScore,
            maxScore: LEARNING_DIAGNOSTICS_QUESTIONS.length * 4,
            archetype,
            weakestDimObj,
            recommendedBooks,
            dimScores
        };
    }, [diagnosticSubmitted, answers, language, allBooks]);

    const handleAnswerSelect = (questionId, optionIndex) => {
        setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
    };

    const handleDiagnosticSubmit = () => {
        if (Object.keys(answers).length < LEARNING_DIAGNOSTICS_QUESTIONS.length) {
            alert(language === 'zh'
                ? `請回答全部 ${LEARNING_DIAGNOSTICS_QUESTIONS.length} 道評測題目以獲取高精確診斷報告！`
                : `Please complete all ${LEARNING_DIAGNOSTICS_QUESTIONS.length} questions for accurate diagnostics!`);
            return;
        }
        setDiagnosticSubmitted(true);
        if (addExp) {
            addExp(50, language === 'zh' ? '完成 7 維個人認知成熟度全景體檢' : 'Completed 7-D Cognitive Diagnostic');
        }
    };

    const handleResetDiagnostic = () => {
        setAnswers({});
        setDiagnosticSubmitted(false);
    };

    const scrollToSection = (tabId) => {
        setActiveTab(tabId);
        if (contentRef.current) {
            contentRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const DimensionIcon = ICON_MAP[activeDimension.icon] || Brain;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-gradient)' }}>
            <GlobalHeader />

            <div style={{ display: 'flex', flex: 1 }}>
                {/* Sidebar integration */}
                <Sidebar
                    books={allBooks}
                    filters={{ search: '', tags: [], playlist: '' }}
                    onFiltersChange={() => {}}
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                {/* Main Content Area */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, paddingBottom: '90px' }}>

                    {/* Hero Presentation Banner */}
                    <div style={{ maxWidth: '1280px', width: '100%', margin: '0 auto', padding: '32px 32px 16px 32px' }}>
                        <div style={{
                            background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 45%, #064e3b 100%)',
                            borderRadius: '24px',
                            padding: '40px 36px',
                            color: 'white',
                            boxShadow: '0 20px 40px rgba(15, 23, 42, 0.25)',
                            position: 'relative',
                            overflow: 'hidden',
                            border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}>
                            {/* Background glowing orbs */}
                            <div style={{
                                position: 'absolute', top: '-60px', right: '-40px',
                                width: '280px', height: '280px', borderRadius: '50%',
                                background: 'radial-gradient(circle, rgba(139, 92, 246, 0.35) 0%, transparent 70%)',
                                filter: 'blur(30px)', pointerEvents: 'none'
                            }} />
                            <div style={{
                                position: 'absolute', bottom: '-40px', left: '10%',
                                width: '220px', height: '220px', borderRadius: '50%',
                                background: 'radial-gradient(circle, rgba(16, 185, 129, 0.25) 0%, transparent 70%)',
                                filter: 'blur(30px)', pointerEvents: 'none'
                            }} />

                            <div style={{ position: 'relative', zIndex: 1, maxWidth: '920px' }}>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '20px', background: 'rgba(255, 255, 255, 0.12)', backdropFilter: 'blur(8px)', marginBottom: '16px' }}>
                                    <Sparkles size={16} color="#c4b5fd" />
                                    <span style={{ fontSize: '12px', fontWeight: '800', letterSpacing: '0.08em', color: '#e0e7ff', textTransform: 'uppercase' }}>
                                        THE SCIENCE OF LEARNING & COGNITIVE ARCHITECTURE v2.0
                                    </span>
                                </div>

                                <h1 style={{ fontSize: '32px', fontWeight: '900', lineHeight: 1.25, letterSpacing: '-0.02em', marginBottom: '14px', color: '#ffffff' }}>
                                    {language === 'zh'
                                        ? '學習科學與認知底層邏輯全景框架系統'
                                        : 'The Science of Learning & Cognitive Framework System'}
                                </h1>

                                <p style={{ fontSize: '15px', color: '#cbd5e1', lineHeight: 1.65, marginBottom: '28px' }}>
                                    {language === 'zh'
                                        ? '從大腦神經可塑性、記憶提取編碼、刻意練習心態，到蒙格多元思維模型與 3:7 輸學合一閉環。穿透 597 本館藏經典，淬煉出頂級學者與高階決策者的終身認知進化底層邏輯。'
                                        : 'Deconstruct neuroplasticity, retrieval mechanics, growth mindset, mental model latticework, and closed-loop mastery from 597 curated masterworks.'}
                                </p>

                                {/* Metrics pill strip */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '28px' }}>
                                    <div style={{ background: 'rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '10px 18px', border: '1px solid rgba(255, 255, 255, 0.12)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <Brain size={18} color="#a78bfa" />
                                        <div>
                                            <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: '600' }}>{language === 'zh' ? '核心科學維度' : 'Core Dimensions'}</div>
                                            <div style={{ fontSize: '16px', fontWeight: '800', color: 'white' }}>6 大領域</div>
                                        </div>
                                    </div>
                                    <div style={{ background: 'rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '10px 18px', border: '1px solid rgba(255, 255, 255, 0.12)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <CompassIcon size={18} color="#4ade80" />
                                        <div>
                                            <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: '600' }}>{language === 'zh' ? '經典心智模型' : 'Mental Models'}</div>
                                            <div style={{ fontSize: '16px', fontWeight: '800', color: 'white' }}>24+ 框架</div>
                                        </div>
                                    </div>
                                    <div style={{ background: 'rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '10px 18px', border: '1px solid rgba(255, 255, 255, 0.12)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <BarChart3 size={18} color="#38bdf8" />
                                        <div>
                                            <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: '600' }}>{language === 'zh' ? '視覺圖解組件' : 'Visual Infographs'}</div>
                                            <div style={{ fontSize: '16px', fontWeight: '800', color: 'white' }}>17+ 互動圖解</div>
                                        </div>
                                    </div>
                                    <div style={{ background: 'rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '10px 18px', border: '1px solid rgba(255, 255, 255, 0.12)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <Shield size={18} color="#f43f5e" />
                                        <div>
                                            <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: '600' }}>{language === 'zh' ? '認知偏誤防禦' : 'Bias Codex'}</div>
                                            <div style={{ fontSize: '16px', fontWeight: '800', color: 'white' }}>12 大偏誤圖鑑</div>
                                        </div>
                                    </div>
                                    <div style={{ background: 'rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '10px 18px', border: '1px solid rgba(255, 255, 255, 0.12)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <Target size={18} color="#fb923c" />
                                        <div>
                                            <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: '600' }}>{language === 'zh' ? '輸學閉環黃金律' : 'Closed-Loop Ratio'}</div>
                                            <div style={{ fontSize: '16px', fontWeight: '800', color: 'white' }}>3:7 產出律</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Section Navigation Tabs */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                    <button
                                        onClick={() => scrollToSection('dimensions')}
                                        style={{
                                            padding: '10px 20px', borderRadius: '12px', fontSize: '13px', fontWeight: '750',
                                            cursor: 'pointer', border: 'none', transition: 'all 0.18s ease',
                                            background: activeTab === 'dimensions' ? '#ffffff' : 'rgba(255, 255, 255, 0.15)',
                                            color: activeTab === 'dimensions' ? '#0f172a' : '#ffffff',
                                            boxShadow: activeTab === 'dimensions' ? '0 4px 12px rgba(0,0,0,0.15)' : 'none'
                                        }}
                                    >
                                        🔬 {language === 'zh' ? '6 大核心認知維度' : '6 Core Dimensions'}
                                    </button>
                                    <button
                                        onClick={() => scrollToSection('models')}
                                        style={{
                                            padding: '10px 20px', borderRadius: '12px', fontSize: '13px', fontWeight: '750',
                                            cursor: 'pointer', border: 'none', transition: 'all 0.18s ease',
                                            background: activeTab === 'models' ? '#ffffff' : 'rgba(255, 255, 255, 0.15)',
                                            color: activeTab === 'models' ? '#0f172a' : '#ffffff',
                                            boxShadow: activeTab === 'models' ? '0 4px 12px rgba(0,0,0,0.15)' : 'none'
                                        }}
                                    >
                                        🧭 {language === 'zh' ? '24 大心智模型速查' : '24 Mental Models'}
                                    </button>
                                    <button
                                        onClick={() => scrollToSection('biases')}
                                        style={{
                                            padding: '10px 20px', borderRadius: '12px', fontSize: '13px', fontWeight: '750',
                                            cursor: 'pointer', border: 'none', transition: 'all 0.18s ease',
                                            background: activeTab === 'biases' ? '#ffffff' : 'rgba(255, 255, 255, 0.15)',
                                            color: activeTab === 'biases' ? '#0f172a' : '#ffffff',
                                            boxShadow: activeTab === 'biases' ? '0 4px 12px rgba(0,0,0,0.15)' : 'none'
                                        }}
                                    >
                                        🧠 {language === 'zh' ? '12 大認知偏誤圖鑑' : 'Cognitive Bias Codex'}
                                    </button>
                                    <button
                                        onClick={() => scrollToSection('diagnostic')}
                                        style={{
                                            padding: '10px 20px', borderRadius: '12px', fontSize: '13px', fontWeight: '750',
                                            cursor: 'pointer', border: 'none', transition: 'all 0.18s ease',
                                            background: activeTab === 'diagnostic' ? '#ffffff' : 'rgba(255, 255, 255, 0.15)',
                                            color: activeTab === 'diagnostic' ? '#0f172a' : '#ffffff',
                                            boxShadow: activeTab === 'diagnostic' ? '0 4px 12px rgba(0,0,0,0.15)' : 'none'
                                        }}
                                    >
                                        📊 {language === 'zh' ? '7 維認知成熟度體檢' : 'Cognitive Diagnostics'}
                                    </button>
                                    <button
                                        onClick={() => scrollToSection('closed_loop')}
                                        style={{
                                            padding: '10px 20px', borderRadius: '12px', fontSize: '13px', fontWeight: '750',
                                            cursor: 'pointer', border: 'none', transition: 'all 0.18s ease',
                                            background: activeTab === 'closed_loop' ? '#ffffff' : 'rgba(255, 255, 255, 0.15)',
                                            color: activeTab === 'closed_loop' ? '#0f172a' : '#ffffff',
                                            boxShadow: activeTab === 'closed_loop' ? '0 4px 12px rgba(0,0,0,0.15)' : 'none'
                                        }}
                                    >
                                        🔄 {language === 'zh' ? '3:7 輸學合一實戰實驗室' : 'Closed-Loop Labs'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sub-container for Detailed Content */}
                    <div ref={contentRef} style={{ maxWidth: '1280px', width: '100%', margin: '0 auto', padding: '16px 32px' }}>
                        
                        {/* TAB 1: 6 CORE DIMENSIONS */}
                        {activeTab === 'dimensions' && (
                            <div className="reading-prose">
                                {/* Dimension Selector Pills */}
                                <div
                                    className="horizontal-scroll-container"
                                    style={{
                                        display: 'flex',
                                        gap: '10px',
                                        marginBottom: '24px',
                                        paddingBottom: '8px',
                                        overflowX: 'auto',
                                        WebkitOverflowScrolling: 'touch'
                                    }}
                                >
                                    {LEARNING_DIMENSIONS.map((dim) => {
                                        const isSelected = dim.id === selectedDimId;
                                        const IconComponent = ICON_MAP[dim.icon] || Brain;
                                        return (
                                            <button
                                                key={dim.id}
                                                onClick={() => {
                                                    setSelectedDimId(dim.id);
                                                    setSearchQuery('');
                                                }}
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '10px',
                                                    padding: '12px 14px',
                                                    borderRadius: '16px',
                                                    border: isSelected ? `2px solid ${dim.color}` : '1px solid var(--border-light)',
                                                    background: isSelected ? 'var(--card-bg)' : 'var(--card-bg)',
                                                    cursor: 'pointer',
                                                    textAlign: 'left',
                                                    flexShrink: 0,
                                                    minWidth: '175px',
                                                    boxShadow: isSelected ? `0 6px 18px ${dim.color}25` : '0 2px 6px rgba(0,0,0,0.02)',
                                                    transform: isSelected ? 'translateY(-2px)' : 'none',
                                                    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                                                }}
                                            >
                                                <div style={{
                                                    width: '36px',
                                                    height: '36px',
                                                    borderRadius: '10px',
                                                    background: isSelected ? dim.gradient : dim.accentBg,
                                                    color: isSelected ? 'white' : dim.color,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    flexShrink: 0
                                                }}>
                                                    <IconComponent size={18} />
                                                </div>
                                                <div style={{ minWidth: 0, flex: 1 }}>
                                                    <div style={{ fontSize: '10px', fontWeight: '800', color: dim.color, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                                                        {dim.code} · {dim.tag}
                                                    </div>
                                                    <div style={{ fontSize: '13px', fontWeight: '800', color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        {dim.title[language]}
                                                    </div>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Dimension Focus Card */}
                                <div style={{
                                    background: 'var(--card-bg)',
                                    borderRadius: '24px',
                                    padding: 'clamp(18px, 4vw, 36px)',
                                    border: `1px solid ${activeDimension.borderColor}`,
                                    boxShadow: '0 8px 30px rgba(0,0,0,0.04)',
                                    marginBottom: '32px'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                            <div style={{
                                                width: '56px',
                                                height: '56px',
                                                borderRadius: '16px',
                                                background: activeDimension.gradient,
                                                color: 'white',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                boxShadow: `0 8px 16px ${activeDimension.color}35`
                                            }}>
                                                <DimensionIcon size={28} />
                                            </div>
                                            <div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <span style={{ fontSize: '12px', fontWeight: '800', color: activeDimension.color, background: activeDimension.accentBg, padding: '3px 8px', borderRadius: '6px' }}>
                                                        {activeDimension.code}
                                                    </span>
                                                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600' }}>
                                                        {activeDimension.tag}
                                                    </span>
                                                </div>
                                                <h2 style={{ fontSize: '24px', fontWeight: '900', color: 'var(--text)', marginTop: '4px' }}>
                                                    {activeDimension.title[language]}
                                                </h2>
                                                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                                                    {activeDimension.subtitle[language]}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Quantitative Law / Scientific Formula Pill */}
                                    {activeDimension.scientificFormula && (
                                        <div style={{
                                            background: '#f8fafc',
                                            borderRadius: '12px',
                                            padding: '10px 18px',
                                            border: '1px dashed #cbd5e1',
                                            marginBottom: '20px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px'
                                        }}>
                                            <span style={{ fontSize: '13px', fontWeight: '900', color: activeDimension.color }}>
                                                📐 量化科學方程：
                                            </span>
                                            <code style={{ fontSize: '12px', fontFamily: 'monospace', color: '#1e293b', fontWeight: '750' }}>
                                                {activeDimension.scientificFormula}
                                            </code>
                                        </div>
                                    )}

                                    {/* Core Concept Banner */}
                                    <div style={{
                                        background: activeDimension.accentBg,
                                        borderRadius: '14px',
                                        padding: '18px 24px',
                                        borderLeft: `5px solid ${activeDimension.color}`,
                                        marginBottom: '32px'
                                    }}>
                                        <div style={{ fontSize: '12px', fontWeight: '800', color: activeDimension.color, textTransform: 'uppercase', marginBottom: '4px', letterSpacing: '0.04em' }}>
                                            💡 {language === 'zh' ? '底層本質與核心洞見' : 'Core Philosophical Insight'}
                                        </div>
                                        <p style={{ fontSize: '15px', color: 'var(--text)', lineHeight: 1.7, fontWeight: '500', margin: 0 }}>
                                            {activeDimension.coreConcept[language]}
                                        </p>
                                    </div>

                                    {/* Dynamic Pedagogical Visual Diagram based on Dimension */}
                                    {activeDimension.id === 'neuroscience' && (
                                        <>
                                            <BrainModesDiagram language={language} />
                                            <UltradianRhythmDiagram language={language} />
                                        </>
                                    )}
                                    {activeDimension.id === 'memory' && (
                                        <>
                                            <EbbinghausCurveChart language={language} />
                                            <RetrievalPracticeComparisonChart language={language} />
                                            <LeitnerBoxDiagram language={language} />
                                        </>
                                    )}
                                    {activeDimension.id === 'mindset' && (
                                        <>
                                            <FlowStateMatrixChart language={language} />
                                            <HabitLoopDiagram language={language} />
                                            <CompoundingKnowledgeChart language={language} />
                                        </>
                                    )}
                                    {activeDimension.id === 'mental_models' && (
                                        <>
                                            <FirstPrinciplesFlowDiagram language={language} />
                                            <MungerLatticeworkDiagram language={language} />
                                        </>
                                    )}
                                    {activeDimension.id === 'underlying_logic' && (
                                        <>
                                            <CognitiveLoadDiagram language={language} />
                                            <SystemDynamicsLoopDiagram language={language} />
                                        </>
                                    )}
                                    {activeDimension.id === 'action_systems' && (
                                        <>
                                            <FeynmanFourStepInfograph language={language} />
                                            <SQ3RReadingDiagram language={language} />
                                            <CodeSecondBrainDiagram language={language} />
                                            <LearningPyramidDiagram language={language} />
                                        </>
                                    )}

                                    {/* 3 Column Deep Dive Grid: Mechanisms, Traps, Action Protocols */}
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginBottom: '32px' }}>
                                        {/* 1. Biological & Cognitive Mechanisms */}
                                        <div style={{ background: '#f8fafc', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                                                <Cpu size={18} color={activeDimension.color} />
                                                <h3 style={{ fontSize: '15px', fontWeight: '800', color: 'var(--text)', margin: 0 }}>
                                                    {language === 'zh' ? '生物神經與認知運作機制' : 'Biological & Cognitive Mechanisms'}
                                                </h3>
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                                {activeDimension.mechanisms.map((mech, idx) => (
                                                    <div key={idx} style={{ background: 'white', padding: '14px', borderRadius: '12px', border: '1px solid #edf2f7' }}>
                                                        <div style={{ fontSize: '13px', fontWeight: '800', color: activeDimension.color, marginBottom: '4px' }}>
                                                            {idx + 1}. {mech.name[language]}
                                                        </div>
                                                        <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                                            {mech.desc[language]}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* 2. Traps & Countermeasures */}
                                        <div style={{ background: '#fdfaf9', borderRadius: '16px', padding: '20px', border: '1px solid #fed7aa' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                                                <AlertTriangle size={18} color="#ea580c" />
                                                <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#9a3412', margin: 0 }}>
                                                    {language === 'zh' ? '典型思維誤區與科學破局' : 'Cognitive Traps & Solutions'}
                                                </h3>
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                                {activeDimension.traps.map((tr, idx) => (
                                                    <div key={idx} style={{ background: 'white', padding: '14px', borderRadius: '12px', border: '1px solid #ffedd5' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '800', color: '#c2410c', marginBottom: '6px' }}>
                                                            <span>❌ 誤區：</span>
                                                            <span>{tr.trap[language]}</span>
                                                        </div>
                                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize: '12px', color: '#166534', background: '#f0fdf4', padding: '8px 10px', borderRadius: '8px', lineHeight: 1.5 }}>
                                                            <span style={{ fontWeight: '800' }}>✅ 破局：</span>
                                                            <span>{tr.solution[language]}</span>
                                                        </div>
                                                    </div>
                                                ))}

                                                {/* Action Protocols with Interactive Checkbox */}
                                                <div style={{ marginTop: '8px', paddingTop: '16px', borderTop: '1px dashed #fed7aa' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                            <Target size={16} color="#059669" />
                                                            <span style={{ fontSize: '14px', fontWeight: '800', color: '#065f46' }}>
                                                                {language === 'zh' ? '行動實踐協議清單' : 'Action Protocols'}
                                                            </span>
                                                        </div>
                                                        <span style={{ fontSize: '11px', color: '#059669', fontWeight: '700' }}>
                                                            {language === 'zh' ? '點擊打卡實踐' : 'Click to track'}
                                                        </span>
                                                    </div>
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                                        {activeDimension.actionProtocols.map((act, idx) => {
                                                            const protocolKey = `${activeDimension.id}_${idx}`;
                                                            const isDone = !!completedProtocols[protocolKey];
                                                            return (
                                                                <div
                                                                    key={idx}
                                                                    onClick={() => toggleProtocol(protocolKey)}
                                                                    style={{
                                                                        background: isDone ? '#d1fae5' : '#ecfdf5',
                                                                        padding: '12px 14px',
                                                                        borderRadius: '12px',
                                                                        border: isDone ? '1.5px solid #10b981' : '1px solid #a7f3d0',
                                                                        cursor: 'pointer',
                                                                        transition: 'all 0.18s ease',
                                                                        display: 'flex',
                                                                        gap: '10px',
                                                                        alignItems: 'flex-start'
                                                                    }}
                                                                >
                                                                    <div style={{ marginTop: '2px', color: isDone ? '#059669' : '#10b981', flexShrink: 0 }}>
                                                                        {isDone ? <CheckSquare size={17} /> : <Square size={17} />}
                                                                    </div>
                                                                    <div style={{ flex: 1 }}>
                                                                        <div style={{
                                                                            fontSize: '13px',
                                                                            fontWeight: '800',
                                                                            color: isDone ? '#065f46' : '#047857',
                                                                            marginBottom: '3px',
                                                                            textDecoration: isDone ? 'line-through' : 'none',
                                                                            opacity: isDone ? 0.85 : 1
                                                                        }}>
                                                                            {act.title[language]}
                                                                        </div>
                                                                        <div style={{ fontSize: '12px', color: '#064e3b', lineHeight: 1.5 }}>
                                                                            {act.step[language]}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Curated Library Section for Active Dimension */}
                                    <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '28px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
                                            <div>
                                                <h3 style={{ fontSize: '18px', fontWeight: '850', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                                                    <BookOpen size={20} color={activeDimension.color} />
                                                    <span>{language === 'zh' ? '維度精選經典館藏' : 'Curated Library'} ({curatedBooksForActiveDim.length} 本原著經典)</span>
                                                </h3>
                                                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                                                    {language === 'zh'
                                                        ? '點擊任一書籍卡片，可直接跳轉至本站完整深度導讀與 YouTube 影音精華'
                                                        : 'Click any book card to access the full in-depth summary and video'}
                                                </p>
                                            </div>

                                            {/* Search Filter input */}
                                            <div style={{ position: 'relative', width: '280px' }}>
                                                <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                                <input
                                                    type="text"
                                                    value={searchQuery}
                                                    onChange={(e) => setSearchQuery(e.target.value)}
                                                    placeholder={language === 'zh' ? '在當前維度書單中搜尋...' : 'Search within dimension...'}
                                                    style={{
                                                        width: '100%', padding: '8px 12px 8px 34px', borderRadius: '10px',
                                                        border: '1px solid var(--border)', fontSize: '12px', outline: 'none',
                                                        background: '#f8fafc'
                                                    }}
                                                />
                                                {searchQuery && (
                                                    <button
                                                        onClick={() => setSearchQuery('')}
                                                        style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }}
                                                    >
                                                        <X size={12} color="#94a3b8" />
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        {/* Book Cards Grid */}
                                        {loadingBooks ? (
                                            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                                                {language === 'zh' ? '正在載入學習科學經典館藏...' : 'Loading curated library...'}
                                            </div>
                                        ) : filteredCuratedBooks.length === 0 ? (
                                            <div style={{ padding: '30px', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', color: 'var(--text-muted)' }}>
                                                {language === 'zh' ? '查無匹配書籍' : 'No books matching search'}
                                            </div>
                                        ) : (
                                            <div style={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                                                gap: '16px'
                                            }}>
                                                {filteredCuratedBooks.map((book) => (
                                                    <div
                                                        key={book.id}
                                                        onClick={() => navigate(`/book/${book.id}`)}
                                                        style={{
                                                            background: 'white',
                                                            borderRadius: '14px',
                                                            border: '1px solid var(--border-light)',
                                                            overflow: 'hidden',
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                            cursor: 'pointer',
                                                            transition: 'all 0.2s ease',
                                                            boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                                                        }}
                                                        onMouseEnter={e => {
                                                            e.currentTarget.style.transform = 'translateY(-4px)';
                                                            e.currentTarget.style.boxShadow = `0 12px 24px ${activeDimension.color}20`;
                                                            e.currentTarget.style.borderColor = activeDimension.color;
                                                        }}
                                                        onMouseLeave={e => {
                                                            e.currentTarget.style.transform = 'none';
                                                            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.03)';
                                                            e.currentTarget.style.borderColor = 'var(--border-light)';
                                                        }}
                                                    >
                                                        {/* Cover Banner */}
                                                        <div style={{ position: 'relative', height: '140px', background: '#1e293b', overflow: 'hidden' }}>
                                                            <img
                                                                src={book.cover_url || `https://img.youtube.com/vi/${book.video_id}/hqdefault.jpg`}
                                                                alt={book.title_cn}
                                                                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }}
                                                                onError={(e) => {
                                                                    e.target.src = 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=400&auto=format&fit=crop';
                                                                }}
                                                            />
                                                            <div style={{
                                                                position: 'absolute', top: '10px', left: '10px',
                                                                background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
                                                                color: 'white', fontSize: '10px', fontWeight: '800',
                                                                padding: '3px 8px', borderRadius: '6px'
                                                            }}>
                                                                {book.code}
                                                            </div>
                                                            <div style={{
                                                                position: 'absolute', bottom: '10px', right: '10px',
                                                                background: activeDimension.color, color: 'white',
                                                                fontSize: '10px', fontWeight: '750', padding: '3px 8px',
                                                                borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '4px'
                                                            }}>
                                                                <span>導讀詳情</span>
                                                                <ArrowUpRight size={12} />
                                                            </div>
                                                        </div>

                                                        {/* Content Info */}
                                                        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                                                            <h4 style={{
                                                                fontSize: '15px', fontWeight: '800', color: 'var(--text)',
                                                                margin: '0 0 4px 0', lineHeight: 1.35,
                                                                display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
                                                            }}>
                                                                {book.title_cn}
                                                            </h4>
                                                            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: '500' }}>
                                                                {book.author} {book.title_en ? `· ${book.title_en}` : ''}
                                                            </div>
                                                            <p style={{
                                                                fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5,
                                                                margin: '0 0 12px 0', flex: 1,
                                                                display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden'
                                                            }}>
                                                                {book.description || '本書深度探討學習認知科學與心智模型...'}
                                                            </p>

                                                            {/* Tags */}
                                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: 'auto' }}>
                                                                {(book.tags || []).slice(0, 3).map((tag, tIdx) => (
                                                                    <span key={tIdx} style={{
                                                                        fontSize: '10px', background: '#f1f5f9', color: '#475569',
                                                                        padding: '2px 6px', borderRadius: '4px', fontWeight: '600'
                                                                    }}>
                                                                        #{tag}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Section: 6 Dimensions Master Comparative Matrix Table */}
                                <div style={{
                                    background: 'white',
                                    borderRadius: '20px',
                                    padding: '28px',
                                    border: '1px solid var(--border-light)',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                                    marginBottom: '32px'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
                                        <div>
                                            <h3 style={{ fontSize: '18px', fontWeight: '900', color: 'var(--text)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span>📊</span>
                                                <span>{language === 'zh' ? '六大認知維度全景對照與科學破局矩陣表' : '6 Cognitive Dimensions Comparative Matrix'}</span>
                                            </h3>
                                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>
                                                {language === 'zh' ? '點擊任一維度列，可直接聚焦切換至該維度專題與推薦書單' : 'Click any row to switch focus to that dimension'}
                                            </p>
                                        </div>
                                        <span style={{ fontSize: '11px', color: '#166534', background: '#dcfce7', padding: '4px 10px', borderRadius: '8px', fontWeight: '800' }}>
                                            EVIDENCE-BASED MATRIX
                                        </span>
                                    </div>

                                    <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                                        <table style={{ width: '100%', minWidth: '800px', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'left' }}>
                                            <thead>
                                                <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                                                    <th style={{ padding: '12px 14px', fontWeight: '800', color: '#334155' }}>維度體系</th>
                                                    <th style={{ padding: '12px 14px', fontWeight: '800', color: '#334155' }}>關鍵腦區 / 組織</th>
                                                    <th style={{ padding: '12px 14px', fontWeight: '800', color: '#334155' }}>底層物理機制</th>
                                                    <th style={{ padding: '12px 14px', fontWeight: '800', color: '#dc2626' }}>典型自欺陷阱</th>
                                                    <th style={{ padding: '12px 14px', fontWeight: '800', color: '#16a34a' }}>科學破局利器</th>
                                                    <th style={{ padding: '12px 14px', fontWeight: '800', color: '#0284c7' }}>代表心智模型</th>
                                                    <th style={{ padding: '12px 14px', fontWeight: '800', color: '#7c3aed' }}>轉化倍率</th>
                                                    <th style={{ padding: '12px 14px', fontWeight: '800', color: '#334155' }}>代表經典</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {LEARNING_COMPARISON_MATRIX.map((row, rIdx) => {
                                                    const isCurr = row.id === selectedDimId;
                                                    return (
                                                        <tr
                                                            key={row.id}
                                                            onClick={() => {
                                                                setSelectedDimId(row.id);
                                                                if (contentRef.current) {
                                                                    contentRef.current.scrollIntoView({ behavior: 'smooth' });
                                                                }
                                                            }}
                                                            style={{
                                                                borderBottom: '1px solid #f1f5f9',
                                                                background: isCurr ? '#f0fdf4' : (rIdx % 2 === 0 ? 'white' : '#fcfcfc'),
                                                                cursor: 'pointer',
                                                                transition: 'background 0.15s ease'
                                                            }}
                                                            onMouseEnter={e => { if (!isCurr) e.currentTarget.style.background = '#f8fafc'; }}
                                                            onMouseLeave={e => { if (!isCurr) e.currentTarget.style.background = rIdx % 2 === 0 ? 'white' : '#fcfcfc'; }}
                                                        >
                                                            <td style={{ padding: '12px 14px', fontWeight: '850', color: isCurr ? '#15803d' : '#1e293b' }}>
                                                                {row.name[language]}
                                                            </td>
                                                            <td style={{ padding: '12px 14px', color: '#64748b', fontSize: '11px' }}>
                                                                {row.organ[language]}
                                                            </td>
                                                            <td style={{ padding: '12px 14px', color: '#334155' }}>
                                                                {row.mechanism[language]}
                                                            </td>
                                                            <td style={{ padding: '12px 14px', color: '#b91c1c', fontWeight: '600' }}>
                                                                ❌ {row.trap[language]}
                                                            </td>
                                                            <td style={{ padding: '12px 14px', color: '#15803d', fontWeight: '600' }}>
                                                                ✅ {row.breakthrough[language]}
                                                            </td>
                                                            <td style={{ padding: '12px 14px', color: '#0369a1', fontWeight: '700' }}>
                                                                {row.mentalModel[language]}
                                                            </td>
                                                            <td style={{ padding: '12px 14px', fontWeight: '900', color: '#7c3aed' }}>
                                                                {row.multiplier}
                                                            </td>
                                                            <td style={{ padding: '12px 14px', color: '#475569', fontWeight: '750' }}>
                                                                {row.seminalBook}
                                                            </td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAB 2: MENTAL MODELS LIBRARY */}
                        {activeTab === 'models' && (
                            <div>
                                <div style={{
                                    background: 'white', borderRadius: '20px', padding: '28px',
                                    border: '1px solid var(--border-light)', marginBottom: '24px'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
                                        <div>
                                            <h2 style={{ fontSize: '22px', fontWeight: '900', color: 'var(--text)', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <CompassIcon size={24} color="#16a34a" />
                                                <span>{language === 'zh' ? '經典心智模型速查庫' : 'Mental Models Latticework'} (24 大模型與破局公理)</span>
                                            </h2>
                                            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                                                {language === 'zh'
                                                    ? '查理·蒙格推崇的跨學科思維格柵，將複雜世界歸納為簡明、可複用的思考公理。'
                                                    : 'Charlie Munger\'s latticework of mental models to perceive reality without distortions.'}
                                            </p>
                                        </div>

                                        {/* Category filter buttons */}
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                            {['all', '輸出閉環', '記憶編碼', '腦科學', '心態修煉', '底層邏輯', '學習哲學'].map((cat) => (
                                                <button
                                                    key={cat}
                                                    onClick={() => setSelectedModelCategory(cat)}
                                                    style={{
                                                        padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '700',
                                                        border: selectedModelCategory === cat ? '1px solid #16a34a' : '1px solid var(--border-light)',
                                                        background: selectedModelCategory === cat ? '#f0fdf4' : 'white',
                                                        color: selectedModelCategory === cat ? '#166534' : 'var(--text-secondary)',
                                                        cursor: 'pointer', transition: 'all 0.15s ease'
                                                    }}
                                                >
                                                    {cat === 'all' ? (language === 'zh' ? '全部類別' : 'All') : cat}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Models Grid */}
                                    <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
                                        gap: '20px'
                                    }}>
                                        {filteredMentalModels.map((model) => {
                                            const ModelIcon = ICON_MAP[model.icon] || CompassIcon;
                                            return (
                                                <div
                                                    key={model.id}
                                                    style={{
                                                        background: '#f8fafc',
                                                        borderRadius: '16px',
                                                        padding: '22px',
                                                        border: '1px solid #e2e8f0',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        transition: 'all 0.2s ease',
                                                        position: 'relative'
                                                    }}
                                                    onMouseEnter={e => {
                                                        e.currentTarget.style.transform = 'translateY(-3px)';
                                                        e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.06)';
                                                        e.currentTarget.style.borderColor = '#86efac';
                                                    }}
                                                    onMouseLeave={e => {
                                                        e.currentTarget.style.transform = 'none';
                                                        e.currentTarget.style.boxShadow = 'none';
                                                        e.currentTarget.style.borderColor = '#e2e8f0';
                                                    }}
                                                >
                                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                            <div style={{
                                                                width: '40px', height: '40px', borderRadius: '10px',
                                                                background: '#dcfce7', color: '#15803d',
                                                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                                                            }}>
                                                                <ModelIcon size={20} />
                                                            </div>
                                                            <div>
                                                                <h4 style={{ fontSize: '15px', fontWeight: '850', color: 'var(--text)', margin: 0 }}>
                                                                    {model.name[language]}
                                                                </h4>
                                                                <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600' }}>
                                                                    {model.category}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                            <span style={{ fontSize: '11px', fontWeight: '800', color: '#166534', background: '#bbf7d0', padding: '3px 8px', borderRadius: '6px' }}>
                                                                {model.tag}
                                                            </span>
                                                            <button
                                                                onClick={() => handleCopyModelFormula(model)}
                                                                title={language === 'zh' ? '複製心智模型心法與公式' : 'Copy mental model formula'}
                                                                style={{
                                                                    background: copiedModelId === model.id ? '#dcfce7' : 'white',
                                                                    border: '1px solid #cbd5e1',
                                                                    borderRadius: '6px',
                                                                    padding: '4px 7px',
                                                                    cursor: 'pointer',
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    gap: '4px',
                                                                    fontSize: '11px',
                                                                    fontWeight: '700',
                                                                    color: copiedModelId === model.id ? '#15803d' : 'var(--text-secondary)',
                                                                    transition: 'all 0.15s ease'
                                                                }}
                                                            >
                                                                {copiedModelId === model.id ? <Check size={12} /> : <Copy size={12} />}
                                                                <span>{copiedModelId === model.id ? (language === 'zh' ? '已複製' : 'Copied') : (language === 'zh' ? '複製' : 'Copy')}</span>
                                                            </button>
                                                        </div>
                                                    </div>

                                                    {/* Action Formula */}
                                                    <div style={{
                                                        background: 'white',
                                                        padding: '10px 12px',
                                                        borderRadius: '10px',
                                                        fontSize: '11px',
                                                        fontWeight: '750',
                                                        color: '#0369a1',
                                                        border: '1px solid #e0f2fe',
                                                        marginBottom: '12px',
                                                        lineHeight: 1.4
                                                    }}>
                                                        ⚡ {model.formula}
                                                    </div>

                                                    {/* Description */}
                                                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 12px 0' }}>
                                                        {model.description[language]}
                                                    </p>

                                                    {/* Deep Principles */}
                                                    {model.deepPrinciples && (
                                                        <div style={{ background: '#f1f5f9', borderRadius: '8px', padding: '10px 12px', marginBottom: '12px' }}>
                                                            <div style={{ fontSize: '11px', fontWeight: '800', color: '#334155', marginBottom: '4px' }}>
                                                                🔬 深層底層因果：
                                                            </div>
                                                            <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '11px', color: '#475569', lineHeight: 1.5 }}>
                                                                {model.deepPrinciples.map((dp, dpIdx) => (
                                                                    <li key={dpIdx}>{dp}</li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    )}

                                                    {/* Real Application & Anti-pattern */}
                                                    <div style={{ fontSize: '11px', color: '#64748b', lineHeight: 1.5, marginBottom: '14px' }}>
                                                        {model.applicationScenario && (
                                                            <div style={{ marginBottom: '4px' }}>
                                                                <strong style={{ color: '#047857' }}>🎯 實戰場景：</strong>{model.applicationScenario}
                                                            </div>
                                                        )}
                                                        {model.antiPattern && (
                                                            <div>
                                                                <strong style={{ color: '#b91c1c' }}>⚠️ 反面盲點：</strong>{model.antiPattern}
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Source Book Reference */}
                                                    <div style={{
                                                        marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid #e2e8f0',
                                                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                                        fontSize: '11px', color: 'var(--text-muted)'
                                                    }}>
                                                        <span>📚 推薦源典：</span>
                                                        <span style={{ fontWeight: '750', color: 'var(--text)' }}>
                                                            {renderBookSourceLink(model.sourceBook)}
                                                        </span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAB 3: 12 COGNITIVE BIAS CODEX & ANTIDOTE MATRIX */}
                        {activeTab === 'biases' && (
                            <div style={{ background: 'white', borderRadius: '20px', padding: '32px', border: '1px solid var(--border-light)' }}>
                                <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
                                    <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                                        <div style={{ display: 'inline-flex', padding: '12px', borderRadius: '18px', background: '#ffe4e6', color: '#e11d48', marginBottom: '12px' }}>
                                            <Shield size={28} />
                                        </div>
                                        <h2 style={{ fontSize: '24px', fontWeight: '900', color: 'var(--text)', margin: '0 0 8px 0' }}>
                                            {language === 'zh' ? '12 大認知偏誤圖鑑與破局矩陣' : 'The 12 Cognitive Bias Codex & Antidote Matrix'}
                                        </h2>
                                        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
                                            {language === 'zh'
                                                ? '「大腦演化的目的不是為了發現真理，而是為了在遠古叢林中最大化生存機率。」直面 12 種深植於神經迴路的本能偏誤，掌握科學破局對策與反脆弱心法。'
                                                : 'Human brains evolved for survival, not absolute truth. Master these 12 biological heuristics and install proactive mental firewalls.'}
                                        </p>
                                    </div>

                                    {/* Personal Rationality Shield Dashboard */}
                                    <div style={{
                                        background: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)',
                                        borderRadius: '16px',
                                        padding: '18px 22px',
                                        border: '1.5px solid #fecdd3',
                                        marginBottom: '24px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        flexWrap: 'wrap',
                                        gap: '14px'
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#e11d48', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                <Shield size={22} />
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '15px', fontWeight: '850', color: '#9f1239', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <span>{language === 'zh' ? '個人理性決策防護罩' : 'Personal Rationality Shield'}</span>
                                                    <span style={{ fontSize: '11px', background: '#ffffff', color: '#e11d48', padding: '2px 8px', borderRadius: '12px', fontWeight: '800', border: '1px solid #fecdd3' }}>
                                                        {myVulnerableBiases.length} / 12 項已標記
                                                    </span>
                                                </div>
                                                <p style={{ fontSize: '12px', color: '#be123c', margin: '3px 0 0 0' }}>
                                                    {myVulnerableBiases.length === 0
                                                        ? (language === 'zh' ? '在下方偏誤卡片點擊「⚠️ 標記為常犯」，打造專屬桌面防盲防禦清單！' : 'Click "Mark Vulnerable" on bias cards below to customize your decision shield!')
                                                        : (language === 'zh' ? `已鎖定 ${myVulnerableBiases.length} 項個人高危險思維盲點，建議在做重大決策前對照檢查。` : `Locked ${myVulnerableBiases.length} personal vulnerabilities. Audit before high-stakes decisions.`)}
                                                </p>
                                            </div>
                                        </div>

                                        {myVulnerableBiases.length > 0 && (
                                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                                <button
                                                    onClick={handleExportShield}
                                                    style={{
                                                        background: copiedShield ? '#15803d' : '#e11d48',
                                                        color: '#ffffff',
                                                        border: 'none',
                                                        padding: '8px 16px',
                                                        borderRadius: '10px',
                                                        fontSize: '12px',
                                                        fontWeight: '800',
                                                        cursor: 'pointer',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '6px',
                                                        boxShadow: '0 4px 12px rgba(225, 29, 72, 0.25)',
                                                        transition: 'all 0.15s ease'
                                                    }}
                                                >
                                                    {copiedShield ? <Check size={14} /> : <Copy size={14} />}
                                                    <span>{copiedShield ? (language === 'zh' ? '已匯出防護清單！+30 EXP' : 'Exported! +30 EXP') : (language === 'zh' ? '匯出個人決策防護清單' : 'Export Shield')}</span>
                                                </button>
                                                <button
                                                    onClick={() => setMyVulnerableBiases([])}
                                                    style={{
                                                        background: 'rgba(255, 255, 255, 0.8)',
                                                        color: '#9f1239',
                                                        border: '1px solid #fecdd3',
                                                        padding: '8px 12px',
                                                        borderRadius: '10px',
                                                        fontSize: '11px',
                                                        fontWeight: '750',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    {language === 'zh' ? '重置標記' : 'Reset'}
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {/* Filter & Search Bar */}
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        flexWrap: 'wrap',
                                        gap: '16px',
                                        background: '#f8fafc',
                                        padding: '16px 20px',
                                        borderRadius: '16px',
                                        border: '1px solid #e2e8f0',
                                        marginBottom: '28px'
                                    }}>
                                        {/* Category Pills */}
                                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                            {[
                                                { id: 'all', label: language === 'zh' ? '全部偏誤 (12)' : 'All (12)' },
                                                { id: '決策偏誤', label: language === 'zh' ? '⚖️ 決策偏誤 (4)' : 'Decision (4)' },
                                                { id: '評估偏誤', label: language === 'zh' ? '📊 評估偏誤 (5)' : 'Evaluation (5)' },
                                                { id: '自我感知', label: language === 'zh' ? '🪞 自我感知 (3)' : 'Self-Perception (3)' }
                                            ].map(btn => (
                                                <button
                                                    key={btn.id}
                                                    onClick={() => setSelectedBiasCategory(btn.id)}
                                                    style={{
                                                        padding: '7px 14px',
                                                        borderRadius: '10px',
                                                        fontSize: '12px',
                                                        fontWeight: '750',
                                                        border: selectedBiasCategory === btn.id ? '1.5px solid #e11d48' : '1px solid #cbd5e1',
                                                        background: selectedBiasCategory === btn.id ? '#fff1f2' : '#ffffff',
                                                        color: selectedBiasCategory === btn.id ? '#be123c' : 'var(--text-secondary)',
                                                        cursor: 'pointer',
                                                        transition: 'all 0.15s ease'
                                                    }}
                                                >
                                                    {btn.label}
                                                </button>
                                            ))}
                                        </div>

                                        {/* Search Input */}
                                        <div style={{ position: 'relative', minWidth: '260px', flex: '1 1 240px', maxWidth: '380px' }}>
                                            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                            <input
                                                type="text"
                                                value={biasSearchQuery}
                                                onChange={(e) => setBiasSearchQuery(e.target.value)}
                                                placeholder={language === 'zh' ? '搜尋偏誤名稱、陷阱症狀或破局對策...' : 'Search bias, symptom or antidote...'}
                                                style={{
                                                    width: '100%',
                                                    padding: '8px 12px 8px 36px',
                                                    borderRadius: '10px',
                                                    border: '1.5px solid #e2e8f0',
                                                    fontSize: '12px',
                                                    outline: 'none',
                                                    background: '#ffffff',
                                                    color: 'var(--text)'
                                                }}
                                            />
                                            {biasSearchQuery && (
                                                <button
                                                    onClick={() => setBiasSearchQuery('')}
                                                    style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
                                                >
                                                    <X size={14} />
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    {/* Bias Cards Grid */}
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px' }}>
                                        {filteredBiases.map(bias => {
                                            const isCopied = copiedBiasId === bias.id;
                                            const isVulnerable = myVulnerableBiases.includes(bias.id);
                                            const severityColor = bias.severity === '極高'
                                                ? { bg: '#fee2e2', text: '#b91c1c', border: '#fca5a5' }
                                                : bias.severity === '高'
                                                    ? { bg: '#fef3c7', text: '#b45309', border: '#fde68a' }
                                                    : { bg: '#e0f2fe', text: '#0369a1', border: '#bae6fd' };

                                            return (
                                                <div
                                                    key={bias.id}
                                                    style={{
                                                        background: '#ffffff',
                                                        borderRadius: '16px',
                                                        padding: '22px',
                                                        border: isVulnerable ? '2px solid #f43f5e' : '1.5px solid #e2e8f0',
                                                        boxShadow: isVulnerable ? '0 6px 20px rgba(244, 63, 94, 0.1)' : '0 4px 16px rgba(0,0,0,0.03)',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        transition: 'all 0.2s ease',
                                                        position: 'relative'
                                                    }}
                                                >
                                                    {/* Card Header */}
                                                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '14px' }}>
                                                        <div>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                                                <h3 style={{ fontSize: '17px', fontWeight: '850', color: '#0f172a', margin: 0 }}>
                                                                    {bias.name[language]}
                                                                </h3>
                                                                <span style={{ fontSize: '10px', fontWeight: '800', background: '#f1f5f9', color: '#475569', padding: '2px 6px', borderRadius: '4px' }}>
                                                                    {bias.tag}
                                                                </span>
                                                            </div>
                                                            <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '600' }}>
                                                                {bias.name.en} · {bias.category}
                                                            </div>
                                                        </div>

                                                        {/* Severity Pill */}
                                                        <span style={{
                                                            fontSize: '10.5px',
                                                            fontWeight: '800',
                                                            padding: '3px 8px',
                                                            borderRadius: '6px',
                                                            background: severityColor.bg,
                                                            color: severityColor.text,
                                                            border: `1px solid ${severityColor.border}`,
                                                            whiteSpace: 'nowrap'
                                                        }}>
                                                            危害：{bias.severity}
                                                        </span>
                                                    </div>

                                                    {/* Evolutionary Root */}
                                                    <div style={{ background: '#f8fafc', padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', marginBottom: '10px' }}>
                                                        <div style={{ fontSize: '11px', fontWeight: '800', color: '#64748b', marginBottom: '3px' }}>
                                                            🧬 演化生物學根源：
                                                        </div>
                                                        <p style={{ fontSize: '11.5px', color: '#334155', lineHeight: 1.55, margin: 0 }}>
                                                            {bias.evolutionaryRoot[language]}
                                                        </p>
                                                    </div>

                                                    {/* Trap Scenario */}
                                                    <div style={{ background: '#fef2f2', padding: '10px 12px', borderRadius: '10px', border: '1px solid #fecaca', marginBottom: '12px' }}>
                                                        <div style={{ fontSize: '11px', fontWeight: '800', color: '#dc2626', marginBottom: '3px' }}>
                                                            ⚠️ 典型中招場景：
                                                        </div>
                                                        <p style={{ fontSize: '11.5px', color: '#991b1b', lineHeight: 1.55, margin: 0 }}>
                                                            {bias.trapScenario[language]}
                                                        </p>
                                                    </div>

                                                    {/* Antidote Protocol (Crucial Prescription) */}
                                                    <div style={{ background: '#ecfdf5', padding: '12px 14px', borderRadius: '12px', border: '1.5px solid #a7f3d0', marginBottom: '16px' }}>
                                                        <div style={{ fontSize: '11px', fontWeight: '850', color: '#047857', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                            <CheckCircle2 size={14} color="#059669" />
                                                            <span>🛡️ 科學破局處方行動 (Antidote Protocol)：</span>
                                                        </div>
                                                        <p style={{ fontSize: '12px', color: '#065f46', lineHeight: 1.6, margin: 0, fontWeight: '600' }}>
                                                            {bias.antidoteProtocol[language]}
                                                        </p>
                                                    </div>

                                                    {/* Linked Model & Book */}
                                                    <div style={{ marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                                                        <div style={{ fontSize: '11px', color: '#64748b' }}>
                                                            🔗 聯動：<strong style={{ color: '#1e293b' }}>{bias.mentalModelLink}</strong>
                                                        </div>
                                                        <div style={{ fontSize: '11px', color: '#64748b' }}>
                                                            📚 {renderBookSourceLink(bias.sourceBook)}
                                                        </div>
                                                    </div>

                                                    {/* Action Buttons: Mark Vulnerability & Copy Antidote Card */}
                                                    <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                                                        <button
                                                            onClick={() => toggleVulnerableBias(bias.id)}
                                                            style={{
                                                                padding: '9px 12px',
                                                                borderRadius: '10px',
                                                                background: isVulnerable ? '#fff1f2' : '#f8fafc',
                                                                border: isVulnerable ? '1.5px solid #f43f5e' : '1px dashed #cbd5e1',
                                                                color: isVulnerable ? '#e11d48' : '#64748b',
                                                                fontSize: '11px',
                                                                fontWeight: '800',
                                                                cursor: 'pointer',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                gap: '4px',
                                                                whiteSpace: 'nowrap',
                                                                transition: 'all 0.15s ease'
                                                            }}
                                                            title={language === 'zh' ? '標記為您自身的常見認知陷阱，加入決策防護罩' : 'Add to personal shield'}
                                                        >
                                                            <span>{isVulnerable ? '🛡️ 已防護' : '⚠️ 標記常犯'}</span>
                                                        </button>

                                                        <button
                                                            onClick={() => handleCopyBiasCard(bias)}
                                                            style={{
                                                                flex: 1,
                                                                padding: '9px',
                                                                borderRadius: '10px',
                                                                background: isCopied ? '#ecfdf5' : '#f1f5f9',
                                                                border: isCopied ? '1.5px solid #10b981' : '1px solid #cbd5e1',
                                                                color: isCopied ? '#059669' : '#334155',
                                                                fontSize: '11.5px',
                                                                fontWeight: '800',
                                                                cursor: 'pointer',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                gap: '6px',
                                                                transition: 'all 0.15s ease'
                                                            }}
                                                        >
                                                            {isCopied ? (
                                                                <>
                                                                    <Check size={14} />
                                                                    <span>{language === 'zh' ? '已複製處方卡！+20 EXP' : 'Copied! +20 EXP'}</span>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <Copy size={14} />
                                                                    <span>{language === 'zh' ? '複製破局處方卡' : 'Copy Antidote Card'}</span>
                                                                </>
                                                            )}
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAB 4: DIAGNOSTIC SELF-ASSESSMENT */}
                        {activeTab === 'diagnostic' && (
                            <div style={{ background: 'white', borderRadius: '20px', padding: '32px', border: '1px solid var(--border-light)' }}>
                                <div style={{ maxWidth: '860px', margin: '0 auto' }}>
                                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                                        <div style={{ display: 'inline-flex', padding: '12px', borderRadius: '18px', background: '#e0f2fe', color: '#0284c7', marginBottom: '12px' }}>
                                            <Activity size={28} />
                                        </div>
                                        <h2 style={{ fontSize: '24px', fontWeight: '900', color: 'var(--text)', margin: '0 0 8px 0' }}>
                                            {language === 'zh' ? '個人學習體系 7 維認知成熟度全景體檢' : '7-Dimension Cognitive System Diagnostic'}
                                        </h2>
                                        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '660px', margin: '0 auto' }}>
                                            {language === 'zh'
                                                ? '回答 7 道真實情境自測題，即時審計您在腦科學節律、記憶抗遺忘、心態韌性、底層邏輯、輸出閉環、格柵思維與元認知審計等 7 大維度的成熟度，並給予專屬弱項書單補強建議！'
                                                : 'Answer 7 scenario questions to audit your cognitive maturity across 7 dimensions and receive personalized reading prescriptions.'}
                                        </p>
                                    </div>

                                    {!diagnosticSubmitted ? (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}>
                                            {LEARNING_DIAGNOSTICS_QUESTIONS.map((q, qIdx) => {
                                                const selectedOpt = answers[q.id];
                                                return (
                                                    <div
                                                        key={q.id}
                                                        style={{
                                                            background: '#f8fafc',
                                                            borderRadius: '16px',
                                                            padding: '24px',
                                                            border: '1px solid #e2e8f0'
                                                        }}
                                                    >
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                                                            <span style={{ fontSize: '12px', fontWeight: '850', color: '#0284c7', background: '#e0f2fe', padding: '2px 8px', borderRadius: '6px' }}>
                                                                第 {qIdx + 1} 題 / 共 7 題
                                                            </span>
                                                            <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)' }}>
                                                                [{q.dimensionName[language]}]
                                                            </span>
                                                        </div>

                                                        <h3 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--text)', marginBottom: '16px', lineHeight: 1.4 }}>
                                                            {q.question[language]}
                                                        </h3>

                                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                                            {q.options.map((opt, optIdx) => {
                                                                const isChecked = selectedOpt === optIdx;
                                                                return (
                                                                    <button
                                                                        key={optIdx}
                                                                        onClick={() => handleAnswerSelect(q.id, optIdx)}
                                                                        style={{
                                                                            display: 'flex',
                                                                            alignItems: 'flex-start',
                                                                            gap: '12px',
                                                                            padding: '14px 16px',
                                                                            borderRadius: '12px',
                                                                            border: isChecked ? '2px solid #0284c7' : '1px solid #cbd5e1',
                                                                            background: isChecked ? '#f0f9ff' : 'white',
                                                                            textAlign: 'left',
                                                                            cursor: 'pointer',
                                                                            transition: 'all 0.15s ease'
                                                                        }}
                                                                    >
                                                                        <div style={{
                                                                            width: '20px', height: '20px', borderRadius: '50%',
                                                                            border: isChecked ? '6px solid #0284c7' : '2px solid #94a3b8',
                                                                            background: 'white', flexShrink: 0, marginTop: '2px'
                                                                        }} />
                                                                        <span style={{ fontSize: '13px', color: isChecked ? '#0369a1' : 'var(--text)', fontWeight: isChecked ? '700' : '500', lineHeight: 1.5 }}>
                                                                            {opt.text[language]}
                                                                        </span>
                                                                    </button>
                                                                );
                                                            })}
                                                        </div>
                                                    </div>
                                                );
                                            })}

                                            <button
                                                onClick={handleDiagnosticSubmit}
                                                style={{
                                                    padding: '16px 32px', borderRadius: '16px',
                                                    background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                                                    color: 'white', border: 'none', fontSize: '16px', fontWeight: '850',
                                                    cursor: 'pointer', boxShadow: '0 8px 24px rgba(2, 132, 199, 0.35)',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                                                    transition: 'all 0.2s ease', marginTop: '12px'
                                                }}
                                                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                                                onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                                            >
                                                <Award size={20} />
                                                <span>{language === 'zh' ? '提交評測並生成全景診斷報告' : 'Submit & Generate Diagnostic Report'}</span>
                                                <ArrowRight size={18} />
                                            </button>
                                        </div>
                                    ) : (
                                        /* Diagnostic Result View */
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                            {/* Result Header Card */}
                                            <div style={{
                                                background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                                                borderRadius: '20px', padding: '36px', color: 'white', textAlign: 'center',
                                                border: '1px solid rgba(255,255,255,0.1)'
                                            }}>
                                                <div style={{ display: 'inline-flex', padding: '6px 14px', borderRadius: '20px', background: `${diagnosticResult.archetype.color}30`, color: diagnosticResult.archetype.color, border: `1px solid ${diagnosticResult.archetype.color}`, fontWeight: '850', fontSize: '13px', marginBottom: '12px' }}>
                                                    {diagnosticResult.archetype.badge} · {diagnosticResult.archetype.title}
                                                </div>

                                                <div style={{ fontSize: '48px', fontWeight: '900', letterSpacing: '-0.03em', margin: '8px 0', color: '#ffffff' }}>
                                                    {diagnosticResult.totalScore} <span style={{ fontSize: '20px', color: '#94a3b8' }}>/ {diagnosticResult.maxScore}</span>
                                                </div>

                                                <p style={{ fontSize: '15px', color: '#cbd5e1', maxWidth: '580px', margin: '0 auto 20px auto', lineHeight: 1.6 }}>
                                                    {diagnosticResult.archetype.desc}
                                                </p>

                                                <button
                                                    onClick={handleResetDiagnostic}
                                                    style={{
                                                        background: 'rgba(255, 255, 255, 0.15)', border: '1px solid rgba(255, 255, 255, 0.25)',
                                                        color: 'white', padding: '8px 20px', borderRadius: '10px', fontSize: '12px',
                                                        fontWeight: '700', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px'
                                                    }}
                                                >
                                                    <RefreshCw size={14} />
                                                    <span>{language === 'zh' ? '重新自測診斷' : 'Retake Diagnostic'}</span>
                                                </button>
                                            </div>

                                            {/* 7-Dimension Visual Breakdown */}
                                            <div style={{ background: 'white', borderRadius: '18px', padding: '24px', border: '1px solid var(--border-light)', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
                                                    <h3 style={{ fontSize: '16px', fontWeight: '850', color: 'var(--text)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                        <Target size={18} color="#0284c7" />
                                                        <span>{language === 'zh' ? '七維認知成熟度診斷量表' : '7-Dimension Cognitive Maturity Breakdown'}</span>
                                                    </h3>
                                                    <span style={{ fontSize: '11px', color: '#0369a1', background: '#e0f2fe', padding: '3px 8px', borderRadius: '6px', fontWeight: '800' }}>
                                                        DIMENSION AUDIT
                                                    </span>
                                                </div>

                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                                    {[
                                                        { key: 'neuroscience', label: language === 'zh' ? '腦科學節律與能量調度' : 'Neuroscience & Energy', score: diagnosticResult.dimScores?.neuroscience || 0, color: '#8b5cf6' },
                                                        { key: 'memory', label: language === 'zh' ? '主動回想與記憶編碼' : 'Active Recall & Memory', score: diagnosticResult.dimScores?.memory || 0, color: '#0284c7' },
                                                        { key: 'mindset', label: language === 'zh' ? '成長心態與刻意練習' : 'Growth Mindset & Practice', score: diagnosticResult.dimScores?.mindset || 0, color: '#10b981' },
                                                        { key: 'underlying_logic', label: language === 'zh' ? '第一性原理與底層邏輯' : 'First Principles & Logic', score: diagnosticResult.dimScores?.underlying_logic || 0, color: '#f59e0b' },
                                                        { key: 'action_systems', label: language === 'zh' ? '3:7 輸學合一輸出閉環' : '3:7 Output Closed-Loop', score: diagnosticResult.dimScores?.action_systems || 0, color: '#ef4444' },
                                                        { key: 'mental_models', label: language === 'zh' ? '心智模型格柵與跨界遷移' : 'Latticework & Analogy', score: diagnosticResult.dimScores?.mental_models || 0, color: '#16a34a' },
                                                        { key: 'metacognition', label: language === 'zh' ? '元認知審計與客觀反省' : 'Metacognition & Bias Audit', score: diagnosticResult.dimScores?.metacognition || 0, color: '#6366f1' }
                                                    ].map((dimItem) => {
                                                        const pct = Math.round((dimItem.score / 4) * 100);
                                                        return (
                                                            <div key={dimItem.key}>
                                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', marginBottom: '6px' }}>
                                                                    <span style={{ fontWeight: '800', color: '#1e293b' }}>{dimItem.label}</span>
                                                                    <span style={{ fontWeight: '850', color: dimItem.color }}>{dimItem.score} / 4 分 ({pct}%)</span>
                                                                </div>
                                                                <div style={{ width: '100%', height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                                                                    <div
                                                                        style={{
                                                                            width: `${pct}%`,
                                                                            height: '100%',
                                                                            background: dimItem.color,
                                                                            borderRadius: '4px',
                                                                            transition: 'width 0.8s ease'
                                                                        }}
                                                                    />
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>

                                            {/* Breakdown of each question's feedback */}
                                            <div style={{ background: '#f8fafc', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                                                <h3 style={{ fontSize: '16px', fontWeight: '850', color: 'var(--text)', marginBottom: '16px' }}>
                                                    📋 各維度診斷回饋與解方
                                                </h3>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                                    {LEARNING_DIAGNOSTICS_QUESTIONS.map((q) => {
                                                        const optIdx = answers[q.id];
                                                        const chosenOpt = q.options[optIdx];
                                                        return (
                                                            <div key={q.id} style={{ background: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                                                    <span style={{ fontSize: '12px', fontWeight: '800', color: '#0369a1' }}>
                                                                        維度：{q.dimensionName[language]}
                                                                    </span>
                                                                    <span style={{ fontSize: '12px', fontWeight: '850', color: chosenOpt.score >= 4 ? '#16a34a' : chosenOpt.score >= 2 ? '#d97706' : '#dc2626' }}>
                                                                        得分: {chosenOpt.score} / 4
                                                                    </span>
                                                                </div>
                                                                <div style={{ fontSize: '13px', color: 'var(--text)', fontWeight: '600', marginBottom: '8px' }}>
                                                                    選擇：{chosenOpt.text[language]}
                                                                </div>
                                                                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', background: '#f1f5f9', padding: '10px', borderRadius: '8px', lineHeight: 1.5 }}>
                                                                    💡 {chosenOpt.feedback[language]}
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>

                                            {/* Personalized Book Recommendations */}
                                            <div style={{ background: '#f0fdf4', borderRadius: '16px', padding: '24px', border: '1px solid #86efac' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                                                    <Award size={20} color="#16a34a" />
                                                    <h3 style={{ fontSize: '16px', fontWeight: '850', color: '#166534', margin: 0 }}>
                                                        {language === 'zh' ? '針對弱項維度的專屬推薦書單' : 'Recommended Prescriptions'} (優先加強【{diagnosticResult.weakestDimObj.title[language]}】)
                                                    </h3>
                                                </div>
                                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
                                                    {diagnosticResult.recommendedBooks.map((book) => (
                                                        <div
                                                            key={book.id}
                                                            onClick={() => navigate(`/book/${book.id}`)}
                                                            style={{
                                                                background: 'white', borderRadius: '12px', padding: '14px',
                                                                border: '1px solid #bbf7d0', cursor: 'pointer',
                                                                display: 'flex', gap: '12px', alignItems: 'center'
                                                            }}
                                                        >
                                                            <img
                                                                src={book.cover_url || `https://img.youtube.com/vi/${book.video_id}/hqdefault.jpg`}
                                                                alt={book.title_cn}
                                                                style={{ width: '56px', height: '70px', objectFit: 'cover', borderRadius: '6px' }}
                                                            />
                                                            <div>
                                                                <div style={{ fontSize: '10px', color: '#16a34a', fontWeight: '800' }}>{book.code}</div>
                                                                <div style={{ fontSize: '13px', fontWeight: '800', color: 'var(--text)', lineHeight: 1.25 }}>{book.title_cn}</div>
                                                                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{book.author}</div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div style={{ marginTop: '20px', textAlign: 'center' }}>
                                                    <button
                                                        onClick={() => {
                                                            setSelectedDimId(diagnosticResult.weakestDim);
                                                            scrollToSection('dimensions');
                                                        }}
                                                        style={{
                                                            padding: '12px 24px',
                                                            background: 'linear-gradient(135deg, #16a34a, #15803d)',
                                                            color: '#ffffff',
                                                            border: 'none',
                                                            borderRadius: '12px',
                                                            fontSize: '13px',
                                                            fontWeight: '800',
                                                            cursor: 'pointer',
                                                            display: 'inline-flex',
                                                            alignItems: 'center',
                                                            gap: '8px',
                                                            boxShadow: '0 4px 16px rgba(22, 163, 74, 0.3)',
                                                            transition: 'all 0.15s ease'
                                                        }}
                                                    >
                                                        <span>🔬 {language === 'zh' ? `前往【${diagnosticResult.weakestDimObj.title[language]}】維度深度攻堅` : `Deep Dive into ${diagnosticResult.weakestDimObj.title.en}`}</span>
                                                        <ArrowRight size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* TAB 4: CLOSED-LOOP WORKFLOW & LABS */}
                        {activeTab === 'closed_loop' && (
                            <div style={{ background: 'white', borderRadius: '20px', padding: '36px', border: '1px solid var(--border-light)' }}>
                                <div style={{ maxWidth: '960px', margin: '0 auto' }}>
                                    <div style={{ textAlign: 'center', marginBottom: '36px' }}>
                                        <div style={{ display: 'inline-flex', padding: '12px', borderRadius: '18px', background: '#dcfce7', color: '#166534', marginBottom: '12px' }}>
                                            <Workflow size={28} />
                                        </div>
                                        <h2 style={{ fontSize: '24px', fontWeight: '900', color: 'var(--text)', margin: '0 0 8px 0' }}>
                                            {language === 'zh' ? '3:7 輸學合一終極閉環與實戰實驗室' : '3:7 Output-Driven Closed-Loop Lab'}
                                        </h2>
                                        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '680px', margin: '0 auto' }}>
                                            {language === 'zh'
                                                ? '真正產生終身複利的學習，絕不是單向的資訊囤積，而是經由六大工序形成閉環。唯有當反饋迴路閉合，大腦神經髓鞘才會永久鎖定新能力。'
                                                : 'True learning compounding is not passive hoarding. It requires a closed-loop engine from input to delivery.'}
                                        </p>
                                    </div>

                                    {/* SQ3R Reading Pipeline Visualizer */}
                                    <SQ3RReadingDiagram language={language} />

                                    {/* Flow Steps */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative', marginBottom: '36px' }}>
                                        {[
                                            {
                                                step: '01',
                                                name: { zh: '輸入與篩選 (Curated Input)', en: 'Curated Input & Mental Anchoring' },
                                                ratio: '30%',
                                                color: '#0284c7',
                                                bg: '#f0f9ff',
                                                principle: { zh: '拒絕資訊垃圾，以第一性原理挑選原著經典；SQ3R 掃描目錄，帶著核心問題主動閱讀。', en: 'Curate high-signal original works. Formulate questions before reading.' },
                                                books: '《學習究竟是什麼》[S1-42]、《1% 閱讀術》[S1-50]'
                                            },
                                            {
                                                step: '02',
                                                name: { zh: '沉澱與雙模式發散 (Incubation & Diffuse Mode)', en: 'Incubation & Diffuse Reflection' },
                                                ratio: '生理調節',
                                                color: '#8b5cf6',
                                                bg: '#f5f3ff',
                                                principle: { zh: '專注 30-50 分鐘後強制切換無螢幕散步或睡眠，啟動大腦預設網絡 (DMN) 讓海馬迴與大腦皮質神經突觸固化。', en: 'Alternate focus with screen-free downtime to trigger default mode network percolation.' },
                                                books: '《學習如何學習》[S1-43]、《在大腦外思考》[S4-88]'
                                            },
                                            {
                                                step: '03',
                                                name: { zh: '提煉與外部第二大腦 (Distillation & Second Brain)', en: 'Distillation & External Memory' },
                                                ratio: '知識資產化',
                                                color: '#16a34a',
                                                bg: '#f0fdf4',
                                                principle: { zh: '運用 CODE 與 PARA 模型，將碎片筆記提煉為漸進式心智圖或金句摘要，外包記憶負擔，釋放工作記憶。', en: 'Distill insights into progressive summaries using Tiago Forte\'s CODE framework.' },
                                                books: '《打造第二大腦》[S4-32]、《心智圖大師》[S4-78]'
                                            },
                                            {
                                                step: '04',
                                                name: { zh: '費曼輸出與外行教學 (Feynman Delivery)', en: 'Feynman Articulation & Output' },
                                                ratio: '70% 核心',
                                                color: '#ea580c',
                                                bg: '#fff7ed',
                                                principle: { zh: '以最通俗白話向 8 歲小孩或外行朋友完整口述或寫成文章。卡頓之處正是知識基模的漏洞。', en: 'Teach concepts aloud using everyday vernacular. Gaps in explanation reveal gaps in mastery.' },
                                                books: '《最高學習法》[S1-06]、《超速學習》[S3-69]'
                                            },
                                            {
                                                step: '05',
                                                name: { zh: '刻意反饋與即時校準 (Deliberate Feedback Calibration)', en: 'Instant Feedback & Error Auditing' },
                                                ratio: '盲點修正',
                                                color: '#dc2626',
                                                bg: '#fef2f2',
                                                principle: { zh: '走出舒適圈邊界，尋求真實市場、行家導師或客觀測驗的無情反饋，以科學家心態修正先驗假設。', en: 'Expose hypotheses to rigorous peer audit and market reality to upgrade priors.' },
                                                books: '《刻意練習》[S1-10]、《逆思維》[S3-12]'
                                            },
                                            {
                                                step: '06',
                                                name: { zh: '系統整合與複利迭代 (Systemic Compounding)', en: 'Latticework Integration & Compounding' },
                                                ratio: '終身複利',
                                                color: '#2d6648',
                                                bg: '#eaf3ed',
                                                principle: { zh: '將新學知識編織進查理·蒙格的多元思維模型格柵，觸發跨學科靈感飛輪，產生指數級認知複利。', en: 'Weave newly validated models into your multidisciplinary cognitive latticework.' },
                                                books: '《窮查理的普通常識》[S1-38]、《底層邏輯 I》[S1-02]'
                                            }
                                        ].map((f, idx) => (
                                            <div
                                                key={idx}
                                                style={{
                                                    display: 'flex',
                                                    gap: '20px',
                                                    background: f.bg,
                                                    borderRadius: '16px',
                                                    padding: '22px',
                                                    border: `1px solid ${f.color}35`,
                                                    alignItems: 'flex-start'
                                                }}
                                            >
                                                <div style={{
                                                    width: '46px', height: '46px', borderRadius: '12px',
                                                    background: f.color, color: 'white', display: 'flex',
                                                    alignItems: 'center', justifyContent: 'center',
                                                    fontSize: '18px', fontWeight: '900', flexShrink: 0
                                                }}>
                                                    {f.step}
                                                </div>
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '4px' }}>
                                                        <h3 style={{ fontSize: '16px', fontWeight: '850', color: 'var(--text)', margin: 0 }}>
                                                            {f.name[language]}
                                                        </h3>
                                                        <span style={{ fontSize: '11px', fontWeight: '800', color: f.color, background: 'white', padding: '3px 8px', borderRadius: '6px', border: `1px solid ${f.color}40` }}>
                                                            比重：{f.ratio}
                                                        </span>
                                                    </div>
                                                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 10px 0' }}>
                                                        {f.principle[language]}
                                                    </p>
                                                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                                                        <span>📖 代表書目：</span>
                                                        <span style={{ fontWeight: '700', color: 'var(--text)' }}>{f.books}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Interactive Lab 1: Feynman Workshop Simulator */}
                                    <div style={{
                                        background: 'linear-gradient(145deg, #f0fdf4 0%, #e6f7ec 100%)',
                                        borderRadius: '20px',
                                        padding: '28px',
                                        border: '1.5px solid #86efac',
                                        marginBottom: '32px'
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                                            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#16a34a', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <MessageSquareQuote size={20} />
                                            </div>
                                            <div>
                                                <h3 style={{ fontSize: '17px', fontWeight: '900', color: '#166534', margin: 0 }}>
                                                    🔬 實戰演練：費曼白話教學演練模擬器
                                                </h3>
                                                <p style={{ fontSize: '12px', color: '#14532d', margin: 0 }}>
                                                    向 8 歲小孩解釋一個高難度概念，系統將即時檢測黑話術語與通俗指數
                                                </p>
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
                                            {['第一性原理', '神經可塑性', '沉沒成本謬誤', '艾賓浩斯遺忘', '增強迴路'].map(c => (
                                                <button
                                                    key={c}
                                                    onClick={() => { setFeynmanConcept(c); setFeynmanResult(null); }}
                                                    style={{
                                                        padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '750',
                                                        border: feynmanConcept === c ? '1.5px solid #16a34a' : '1px solid #bbf7d0',
                                                        background: feynmanConcept === c ? '#16a34a' : 'white',
                                                        color: feynmanConcept === c ? 'white' : '#166534',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    {c}
                                                </button>
                                            ))}
                                        </div>

                                        <div style={{ marginBottom: '14px' }}>
                                            <textarea
                                                rows={3}
                                                value={feynmanText}
                                                onChange={(e) => setFeynmanText(e.target.value)}
                                                placeholder={`用你自己的通俗大白話，向 8 歲小孩解釋什麼是【${feynmanConcept}】...（試試用生活比喻，禁用專業黑話！）`}
                                                style={{
                                                    width: '100%', padding: '12px', borderRadius: '10px',
                                                    border: '1.5px solid #86efac', fontSize: '13px', outline: 'none',
                                                    background: 'white', lineHeight: 1.6, resize: 'vertical'
                                                }}
                                            />
                                        </div>

                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <button
                                                onClick={handleEvaluateFeynman}
                                                style={{
                                                    background: '#16a34a', color: 'white', border: 'none',
                                                    padding: '10px 20px', borderRadius: '10px', fontSize: '13px',
                                                    fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px'
                                                }}
                                            >
                                                <Sparkles size={16} />
                                                <span>檢驗通俗白話指數</span>
                                            </button>
                                        </div>

                                        {feynmanResult && (
                                            <div style={{
                                                marginTop: '16px', background: 'white', padding: '16px',
                                                borderRadius: '12px', border: '1px solid #86efac'
                                            }}>
                                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                                                    <span style={{ fontSize: '14px', fontWeight: '900', color: '#166534' }}>
                                                        🎯 白話評估得分：{feynmanResult.score} / 100
                                                    </span>
                                                    <span style={{ fontSize: '11px', fontWeight: '800', color: feynmanResult.score >= 80 ? '#16a34a' : '#ea580c' }}>
                                                        {feynmanResult.score >= 80 ? '🌟 費曼大師' : '⚠️ 需進一步簡化'}
                                                    </span>
                                                </div>
                                                <p style={{ fontSize: '12px', color: '#334155', lineHeight: 1.5, margin: 0 }}>
                                                    {feynmanResult.advice}
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Interactive Lab 2: Habit Stacking Generator */}
                                    <div style={{
                                        background: 'linear-gradient(145deg, #eff6ff 0%, #e0f2fe 100%)',
                                        borderRadius: '20px',
                                        padding: '28px',
                                        border: '1.5px solid #93c5fd',
                                        marginBottom: '32px'
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                                            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#0284c7', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <RotateCw size={20} />
                                            </div>
                                            <div>
                                                <h3 style={{ fontSize: '17px', fontWeight: '900', color: '#0369a1', margin: 0 }}>
                                                    ⚡ 原子微習慣兩分鐘啟動公式產生器
                                                </h3>
                                                <p style={{ fontSize: '12px', color: '#075985', margin: 0 }}>
                                                    基於詹姆斯·克利爾《原子習慣》：以既有習慣為提示錨點，將新習慣阻力降至 120 秒內
                                                </p>
                                            </div>
                                        </div>

                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', marginBottom: '16px' }}>
                                            <div>
                                                <label style={{ fontSize: '12px', fontWeight: '800', color: '#0369a1', display: 'block', marginBottom: '6px' }}>
                                                    1. 既有習慣提示錨點 (固定發生)：
                                                </label>
                                                <input
                                                    type="text"
                                                    value={habitAnchor}
                                                    onChange={(e) => setHabitAnchor(e.target.value)}
                                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #7dd3fc', fontSize: '12px', outline: 'none' }}
                                                />
                                            </div>
                                            <div>
                                                <label style={{ fontSize: '12px', fontWeight: '800', color: '#0369a1', display: 'block', marginBottom: '6px' }}>
                                                    2. 目標微動作 (阻力趨近於零，小於 2 分鐘)：
                                                </label>
                                                <input
                                                    type="text"
                                                    value={habitMicroAction}
                                                    onChange={(e) => setHabitMicroAction(e.target.value)}
                                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #7dd3fc', fontSize: '12px', outline: 'none' }}
                                                />
                                            </div>
                                        </div>

                                        <div style={{ background: 'white', borderRadius: '12px', padding: '14px 18px', border: '1px solid #bae6fd', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                                            <div style={{ fontSize: '13px', color: '#0369a1', fontWeight: '750' }}>
                                                ✨ 公式：在「<span style={{ color: '#0284c7', textDecoration: 'underline' }}>{habitAnchor}</span>」之後，我會「<span style={{ color: '#16a34a', textDecoration: 'underline' }}>{habitMicroAction}</span>」。
                                            </div>
                                            <button
                                                onClick={handleCopyHabitCard}
                                                style={{
                                                    background: copiedHabitCard ? '#dcfce7' : '#0284c7',
                                                    color: copiedHabitCard ? '#15803d' : 'white',
                                                    border: 'none', padding: '8px 14px', borderRadius: '8px',
                                                    fontSize: '12px', fontWeight: '800', cursor: 'pointer',
                                                    display: 'flex', alignItems: 'center', gap: '6px'
                                                }}
                                            >
                                                {copiedHabitCard ? <Check size={14} /> : <Copy size={14} />}
                                                <span>{copiedHabitCard ? '已複製習慣卡' : '複製習慣契約卡'}</span>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Compounding Knowledge Chart */}
                                    <CompoundingKnowledgeChart language={language} />

                                    {/* Leakage Prevention & Compounding Matrix Table */}
                                    <div style={{
                                        background: '#f8fafc',
                                        borderRadius: '18px',
                                        padding: '24px',
                                        border: '1px solid #e2e8f0'
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
                                            <h3 style={{ fontSize: '16px', fontWeight: '850', color: 'var(--text)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span>🛡️</span>
                                                <span>{language === 'zh' ? '輸學合一各工序認知滲漏防禦對照表' : 'Cognitive Leakage Prevention & Lock-In Matrix'}</span>
                                            </h3>
                                            <span style={{ fontSize: '11px', color: '#166534', background: '#dcfce7', padding: '3px 8px', borderRadius: '6px', fontWeight: '800' }}>
                                                LEAKAGE AUDIT
                                            </span>
                                        </div>

                                        <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                                            <table style={{ width: '100%', minWidth: '700px', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'left' }}>
                                                <thead>
                                                    <tr style={{ background: 'white', borderBottom: '2px solid #cbd5e1' }}>
                                                        <th style={{ padding: '10px 12px', fontWeight: '800', color: '#334155' }}>工序環節</th>
                                                        <th style={{ padding: '10px 12px', fontWeight: '800', color: '#dc2626' }}>常見致命滲漏 (Leakage)</th>
                                                        <th style={{ padding: '10px 12px', fontWeight: '800', color: '#16a34a' }}>閉環鎖定策略 (Lock-In)</th>
                                                        <th style={{ padding: '10px 12px', fontWeight: '800', color: '#0284c7' }}>交付物指標 (Deliverable)</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {[
                                                        { step: '01 篩選輸入', leak: '無意識滑手機或囤積過多暢銷廢書', lock: '只讀經典原著；SQ3R 目錄掃描設定 3 個問題', deliverable: '閱讀前目標清單' },
                                                        { step: '02 沉澱發散', leak: '連續死磕苦讀數小時導致認知枯竭', lock: '強制 90 分鐘專注切換 10 分鐘無螢幕發散漫步', deliverable: '放空後頓悟筆記' },
                                                        { step: '03 外部大腦', leak: '謄抄大量作者原話，形成低能耗假裝勤奮', lock: 'CODE 漸進式總結，提煉 3 句個人話語金句', deliverable: '第二大腦卡片庫' },
                                                        { step: '04 費曼輸出', leak: '看完書直接放下，未經口述或寫作輸出', lock: '向外行通俗口述、錄製 3 分鐘語音或短文', deliverable: '費曼通俗教案' },
                                                        { step: '05 刻意反饋', leak: '害怕犯錯、躲在舒適圈自我感動', lock: '尋求真實測驗、公開發布、行家無情糾錯', deliverable: '盲點修訂記錄' },
                                                        { step: '06 系統整合', leak: '知識碎片化孤立儲存，無法跨界遷移', lock: '編織入查理·蒙格多元思維模型格柵網絡', deliverable: '跨學科決策卡' },
                                                    ].map((row, idx) => (
                                                        <tr key={idx} style={{ borderBottom: '1px solid #e2e8f0', background: idx % 2 === 0 ? 'white' : '#f8fafc' }}>
                                                            <td style={{ padding: '10px 12px', fontWeight: '850', color: '#1e293b' }}>{row.step}</td>
                                                            <td style={{ padding: '10px 12px', color: '#b91c1c' }}>⚠️ {row.leak}</td>
                                                            <td style={{ padding: '10px 12px', color: '#15803d', fontWeight: '600' }}>✅ {row.lock}</td>
                                                            <td style={{ padding: '10px 12px', color: '#0369a1', fontWeight: '750' }}>{row.deliverable}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Navigation on Mobile */}
            <BottomNavbar />
        </div>
    );
}
