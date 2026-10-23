import React, { useState } from 'react';
import {
    Brain,
    Zap,
    Repeat,
    Sparkles,
    ArrowRight,
    CheckCircle2,
    Clock,
    AlertCircle,
    TrendingUp,
    Flame,
    Compass,
    Target,
    Layers,
    Workflow,
    Database,
    RefreshCw,
    Activity,
    Shield,
    Award,
    Check,
    Shuffle,
    BarChart3,
    ChevronRight,
    HelpCircle,
    BookOpen,
    Cpu,
    BatteryCharging,
    RotateCcw,
    FileText,
    Boxes,
    Box,
    Lightbulb
} from 'lucide-react';
import {
    ResponsiveContainer,
    RadarChart,
    Radar,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    AreaChart,
    Area,
    BarChart,
    Bar,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from 'recharts';

/**
 * 1. 雙模式大腦思考圖解 (專注模式 vs 發散模式)
 */
export function BrainModesDiagram({ language = 'zh' }) {
    const [activeMode, setActiveMode] = useState('both'); // 'focused', 'diffuse', 'both'

    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Brain size={20} />
                    </div>
                    <div>
                        <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                            {language === 'zh' ? '大腦雙模式思考切換圖解 (Dual-Thinking Architecture)' : 'Brain Dual-Thinking Modes Architecture'}
                        </h4>
                        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                            {language === 'zh' ? '芭芭拉·歐克莉《學習如何學習》底層腦科學機制' : 'Barbara Oakley\'s core neurological mechanism'}
                        </p>
                    </div>
                </div>

                {/* Filter buttons */}
                <div style={{ display: 'flex', gap: '6px' }}>
                    {[
                        { id: 'both', label: language === 'zh' ? '全景對比' : 'All' },
                        { id: 'focused', label: language === 'zh' ? '專注模式' : 'Focused' },
                        { id: 'diffuse', label: language === 'zh' ? '發散模式' : 'Diffuse' }
                    ].map(btn => (
                        <button
                            key={btn.id}
                            onClick={() => setActiveMode(btn.id)}
                            style={{
                                padding: '5px 12px',
                                borderRadius: '8px',
                                fontSize: '11px',
                                fontWeight: '700',
                                border: activeMode === btn.id ? '1px solid #7c3aed' : '1px solid #cbd5e1',
                                background: activeMode === btn.id ? '#f5f3ff' : 'transparent',
                                color: activeMode === btn.id ? '#6d28d9' : 'var(--text-secondary, #475569)',
                                cursor: 'pointer',
                                transition: 'all 0.15s ease'
                            }}
                        >
                            {btn.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Visual SVG Diagram */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: activeMode === 'both' ? 'repeat(auto-fit, minmax(280px, 1fr))' : '1fr',
                gap: '16px',
                marginBottom: '16px'
            }}>
                {(activeMode === 'both' || activeMode === 'focused') && (
                    <div style={{
                        background: 'linear-gradient(145deg, #eff6ff 0%, #dbeafe 100%)',
                        borderRadius: '14px',
                        padding: '18px',
                        border: '1.5px solid #93c5fd'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                            <span style={{ fontSize: '13px', fontWeight: '850', color: '#1e40af', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <Target size={16} />
                                {language === 'zh' ? '專注模式 (Focused Mode)' : 'Focused Mode'}
                            </span>
                            <span style={{ fontSize: '10px', background: '#bfdbfe', color: '#1e3a8a', padding: '2px 8px', borderRadius: '6px', fontWeight: '800' }}>
                                {language === 'zh' ? '前額葉緊繃' : 'Prefrontal Cortex'}
                            </span>
                        </div>

                        {/* Focused Mode Schematic SVG */}
                        <div style={{ height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg width="240" height="110" viewBox="0 0 240 110">
                                <circle cx="120" cy="55" r="45" fill="none" stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 4" />
                                <circle cx="120" cy="55" r="28" fill="#3b82f6" fillOpacity="0.2" stroke="#2563eb" strokeWidth="2" />
                                <line x1="85" y1="55" x2="155" y2="55" stroke="#1d4ed8" strokeWidth="3" />
                                <line x1="120" y1="25" x2="120" y2="85" stroke="#1d4ed8" strokeWidth="3" />
                                <circle cx="120" cy="55" r="8" fill="#1e40af" />
                                <text x="120" y="59" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">焦點</text>
                                <text x="120" y="102" textAnchor="middle" fill="#1e40af" fontSize="10" fontWeight="bold">
                                    {language === 'zh' ? '高能耗 · 直線邏輯攻堅' : 'High energy, linear solving'}
                                </text>
                            </svg>
                        </div>

                        <div style={{ fontSize: '12px', color: '#1e3a8a', lineHeight: 1.5, marginTop: '8px' }}>
                            <strong>{language === 'zh' ? '特點：' : 'Traits: '}</strong>
                            {language === 'zh'
                                ? '調動前額葉皮質進行嚴密邏輯計算與已知路徑推演。能攻克微觀細節，但容易陷入「思維定勢 (Einstellung Effect)」無法跳出盲區。'
                                : 'Prefrontal cortex handles rigorous linear logic. Great for details, but prone to the Einstellung effect blind spots.'}
                        </div>
                    </div>
                )}

                {(activeMode === 'both' || activeMode === 'diffuse') && (
                    <div style={{
                        background: 'linear-gradient(145deg, #f5f3ff 0%, #ede9fe 100%)',
                        borderRadius: '14px',
                        padding: '18px',
                        border: '1.5px solid #c4b5fd'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                            <span style={{ fontSize: '13px', fontWeight: '850', color: '#5b21b6', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <Sparkles size={16} />
                                {language === 'zh' ? '發散模式 (Diffuse Mode)' : 'Diffuse Mode'}
                            </span>
                            <span style={{ fontSize: '10px', background: '#ddd6fe', color: '#4c1d95', padding: '2px 8px', borderRadius: '6px', fontWeight: '800' }}>
                                {language === 'zh' ? '預設模式網絡 DMN' : 'Default Mode Network'}
                            </span>
                        </div>

                        {/* Diffuse Mode Schematic SVG */}
                        <div style={{ height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg width="240" height="110" viewBox="0 0 240 110">
                                <circle cx="50" cy="35" r="14" fill="#a78bfa" fillOpacity="0.4" stroke="#7c3aed" strokeWidth="1.5" />
                                <circle cx="190" cy="40" r="16" fill="#a78bfa" fillOpacity="0.4" stroke="#7c3aed" strokeWidth="1.5" />
                                <circle cx="120" cy="80" r="18" fill="#a78bfa" fillOpacity="0.4" stroke="#7c3aed" strokeWidth="1.5" />
                                <circle cx="70" cy="85" r="10" fill="#c4b5fd" stroke="#8b5cf6" strokeWidth="1" />
                                <circle cx="170" cy="85" r="12" fill="#c4b5fd" stroke="#8b5cf6" strokeWidth="1" />
                                <path d="M 50 35 Q 120 20 190 40" fill="none" stroke="#7c3aed" strokeWidth="2" strokeDasharray="3 3" />
                                <path d="M 50 35 Q 85 85 120 80" fill="none" stroke="#7c3aed" strokeWidth="2" strokeDasharray="3 3" />
                                <path d="M 190 40 Q 155 85 120 80" fill="none" stroke="#7c3aed" strokeWidth="2" strokeDasharray="3 3" />
                                <text x="120" y="48" textAnchor="middle" fill="#6d28d9" fontSize="9" fontWeight="bold">跨腦區共振</text>
                                <text x="120" y="104" textAnchor="middle" fill="#5b21b6" fontSize="10" fontWeight="bold">
                                    {language === 'zh' ? '散步 · 發呆 · 頓悟尤里卡' : 'Walk, shower, eureka jumps'}
                                </text>
                            </svg>
                        </div>

                        <div style={{ fontSize: '12px', color: '#4c1d95', lineHeight: 1.5, marginTop: '8px' }}>
                            <strong>{language === 'zh' ? '特點：' : 'Traits: '}</strong>
                            {language === 'zh'
                                ? '在洗澡、散步、放鬆或小睡時啟動。各個神經群進行廣泛跨界突觸連結，誕生顛覆性的「尤里卡 (Eureka!)」頓悟式突破。'
                                : 'Activates during relaxation, walks, or naps. Connects distant neural territories for breakthrough eureka insights.'}
                        </div>
                    </div>
                )}
            </div>

            {/* Quick Practice Tip */}
            <div style={{
                background: '#f8fafc',
                borderRadius: '10px',
                padding: '10px 14px',
                border: '1px dashed #cbd5e1',
                fontSize: '12px',
                color: 'var(--text-secondary, #475569)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
            }}>
                <span style={{ fontSize: '14px' }}>💡</span>
                <span>
                    <strong>{language === 'zh' ? '大師心法：' : 'Master Protocol: '}</strong>
                    {language === 'zh'
                        ? '遇到卡關時千萬不要死磕硬撐！立即強制切換 10-15 分鐘無螢幕漫步，讓發散模式在後台自動運算，靈感自會浮現。'
                        : 'When hitting a roadblock, pause immediately for a 10-minute screen-free walk. Let the subconscious diffuse engine resolve it.'}
                </span>
            </div>
        </div>
    );
}

/**
 * 2. 艾賓浩斯遺忘曲線 vs 間隔提取強化圖表
 */
export function EbbinghausCurveChart({ language = 'zh' }) {
    const data = [
        { day: language === 'zh' ? '當下 (Day 0)' : 'Day 0', forgetting: 100, spaced: 100 },
        { day: language === 'zh' ? '20分鐘' : '20m', forgetting: 58, spaced: 98 },
        { day: language === 'zh' ? '1小時' : '1h', forgetting: 44, spaced: 95 },
        { day: language === 'zh' ? '第 1 天' : 'Day 1', forgetting: 33, spaced: 92 },
        { day: language === 'zh' ? '第 3 天' : 'Day 3', forgetting: 26, spaced: 90 },
        { day: language === 'zh' ? '第 7 天' : 'Day 7', forgetting: 22, spaced: 88 },
        { day: language === 'zh' ? '第 15 天' : 'Day 15', forgetting: 18, spaced: 86 },
        { day: language === 'zh' ? '第 30 天' : 'Day 30', forgetting: 15, spaced: 85 },
    ];

    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #0284c7, #0369a1)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Repeat size={20} />
                    </div>
                    <div>
                        <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                            {language === 'zh' ? '艾賓浩斯遺忘曲線 vs 間隔提取留存率對照' : 'Ebbinghaus Forgetting Curve vs Spaced Retrieval'}
                        </h4>
                        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                            {language === 'zh' ? '自然遺忘 (紅) vs 間隔重複提取 (綠) 之神經固化對比' : 'Natural forgetting (Red) vs Spaced retrieval consolidation (Green)'}
                        </p>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '14px', fontSize: '11px', fontWeight: '700' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ef4444' }}>
                        <span style={{ width: '12px', height: '4px', background: '#ef4444', borderRadius: '2px' }} />
                        <span>{language === 'zh' ? '被動閱讀 (自然遺忘)' : 'Passive (Decay)'}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10b981' }}>
                        <span style={{ width: '12px', height: '4px', background: '#10b981', borderRadius: '2px' }} />
                        <span>{language === 'zh' ? '間隔主動提取 (神經固化)' : 'Spaced Recall (85%+)'}</span>
                    </div>
                </div>
            </div>

            <div style={{ height: '240px', width: '100%', marginBottom: '16px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="forgetGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.02} />
                            </linearGradient>
                            <linearGradient id="spacedGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0.05} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} unit="%" domain={[0, 100]} />
                        <Tooltip
                            formatter={(val, name) => [
                                `${val}%`,
                                name === 'forgetting'
                                    ? (language === 'zh' ? '自然遺忘留存' : 'Natural decay')
                                    : (language === 'zh' ? '間隔提取留存' : 'Spaced retrieval')
                            ]}
                            contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '10px', color: '#fff', fontSize: '12px' }}
                        />
                        <Area type="monotone" dataKey="forgetting" stroke="#ef4444" strokeWidth={2.5} fill="url(#forgetGrad)" />
                        <Area type="monotone" dataKey="spaced" stroke="#10b981" strokeWidth={3} fill="url(#spacedGrad)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* Quick Interval Reference Table */}
            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                            <th style={{ padding: '8px 12px', fontWeight: '800', color: '#475569' }}>{language === 'zh' ? '提取節點' : 'Interval'}</th>
                            <th style={{ padding: '8px 12px', fontWeight: '800', color: '#475569' }}>{language === 'zh' ? '大腦神經狀態' : 'Neural State'}</th>
                            <th style={{ padding: '8px 12px', fontWeight: '800', color: '#475569' }}>{language === 'zh' ? '推薦實操協議' : 'Protocol'}</th>
                            <th style={{ padding: '8px 12px', fontWeight: '800', color: '#16a34a' }}>{language === 'zh' ? '預期保留率' : 'Retention'}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { day: 'Day 0', state: '突觸初期發射', action: 'SQ3R 掃描框架、提煉 3 個核心問句', rate: '100%' },
                            { day: 'Day 1', state: '急速衰退臨界點', action: '白紙閉卷自檢默繪心智模型骨架', rate: '92%' },
                            { day: 'Day 3', state: '突觸重構期', action: 'Anki 閃卡或費曼通俗口述給外行', rate: '90%' },
                            { day: 'Day 7', state: '神經髓鞘增生', action: '交錯練習實戰難題、修復盲點', rate: '88%' },
                            { day: 'Day 30', state: '大腦皮質長效固化', action: '編入多元思維格柵，形成直覺', rate: '85%+' },
                        ].map((row, i) => (
                            <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                <td style={{ padding: '8px 12px', fontWeight: '750', color: '#0284c7' }}>{row.day}</td>
                                <td style={{ padding: '8px 12px', color: '#334155' }}>{row.state}</td>
                                <td style={{ padding: '8px 12px', color: '#475569' }}>{row.action}</td>
                                <td style={{ padding: '8px 12px', fontWeight: '800', color: '#16a34a' }}>{row.rate}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

/**
 * 3. 學習金字塔留存率圖表 (Learning Pyramid Hierarchy)
 */
export function LearningPyramidDiagram({ language = 'zh' }) {
    const levels = [
        { name: language === 'zh' ? '被動聽講 (Lecture)' : 'Lecture', rate: 5, color: '#ef4444', type: '被動輸入', desc: '純聽課，注意力半衰期極快' },
        { name: language === 'zh' ? '閱讀劃線 (Reading)' : 'Reading', rate: 10, color: '#f97316', type: '被動輸入', desc: '反覆劃線容易產生「看懂了」的流暢假象' },
        { name: language === 'zh' ? '視聽影音 (Audio-Visual)' : 'Audio-Visual', rate: 20, color: '#f59e0b', type: '被動輸入', desc: '雙模態刺激，但仍偏向被動吸收' },
        { name: language === 'zh' ? '示範觀摩 (Demonstration)' : 'Demonstration', rate: 30, color: '#eab308', type: '示範理解', desc: '看高手操作，理解運作流程' },
        { name: language === 'zh' ? '小組討論 (Discussion)' : 'Discussion', rate: 50, color: '#10b981', type: '主動參與', desc: '思維碰撞，被迫組織語言輸出' },
        { name: language === 'zh' ? '實作演練 (Practice Doing)' : 'Practice', rate: 75, color: '#06b6d4', type: '主動實踐', desc: '動手操練，遭遇真實阻力並修正' },
        { name: language === 'zh' ? '外行教學 / 費曼法 (Teaching)' : 'Teaching Others', rate: 90, color: '#6366f1', type: '終極輸出', desc: '用大白話教懂 8 歲小孩，以教代學閉環' },
    ];

    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #10b981, #059669)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <TrendingUp size={20} />
                    </div>
                    <div>
                        <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                            {language === 'zh' ? '學習金字塔留存率階梯 (The Learning Pyramid)' : 'The Learning Pyramid Retention Ladder'}
                        </h4>
                        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                            {language === 'zh' ? '美國緬因州國家訓練實驗室 (NTL) 學習效果實證' : 'National Training Laboratories research'}
                        </p>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', fontSize: '11px', fontWeight: '700' }}>
                    <span style={{ color: '#ef4444', background: '#fee2e2', padding: '3px 8px', borderRadius: '6px' }}>
                        {language === 'zh' ? '被動學習 (留存 < 30%)' : 'Passive (<30%)'}
                    </span>
                    <span style={{ color: '#166534', background: '#dcfce7', padding: '3px 8px', borderRadius: '6px' }}>
                        {language === 'zh' ? '主動輸出 (留存達 90%)' : 'Active Output (up to 90%)'}
                    </span>
                </div>
            </div>

            {/* Pyramid Funnel Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                {levels.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '140px', fontSize: '12px', fontWeight: '800', color: 'var(--text, #1e293b)', textAlign: 'right', flexShrink: 0 }}>
                            {item.name}
                        </div>
                        <div style={{ flex: 1, background: '#f1f5f9', borderRadius: '10px', height: '26px', position: 'relative', overflow: 'hidden' }}>
                            <div
                                style={{
                                    width: `${item.rate}%`,
                                    height: '100%',
                                    background: `linear-gradient(90deg, ${item.color}cc, ${item.color})`,
                                    borderRadius: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'flex-end',
                                    paddingRight: '10px',
                                    color: 'white',
                                    fontSize: '11px',
                                    fontWeight: '850',
                                    boxShadow: `0 2px 6px ${item.color}40`,
                                    transition: 'width 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
                                }}
                            >
                                {item.rate}%
                            </div>
                        </div>
                        <div style={{ width: '190px', fontSize: '11px', color: 'var(--text-muted, #64748b)', flexShrink: 0 }}>
                            {item.desc}
                        </div>
                    </div>
                ))}
            </div>

            {/* Core Law Takeaway */}
            <div style={{
                background: 'linear-gradient(135deg, #f0fdf4 0%, #e6f7ec 100%)',
                borderRadius: '12px',
                padding: '12px 18px',
                border: '1px solid #86efac',
                fontSize: '12px',
                color: '#166534',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
            }}>
                <CheckCircle2 size={18} color="#16a34a" style={{ flexShrink: 0 }} />
                <span>
                    <strong>{language === 'zh' ? '輸學合一定律：' : 'Golden Rule: '}</strong>
                    {language === 'zh'
                        ? '最高效的學習者，永遠將 70% 的時間分配在「以教代學、動手實作、費曼闡述」的主動輸出端，而非無止盡地被動囤書。'
                        : 'Allocate 70% of study time to active teaching, building, and Feynman articulation.'}
                </span>
            </div>
        </div>
    );
}

/**
 * 4. 認知負荷三維分配圖 (Cognitive Load Allocation)
 */
export function CognitiveLoadDiagram({ language = 'zh' }) {
    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Zap size={20} />
                </div>
                <div>
                    <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                        {language === 'zh' ? '認知負荷理論與心智頻寬調度 (Cognitive Load Theory)' : 'Cognitive Load Allocation Architecture'}
                    </h4>
                    <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                        {language === 'zh' ? '工作記憶容量僅有 4±1 組塊，如何分配心智資源？' : 'Working memory capacity is strictly 4±1 chunks'}
                    </p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginBottom: '16px' }}>
                <div style={{ background: '#fef2f2', borderRadius: '14px', padding: '16px', border: '1px solid #fecaca' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '850', color: '#b91c1c' }}>1. 外在負荷 (Extraneous)</span>
                        <span style={{ fontSize: '10px', background: '#fee2e2', color: '#991b1b', padding: '2px 6px', borderRadius: '4px', fontWeight: '800' }}>全力消滅</span>
                    </div>
                    <p style={{ fontSize: '11px', color: '#7f1d1d', margin: 0, lineHeight: 1.5 }}>
                        手機通知、環境噪音、混亂排版與資訊雜訊。這些非學習目標本身的能耗會掠奪寶貴工作記憶，必須透過無干擾環境徹底歸零。
                    </p>
                </div>

                <div style={{ background: '#fffbeb', borderRadius: '14px', padding: '16px', border: '1px solid #fde68a' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '850', color: '#b45309' }}>2. 內在負荷 (Intrinsic)</span>
                        <span style={{ fontSize: '10px', background: '#fef3c7', color: '#92400e', padding: '2px 6px', borderRadius: '4px', fontWeight: '800' }}>拆解降載</span>
                    </div>
                    <p style={{ fontSize: '11px', color: '#78350f', margin: 0, lineHeight: 1.5 }}>
                        主題本身的固有難度。策略是將龐大艱澀概念拆解為微組塊 (Micro-chunks)，由易入難漸進吸收，不超過大腦瞬時承載上限。
                    </p>
                </div>

                <div style={{ background: '#f0fdf4', borderRadius: '14px', padding: '16px', border: '1px solid #bbf7d0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '850', color: '#15803d' }}>3. 關聯負荷 (Germane)</span>
                        <span style={{ fontSize: '10px', background: '#dcfce7', color: '#166534', padding: '2px 6px', borderRadius: '4px', fontWeight: '800' }}>最大化投資</span>
                    </div>
                    <p style={{ fontSize: '11px', color: '#14532d', margin: 0, lineHeight: 1.5 }}>
                        大腦將新知編織為心智基模 (Schema) 的神經構建能量。把釋放出的心智頻寬全數投入此處，實現深度理解與永久固化。
                    </p>
                </div>
            </div>
        </div>
    );
}

/**
 * 5. 書籍專屬認知能力雷達圖 (Book Cognitive Radar)
 */
export function BookCognitiveRadar({ book, language = 'zh' }) {
    if (!book) return null;

    const tags = book.tags || [];
    const isBusiness = tags.some(t => t.includes('business') || t.includes('商業') || t.includes('投資') || t.includes('管理'));
    const isPsych = tags.some(t => t.includes('psychology') || t.includes('心理') || t.includes('心靈'));
    const isGrowth = tags.some(t => t.includes('personalGrowth') || t.includes('成長') || t.includes('習慣'));
    const isComm = tags.some(t => t.includes('communication') || t.includes('溝通') || t.includes('談判'));

    const radarData = [
        { subject: language === 'zh' ? '商業決策' : 'Business', value: isBusiness ? 95 : 70 },
        { subject: language === 'zh' ? '心理認知' : 'Psychology', value: isPsych ? 95 : (isGrowth ? 85 : 75) },
        { subject: language === 'zh' ? '實戰執行' : 'Actionability', value: isGrowth ? 95 : 80 },
        { subject: language === 'zh' ? '溝通協作' : 'Communication', value: isComm ? 95 : 72 },
        { subject: language === 'zh' ? '底層框架' : 'Mental Model', value: 90 },
    ];

    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '16px',
            padding: '20px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Compass size={18} color="#16a34a" />
                    <span style={{ fontSize: '14px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                        {language === 'zh' ? '本書認知維度評估雷達' : 'Cognitive Dimension Radar'}
                    </span>
                </div>
                <span style={{ fontSize: '11px', color: '#166534', background: '#dcfce7', padding: '2px 8px', borderRadius: '6px', fontWeight: '800' }}>
                    5D ANALYSIS
                </span>
            </div>

            <div style={{ height: '220px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="subject" stroke="#475569" fontSize={11} tick={{ fontWeight: 700 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" fontSize={9} />
                        <Radar name="Score" dataKey="value" stroke="#16a34a" fill="#22c55e" fillOpacity={0.45} />
                    </RadarChart>
                </ResponsiveContainer>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '11px', color: 'var(--text-muted, #64748b)', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
                <div>綜合認知深度：<strong style={{ color: '#16a34a' }}>92/100</strong></div>
                <div>行動落地係數：<strong style={{ color: '#0284c7' }}>88/100</strong></div>
            </div>
        </div>
    );
}

/**
 * 6. 原子習慣四步迴路圖解 (Habit Loop Diagram)
 */
export function HabitLoopDiagram({ language = 'zh' }) {
    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #16a34a, #15803d)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Flame size={20} />
                </div>
                <div>
                    <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                        {language === 'zh' ? '原子習慣四步反饋迴路 (Atomic Habit Feedback Loop)' : 'Atomic Habit Feedback Loop'}
                    </h4>
                    <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                        {language === 'zh' ? '詹姆斯·克利爾《原子習慣》：以環境設計取代意志力消耗' : 'James Clear\'s behavioral design architecture'}
                    </p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px', position: 'relative' }}>
                {[
                    { step: '1. 提示 (Cue)', law: '讓提示顯而易見', action: '將書本翻開放在書桌正中央、設定固定鬧鐘', color: '#0284c7', bg: '#f0f9ff', border: '#bae6fd' },
                    { step: '2. 渴望 (Craving)', law: '讓動機極具吸引', action: '誘惑綑綁：唯有讀完章節才喝喜愛的精品咖啡', color: '#8b5cf6', bg: '#f5f3ff', border: '#ddd6fe' },
                    { step: '3. 回應 (Response)', law: '讓阻力極度減小', action: '兩分鐘法則：先讀 1 頁書或只看 3 分鐘影音', color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0' },
                    { step: '4. 獎勵 (Reward)', law: '讓回饋令人滿足', action: '在學習紀錄表打勾、累積經驗值解鎖新成就', color: '#ea580c', bg: '#fff7ed', border: '#fed7aa' }
                ].map((item, idx) => (
                    <div key={idx} style={{
                        background: item.bg,
                        borderRadius: '12px',
                        padding: '16px',
                        border: `1.5px solid ${item.border}`,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between'
                    }}>
                        <div>
                            <div style={{ fontSize: '12px', fontWeight: '850', color: item.color, marginBottom: '4px' }}>
                                {item.step}
                            </div>
                            <div style={{ fontSize: '13px', fontWeight: '800', color: 'var(--text, #1e293b)', marginBottom: '8px' }}>
                                ✨ {item.law}
                            </div>
                            <p style={{ fontSize: '11px', color: 'var(--text-secondary, #475569)', lineHeight: 1.5, margin: 0 }}>
                                <strong>實操：</strong>{item.action}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/**
 * 7. 第一性原理 vs 類比思維拆解路徑圖 (First Principles Flow Diagram)
 */
export function FirstPrinciplesFlowDiagram({ language = 'zh' }) {
    const [viewMode, setViewMode] = useState('first_principles'); // 'analogical', 'first_principles'

    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #ef4444, #b91c1c)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Layers size={20} />
                    </div>
                    <div>
                        <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                            {language === 'zh' ? '第一性原理 vs 類比思維演繹圖解 (First Principles vs Analogy)' : 'First Principles vs Analogy Reasoning'}
                        </h4>
                        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                            {language === 'zh' ? '馬斯克與亞里斯多德：剝離表象類比，回歸物理公理' : 'Deconstruct to indubitable axioms and reason upwards'}
                        </p>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                        onClick={() => setViewMode('analogical')}
                        style={{
                            padding: '6px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: '800',
                            border: viewMode === 'analogical' ? '1px solid #ef4444' : '1px solid #cbd5e1',
                            background: viewMode === 'analogical' ? '#fef2f2' : 'white',
                            color: viewMode === 'analogical' ? '#b91c1c' : '#64748b', cursor: 'pointer'
                        }}
                    >
                        ❌ {language === 'zh' ? '類比思維 (表面模仿)' : 'Analogy (Copy-Paste)'}
                    </button>
                    <button
                        onClick={() => setViewMode('first_principles')}
                        style={{
                            padding: '6px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: '800',
                            border: viewMode === 'first_principles' ? '1px solid #16a34a' : '1px solid #cbd5e1',
                            background: viewMode === 'first_principles' ? '#f0fdf4' : 'white',
                            color: viewMode === 'first_principles' ? '#15803d' : '#64748b', cursor: 'pointer'
                        }}
                    >
                        ✅ {language === 'zh' ? '第一性原理 (本質推演)' : 'First Principles (Axiomatic)'}
                    </button>
                </div>
            </div>

            {viewMode === 'analogical' ? (
                <div style={{ background: '#fef2f2', borderRadius: '14px', padding: '18px', border: '1px solid #fecaca' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: '#991b1b', fontWeight: '850' }}>
                        <span>⚠️ 類比思維路徑：</span>
                        <span style={{ fontSize: '12px', background: '#fee2e2', padding: '2px 8px', borderRadius: '4px' }}>易受外部環境雜訊干擾</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                        <div style={{ background: 'white', padding: '10px 14px', borderRadius: '8px', border: '1px solid #fca5a5', fontSize: '12px', fontWeight: '750', color: '#7f1d1d' }}>
                            1. 別人怎麼做
                        </div>
                        <ArrowRight size={16} color="#ef4444" />
                        <div style={{ background: 'white', padding: '10px 14px', borderRadius: '8px', border: '1px solid #fca5a5', fontSize: '12px', fontWeight: '750', color: '#7f1d1d' }}>
                            2. 照搬成功模板
                        </div>
                        <ArrowRight size={16} color="#ef4444" />
                        <div style={{ background: 'white', padding: '10px 14px', borderRadius: '8px', border: '1px solid #fca5a5', fontSize: '12px', fontWeight: '750', color: '#7f1d1d' }}>
                            3. 微調表面參數
                        </div>
                        <ArrowRight size={16} color="#ef4444" />
                        <div style={{ background: '#fee2e2', padding: '10px 14px', borderRadius: '8px', border: '1px solid #ef4444', fontSize: '12px', fontWeight: '850', color: '#991b1b' }}>
                            💥 遭遇環境劇變即崩潰
                        </div>
                    </div>
                    <p style={{ margin: '12px 0 0 0', fontSize: '11px', color: '#7f1d1d', lineHeight: 1.5 }}>
                        <strong>致命後果：</strong>如同電池組早期每千瓦時 600 美元時，類比思維認為「過去從未低於 500 美元，因此不可能更便宜」；陷入前人經驗的心理囚籠。
                    </p>
                </div>
            ) : (
                <div style={{ background: '#f0fdf4', borderRadius: '14px', padding: '18px', border: '1px solid #bbf7d0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: '#166534', fontWeight: '850' }}>
                        <span>✨ 第一性原理突破路徑：</span>
                        <span style={{ fontSize: '12px', background: '#dcfce7', padding: '2px 8px', borderRadius: '4px' }}>穿透表象直達公理</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                        <div style={{ background: 'white', padding: '10px 14px', borderRadius: '8px', border: '1px solid #86efac', fontSize: '12px', fontWeight: '750', color: '#14532d' }}>
                            1. 質疑所有既定假設
                        </div>
                        <ArrowRight size={16} color="#16a34a" />
                        <div style={{ background: 'white', padding: '10px 14px', borderRadius: '8px', border: '1px solid #86efac', fontSize: '12px', fontWeight: '750', color: '#14532d' }}>
                            2. 剝離至物理/數學公理
                        </div>
                        <ArrowRight size={16} color="#16a34a" />
                        <div style={{ background: 'white', padding: '10px 14px', borderRadius: '8px', border: '1px solid #86efac', fontSize: '12px', fontWeight: '750', color: '#14532d' }}>
                            3. 從底層重新組合推導
                        </div>
                        <ArrowRight size={16} color="#16a34a" />
                        <div style={{ background: '#dcfce7', padding: '10px 14px', borderRadius: '8px', border: '1.5px solid #16a34a', fontSize: '12px', fontWeight: '850', color: '#14532d' }}>
                            🚀 誕生顛覆性 10x 解法
                        </div>
                    </div>
                    <p style={{ margin: '12px 0 0 0', fontSize: '11px', color: '#14532d', lineHeight: 1.5 }}>
                        <strong>破局威力：</strong>馬斯克分析電池原材料（碳、鎳、鋁、聚合物），在倫敦金屬交易所購買只需 80 美元/千瓦時，以此為基準自建工廠，實現成本狂降 80% 以上！
                    </p>
                </div>
            )}
        </div>
    );
}

/**
 * 8. 心流通道二維象限互動圖 (Flow State Matrix Chart)
 */
export function FlowStateMatrixChart({ language = 'zh' }) {
    const [selectedQuadrant, setSelectedQuadrant] = useState('flow');

    const quadrants = {
        flow: {
            title: language === 'zh' ? '✨ 心流通道 (Flow Channel)' : 'Flow Channel',
            tag: '黃金區間',
            color: '#10b981',
            bg: '#f0fdf4',
            border: '#86efac',
            state: language === 'zh' ? '挑戰難度 = 技能能力 + 4%' : 'Challenge = Skill + 4%',
            neuro: '多巴胺 (動機) + 去甲腎上腺素 (聚焦) 達到完美平衡',
            action: '沉浸忘我、忘卻時間流逝，進入最高產能與深度幸福狀態。'
        },
        anxiety: {
            title: language === 'zh' ? '⚡ 焦慮區 (Anxiety Zone)' : 'Anxiety Zone',
            tag: '難度過載',
            color: '#ef4444',
            bg: '#fef2f2',
            border: '#fca5a5',
            state: language === 'zh' ? '挑戰極高，但當前技能不足' : 'High Challenge, Low Skill',
            neuro: '皮質醇 (壓力激素) 飆升，工作記憶被威脅感知掠奪',
            action: '立刻拆解任務：將龐大難題切分為 15 分鐘微任務，降低難度門檻。'
        },
        boredom: {
            title: language === 'zh' ? '💤 無聊放鬆區 (Boredom Zone)' : 'Boredom Zone',
            tag: '缺乏挑戰',
            color: '#f59e0b',
            bg: '#fffbeb',
            border: '#fde68a',
            state: language === 'zh' ? '技能很高，但任務過於簡單重複' : 'High Skill, Low Challenge',
            neuro: '多巴胺分泌不足，注意力開始渙散游移',
            action: '主動提高約束條件：縮短完成時限、增加品質要求或嘗試新方法。'
        },
        apathy: {
            title: language === 'zh' ? '⚪ 冷漠區 (Apathy Zone)' : 'Apathy Zone',
            tag: '低能量停滯',
            color: '#64748b',
            bg: '#f8fafc',
            border: '#cbd5e1',
            state: language === 'zh' ? '技能低且挑戰低，毫無意義感' : 'Low Skill, Low Challenge',
            neuro: '神經傳導物質極度匱乏，意志力處於麻木狀態',
            action: '重新錨定個人願景，或用兩分鐘微動作打破靜止阻力。'
        }
    };

    const q = quadrants[selectedQuadrant];

    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #10b981, #047857)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Waves size={20} />
                    </div>
                    <div>
                        <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                            {language === 'zh' ? '契克森米哈伊心流通道二維象限 (The Flow Matrix)' : 'Csikszentmihalyi Flow State Matrix'}
                        </h4>
                        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                            {language === 'zh' ? '挑戰難度 vs 技能能力：動態微調心智進入極致心流' : 'Calibrate difficulty vs skill to sustain autotelic absorption'}
                        </p>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '6px' }}>
                    {Object.keys(quadrants).map(key => (
                        <button
                            key={key}
                            onClick={() => setSelectedQuadrant(key)}
                            style={{
                                padding: '5px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: '750',
                                border: selectedQuadrant === key ? `1.5px solid ${quadrants[key].color}` : '1px solid #cbd5e1',
                                background: selectedQuadrant === key ? quadrants[key].bg : 'white',
                                color: selectedQuadrant === key ? quadrants[key].color : '#64748b',
                                cursor: 'pointer', transition: 'all 0.15s ease'
                            }}
                        >
                            {quadrants[key].title}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{
                background: q.bg,
                borderRadius: '14px',
                padding: '20px',
                border: `1.5px solid ${q.border}`,
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '14px', fontWeight: '900', color: q.color }}>
                        {q.title}
                    </span>
                    <span style={{ fontSize: '11px', background: 'white', color: q.color, padding: '2px 8px', borderRadius: '6px', fontWeight: '800', border: `1px solid ${q.border}` }}>
                        {q.state}
                    </span>
                </div>
                <div style={{ fontSize: '12px', color: '#1e293b', lineHeight: 1.6 }}>
                    <strong>🧠 神經生物狀態：</strong>{q.neuro}
                </div>
                <div style={{ fontSize: '12px', color: '#1e293b', lineHeight: 1.6 }}>
                    <strong>🎯 科學應對策略：</strong>{q.action}
                </div>
            </div>
        </div>
    );
}

/**
 * 9. 費曼學習法四步白話閉環演繹圖 (Feynman 4-Step Infograph)
 */
export function FeynmanFourStepInfograph({ language = 'zh' }) {
    const [currentStep, setCurrentStep] = useState(1);

    const steps = [
        {
            num: 1,
            title: language === 'zh' ? '選擇概念與鎖定核心' : 'Choose Target Concept',
            formula: '在一張白紙頂端寫下主題名稱',
            desc: language === 'zh' ? '挑選一個你自以為懂了、或剛學完的重要概念作為攻堅目標。' : 'Pick a specific principle you want to truly master.',
            color: '#0284c7', bg: '#f0f9ff'
        },
        {
            num: 2,
            title: language === 'zh' ? '向 8 歲小孩進行外行教學' : 'Teach an 8-Year-Old',
            formula: '禁用所有學術黑話與專業名詞',
            desc: language === 'zh' ? '用最通俗的生活語言與生動比喻，將因果推論完整口述或寫出來。' : 'Explain using simple everyday analogies and plain words.',
            color: '#8b5cf6', bg: '#f5f3ff'
        },
        {
            num: 3,
            title: language === 'zh' ? '定位卡頓並回溯查證' : 'Pinpoint Gaps & Consult',
            formula: '任何講不通處即是基模漏洞',
            desc: language === 'zh' ? '只要遇到語塞、含糊或想依賴術語蒙混處，立即翻開原著精準補洞。' : 'Identify friction points and revisit source literature to fix blind spots.',
            color: '#ea580c', bg: '#fff7ed'
        },
        {
            num: 4,
            title: language === 'zh' ? '簡化、淬煉與類比重構' : 'Simplify & Anchor Analogies',
            formula: '濃縮為一句話心法或空間圖解',
            desc: language === 'zh' ? '反覆打磨語言，直到能用一個精妙生活比喻把整套邏輯串聯起來。' : 'Synthesize into an elegant metaphor or structural visual anchor.',
            color: '#16a34a', bg: '#f0fdf4'
        }
    ];

    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #6366f1, #4338ca)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Workflow size={20} />
                </div>
                <div>
                    <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                        {language === 'zh' ? '費曼學習技巧四步閉環演繹 (The 4-Step Feynman Technique)' : 'The 4-Step Feynman Technique'}
                    </h4>
                    <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                        {language === 'zh' ? '諾貝爾物理學獎理查·費曼：以教代學、以大白話檢驗真懂' : 'Richard Feynman\'s ultimate test of deep understanding'}
                    </p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginBottom: '16px' }}>
                {steps.map(s => {
                    const isActive = currentStep === s.num;
                    return (
                        <div
                            key={s.num}
                            onClick={() => setCurrentStep(s.num)}
                            style={{
                                background: isActive ? s.bg : '#f8fafc',
                                borderRadius: '12px',
                                padding: '16px',
                                border: isActive ? `2px solid ${s.color}` : '1px solid #e2e8f0',
                                cursor: 'pointer',
                                transition: 'all 0.18s ease'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                                <span style={{ width: '24px', height: '24px', borderRadius: '50%', background: s.color, color: 'white', fontSize: '12px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {s.num}
                                </span>
                                <span style={{ fontSize: '10px', color: s.color, fontWeight: '800' }}>
                                    STEP 0{s.num}
                                </span>
                            </div>
                            <h5 style={{ fontSize: '13px', fontWeight: '850', color: 'var(--text, #1e293b)', margin: '0 0 4px 0' }}>
                                {s.title}
                            </h5>
                            <div style={{ fontSize: '11px', color: s.color, fontWeight: '750', marginBottom: '6px' }}>
                                ⚡ {s.formula}
                            </div>
                            <p style={{ fontSize: '11px', color: 'var(--text-secondary, #475569)', lineHeight: 1.5, margin: 0 }}>
                                {s.desc}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

/**
 * 10. 打造第二大腦 CODE & PARA 漏斗架構圖 (CODE Second Brain Diagram)
 */
export function CodeSecondBrainDiagram({ language = 'zh' }) {
    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #0284c7, #075985)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Database size={20} />
                </div>
                <div>
                    <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                        {language === 'zh' ? '打造第二大腦 CODE & PARA 知識漏斗架構' : 'Building a Second Brain: CODE & PARA'}
                    </h4>
                    <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                        {language === 'zh' ? '提亞戈·福特：將記憶外包給數位系統，釋放生物大腦運算帶寬' : 'Tiago Forte\'s personal knowledge management pipeline'}
                    </p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginBottom: '16px' }}>
                {[
                    { step: 'C - Capture (捕捉)', desc: '只保留引發共鳴、具備啟發性的高價值碎片靈感與金句。', icon: '📥', color: '#0284c7' },
                    { step: 'O - Organize (組織)', desc: '依照行動力（PARA: 專案、領域、資源、封存）歸檔，拒絕僵化分類。', icon: '🗂️', color: '#8b5cf6' },
                    { step: 'D - Distill (提煉)', desc: '漸進式總結：原文 ➔ 粗體高亮 ➔ 迷你摘要 ➔ 核心行動點。', icon: '⚗️', color: '#ea580c' },
                    { step: 'E - Express (表達)', desc: '將筆記組裝為文章、專案交付物、簡報或公開教案輸出。', icon: '🚀', color: '#16a34a' }
                ].map((item, idx) => (
                    <div key={idx} style={{
                        background: '#f8fafc',
                        borderRadius: '12px',
                        padding: '14px',
                        border: '1px solid #e2e8f0',
                        borderTop: `3px solid ${item.color}`
                    }}>
                        <div style={{ fontSize: '18px', marginBottom: '4px' }}>{item.icon}</div>
                        <div style={{ fontSize: '13px', fontWeight: '850', color: item.color, marginBottom: '4px' }}>
                            {item.step}
                        </div>
                        <p style={{ fontSize: '11px', color: 'var(--text-secondary, #475569)', lineHeight: 1.5, margin: 0 }}>
                            {item.desc}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

/**
 * 11. 系統動力學因果反饋迴路圖 (System Dynamics Loop Diagram)
 */
export function SystemDynamicsLoopDiagram({ language = 'zh' }) {
    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #dc2626, #991b1b)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Shuffle size={20} />
                </div>
                <div>
                    <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                        {language === 'zh' ? '系統動力學因果反饋迴路 (Systems Feedback & Delays)' : 'Systems Dynamics: Feedback Loops & Delays'}
                    </h4>
                    <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                        {language === 'zh' ? '梅多斯《系統思考》：增強迴路、平衡迴路與時間延遲槓桿點' : 'Donella Meadows\' structural insight on leverage points'}
                    </p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                <div style={{ background: '#f0fdf4', borderRadius: '12px', padding: '16px', border: '1px solid #86efac' }}>
                    <div style={{ fontSize: '13px', fontWeight: '850', color: '#166534', marginBottom: '6px' }}>
                        🔄 增強迴路 (Reinforcing Loop - 知識飛輪)
                    </div>
                    <p style={{ fontSize: '11px', color: '#14532d', lineHeight: 1.6, margin: 0 }}>
                        學習底層模型 ➔ 解決問題更快 ➔ 獲取正向反饋與多巴胺 ➔ 渴望學習更多 ➔ 知識存量指數級膨脹（雪球效應）。
                    </p>
                </div>

                <div style={{ background: '#fef2f2', borderRadius: '12px', padding: '16px', border: '1px solid #fecaca' }}>
                    <div style={{ fontSize: '13px', fontWeight: '850', color: '#991b1b', marginBottom: '6px' }}>
                        ⚖️ 平衡迴路 (Balancing Loop - 認知阻力)
                    </div>
                    <p style={{ fontSize: '11px', color: '#7f1d1d', lineHeight: 1.6, margin: 0 }}>
                        新概念難度增加 ➔ 前額葉疲勞與挫敗感 ➔ 杏仁核啟動逃避防衛 ➔ 拖延放棄。破局點：在平衡阻力處拆解難度。
                    </p>
                </div>
            </div>
        </div>
    );
}

/**
 * 12. 主動提取 vs 重複閱讀實證對比圖 (Retrieval Practice Comparison Chart)
 */
export function RetrievalPracticeComparisonChart({ language = 'zh' }) {
    const data = [
        { time: language === 'zh' ? '5 分鐘後' : '5 mins', rereading: 82, retrieval: 75 },
        { time: language === 'zh' ? '2 天後' : '2 days', rereading: 54, retrieval: 68 },
        { time: language === 'zh' ? '1 週後' : '1 week', rereading: 40, retrieval: 61 },
    ];

    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #0284c7, #0284c7)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <BarChart3 size={20} />
                    </div>
                    <div>
                        <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                            {language === 'zh' ? '檢驗效應實證：重複閱讀 vs 主動提取保留率' : 'The Testing Effect: Re-reading vs Retrieval Practice'}
                        </h4>
                        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                            {language === 'zh' ? 'Roediger & Karpicke (2006 Science 經典實證研究)' : 'Seminal Science 2006 empirical research data'}
                        </p>
                    </div>
                </div>
            </div>

            <div style={{ height: '220px', width: '100%', marginBottom: '12px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} unit="%" domain={[0, 100]} />
                        <Tooltip
                            formatter={(val, name) => [
                                `${val}%`,
                                name === 'rereading'
                                    ? (language === 'zh' ? '反覆重讀 (被動閱讀)' : 'Passive Re-reading')
                                    : (language === 'zh' ? '主動提取 (自測回想)' : 'Active Retrieval')
                            ]}
                            contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '10px', color: '#fff', fontSize: '12px' }}
                        />
                        <Legend
                            formatter={(val) => val === 'rereading' ? (language === 'zh' ? '反覆重讀 (初期順滑，急速遺忘)' : 'Re-reading') : (language === 'zh' ? '主動提取 (初期費力，長期抗衰)' : 'Retrieval')}
                        />
                        <Bar dataKey="rereading" fill="#ef4444" radius={[6, 6, 0, 0]} barSize={28} />
                        <Bar dataKey="retrieval" fill="#10b981" radius={[6, 6, 0, 0]} barSize={28} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div style={{ fontSize: '11px', color: '#475569', background: '#f8fafc', padding: '10px 14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                🔬 <strong>實驗結論：</strong>在剛學完 5 分鐘時，重複閱讀者自我感覺更良好（82% vs 75%）；但僅僅 1 週後，被動重讀者的記憶保留率腰斬至 40%，而主動提取者依然高達 61%（提升超過 50%），徹底粉碎了「反覆看書就能記住」的假象。
            </div>
        </div>
    );
}

/**
 * 13. 複利效應與知識累積成長曲線 (Compounding Knowledge Curve Chart)
 */
export function CompoundingKnowledgeChart({ language = 'zh' }) {
    const [timescale, setTimescale] = useState(365); // 30, 90, 180, 365
    const [activeMilestone, setActiveMilestone] = useState(0);

    const generateData = () => {
        const steps = 10;
        const interval = timescale / steps;
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const day = Math.round(i * interval);
            const comp = parseFloat(Math.pow(1.01, day).toFixed(2));
            const linear = parseFloat((1 + 0.01 * day).toFixed(2));
            const decay = parseFloat(Math.pow(0.99, day).toFixed(2));
            pts.push({
                day: language === 'zh' ? `第 ${day} 天` : `Day ${day}`,
                compounding: comp,
                linear: linear,
                decay: decay,
                stagnant: 1.00
            });
        }
        return pts;
    };

    const data = generateData();

    const milestones = [
        {
            day: 'Day 1-14',
            title: language === 'zh' ? '痛苦阻抗期 (Resistance Peak)' : 'Resistance Peak',
            mechanism: language === 'zh' ? '前額葉皮質消耗大量葡萄糖，習慣迴路尚未轉移至基底核，杏仁核觸發逃避防衛。' : 'High prefrontal glucose drain; basal ganglia not engaged yet.',
            action: language === 'zh' ? '設定 2 分鐘微習慣微動作，將難度降至無法抗拒。' : 'Use 2-minute micro-habits to bypass friction.'
        },
        {
            day: 'Day 15-60',
            title: language === 'zh' ? '隱形潛能期 (Latent Potential)' : 'Latent Potential',
            mechanism: language === 'zh' ? '神經突觸長時程增強（LTP）持續放電，突觸棘增大，但外在回報曲線呈現水平假象。' : 'Synaptic LTP forming; performance appears flat despite neural rewiring.',
            action: language === 'zh' ? '記錄每日實踐進度，依靠系統追蹤而非情緒多巴胺支撐。' : 'Track daily reps via systems rather than fleeting motivation.'
        },
        {
            day: 'Day 61-180',
            title: language === 'zh' ? '髓鞘質變期 (Myelination Acceleration)' : 'Myelination Surge',
            mechanism: language === 'zh' ? '寡突膠質細胞包覆神經軸突，髓鞘增厚使神經脈衝傳導速度飆升 100 倍，動作形成無意識直覺。' : 'Oligodendrocytes wrap axons with myelin; signal conduction speeds up 100x.',
            action: language === 'zh' ? '增加「刻意練習」挑戰難度，在舒適圈邊緣進行間隔提取。' : 'Increase deliberate practice difficulty at edge of comfort zone.'
        },
        {
            day: 'Day 181-365',
            title: language === 'zh' ? '複利臨界突破 (Critical Mass Explosion)' : 'Compounding Explosion',
            mechanism: language === 'zh' ? '知識網絡節點超過臨界質量，跨學科聯想湧現，迎來 37.78 倍非線性爆炸增長。' : 'Latticework crosses critical mass threshold; 37.78x exponential yield.',
            action: language === 'zh' ? '運用費曼技巧向外輸出，建構個人多元思維模型柵格庫。' : 'Teach via Feynman technique and construct multi-model latticework.'
        }
    ];

    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #10b981, #059669)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <TrendingUp size={20} />
                    </div>
                    <div>
                        <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                            {language === 'zh' ? '認知複利效應：每日 1% 的非線性指數跨越' : 'The Compounding Knowledge Curve (1.01 vs 0.99)'}
                        </h4>
                        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                            {language === 'zh' ? '詹姆斯·克利爾《原子習慣》底層數學模型：(1+0.01)³⁶⁵ = 37.78 vs (1-0.01)³⁶⁵ = 0.03' : 'James Clear Atomic Habits: (1.01)^365 = 37.78 vs (0.99)^365 = 0.03'}
                        </p>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '6px' }}>
                    {[
                        { days: 30, label: language === 'zh' ? '30 天' : '30D' },
                        { days: 90, label: language === 'zh' ? '90 天' : '90D' },
                        { days: 180, label: language === 'zh' ? '180 天' : '180D' },
                        { days: 365, label: language === 'zh' ? '365 天 (1年)' : '365D' }
                    ].map(t => (
                        <button
                            key={t.days}
                            onClick={() => setTimescale(t.days)}
                            style={{
                                padding: '5px 12px',
                                borderRadius: '8px',
                                fontSize: '11px',
                                fontWeight: '700',
                                border: timescale === t.days ? '1px solid #10b981' : '1px solid #cbd5e1',
                                background: timescale === t.days ? '#ecfdf5' : 'transparent',
                                color: timescale === t.days ? '#047857' : 'var(--text-secondary, #475569)',
                                cursor: 'pointer',
                                transition: 'all 0.15s ease'
                            }}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ height: '230px', width: '100%', marginBottom: '16px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} domain={['auto', 'auto']} />
                        <Tooltip
                            contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '10px', color: '#fff', fontSize: '12px' }}
                            formatter={(val, name) => [
                                `${val}x`,
                                name === 'compounding'
                                    ? (language === 'zh' ? '🚀 每日進步 1% (複利增長)' : 'Compounding (+1%/day)')
                                    : name === 'linear'
                                        ? (language === 'zh' ? '📊 線性努力 (無系統複利)' : 'Linear (+1%/day)')
                                        : name === 'decay'
                                            ? (language === 'zh' ? '📉 每日懈怠 1% (指數衰退)' : 'Decay (-1%/day)')
                                            : (language === 'zh' ? '➖ 原地踏步 (維持現狀)' : 'Stagnant')
                            ]}
                        />
                        <Legend
                            formatter={(val) =>
                                val === 'compounding'
                                    ? (language === 'zh' ? '複利指數 (1.01ⁿ)' : 'Compounding')
                                    : val === 'linear'
                                        ? (language === 'zh' ? '線性努力' : 'Linear')
                                        : val === 'decay'
                                            ? (language === 'zh' ? '懈怠衰減 (0.99ⁿ)' : 'Decay')
                                            : (language === 'zh' ? '停滯基線' : 'Base')
                            }
                        />
                        <Line type="monotone" dataKey="compounding" stroke="#10b981" strokeWidth={3} dot={{ r: 3 }} />
                        <Line type="monotone" dataKey="linear" stroke="#0ea5e9" strokeWidth={2} strokeDasharray="4 4" dot={false} />
                        <Line type="monotone" dataKey="stagnant" stroke="#94a3b8" strokeWidth={1} strokeDasharray="2 2" dot={false} />
                        <Line type="monotone" dataKey="decay" stroke="#ef4444" strokeWidth={2} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Neurological Milestones */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px' }}>
                {milestones.map((m, idx) => (
                    <div
                        key={idx}
                        onClick={() => setActiveMilestone(idx)}
                        style={{
                            padding: '12px',
                            borderRadius: '12px',
                            background: activeMilestone === idx ? '#f0fdf4' : '#f8fafc',
                            border: activeMilestone === idx ? '1.5px solid #10b981' : '1px solid #e2e8f0',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                            <span style={{ fontSize: '10px', fontWeight: '800', color: activeMilestone === idx ? '#047857' : '#64748b', background: activeMilestone === idx ? '#dcfce7' : '#e2e8f0', padding: '2px 6px', borderRadius: '4px' }}>
                                {m.day}
                            </span>
                            <span style={{ fontSize: '12px' }}>{idx === 0 ? '🧗' : idx === 1 ? '🌱' : idx === 2 ? '⚡' : '🚀'}</span>
                        </div>
                        <div style={{ fontSize: '12px', fontWeight: '800', color: '#1e293b', marginBottom: '4px' }}>
                            {m.title}
                        </div>
                        <p style={{ fontSize: '11px', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                            {m.mechanism}
                        </p>
                        <div style={{ marginTop: '6px', fontSize: '10.5px', color: '#047857', fontWeight: '700' }}>
                            🎯 {m.action}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/**
 * 14. SQ3R 科學五步閱讀法流程圖 (Survey -> Question -> Read -> Recite -> Review)
 */
export function SQ3RReadingDiagram({ language = 'zh' }) {
    const [activeStep, setActiveStep] = useState(0);

    const steps = [
        {
            code: 'S',
            name: language === 'zh' ? 'Survey (瀏覽全貌)' : 'Survey',
            target: language === 'zh' ? '建立由上而下的基模地圖 (Top-Down Schema Mapping)' : 'Build Top-down Schema',
            time: '5 - 10 min',
            icon: Compass,
            color: '#3b82f6',
            action: language === 'zh' ? '翻閱書本目錄、章節前言、粗體副標題與結語圖表。切忌一開篇就栽進第一章第一頁！' : 'Skim index, bold headers, intros and summaries before deep dive.',
            neuroReason: language === 'zh' ? '海馬迴與頂葉需要全局空間框架，預先加載概念插槽，能將後續閱讀的工作記憶過載降低 40%。' : 'Parietal schema mapping lowers working memory overload by 40%.',
            trap: language === 'zh' ? '誤區：直接從第一頁開始硬啃，導致見樹不見林，大腦迅速疲勞棄讀。' : 'Trap: Starting from page 1 without high-level context.'
        },
        {
            code: 'Q',
            name: language === 'zh' ? 'Question (靶向提問)' : 'Question',
            target: language === 'zh' ? '啟動網狀激活系統 (Reticular Activating System)' : 'Activate RAS',
            time: '3 - 5 min',
            icon: HelpCircle,
            color: '#8b5cf6',
            action: language === 'zh' ? '將每個副標題改寫為 2-3 個具體問題（如「什麼是間隔重複？」改寫為「我該如何在 7 天內複習 3 次以對抗遺忘？」）。' : 'Turn headers into explicit practical questions to guide focus.',
            neuroReason: language === 'zh' ? '大腦是目的導向的模式識別引擎。帶有問題時，多巴胺系統會高度激活，被動翻書轉為主動獵食。' : 'Dopamine activates with target-seeking orientation.',
            trap: language === 'zh' ? '誤區：沒有問題意識，被動逐字逐句流覽，誤將「眼睛看過」當作「大腦懂得」。' : 'Trap: Mindless scanning without proactive inquiry.'
        },
        {
            code: 'R1',
            name: language === 'zh' ? 'Read (帶著問題精讀)' : 'Read',
            target: language === 'zh' ? '前額葉雙重編碼 (Dual Coding Processing)' : 'Dual Coding Processing',
            time: '25 - 40 min',
            icon: BookOpen,
            color: '#06b6d4',
            action: language === 'zh' ? '專注為剛剛寫下的問題尋找解答與支撐證據。讀完一節立即標記核心關鍵字與因果關係鏈。' : 'Read strictly to answer your pre-set questions; tag key logic chains.',
            neuroReason: language === 'zh' ? '前額葉皮質（PFC）利用工作記憶將文字語義與心智模型進行模式匹配，建立高維神經鏈接。' : 'PFC matches semantic text with existing cognitive schemata.',
            trap: language === 'zh' ? '誤區：通篇拿黃色螢光筆畫線（螢光筆效應只會製造能力錯覺）。' : 'Trap: Highlighter delusion - coloring text creates false mastery.'
        },
        {
            code: 'R2',
            name: language === 'zh' ? 'Recite (掩卷默想複述)' : 'Recite',
            target: language === 'zh' ? '主動提取與突觸長時程增強 (LTP Consolidation)' : 'Retrieval & LTP Induction',
            time: '5 - 10 min',
            icon: Sparkles,
            color: '#f59e0b',
            action: language === 'zh' ? '合上書本！在白紙上用自己的大白話默寫出本節核心結論，或口頭向假想中的 8 歲小孩解釋。' : 'Close book! Write or speak core tenets in plain words without peeking.',
            neuroReason: language === 'zh' ? '主動提取所付出的「合適難度」認知阻力，直接刺激突觸後膜合成受體蛋白，使記憶持久度提升 3 倍。' : 'Effortful retrieval triggers synaptic protein synthesis for memory.',
            trap: language === 'zh' ? '誤區：偷看答案。如果想不起來，必須讓大腦掙扎至少 30 秒再核對。' : 'Trap: Peeking too early without cognitive struggle.'
        },
        {
            code: 'R3',
            name: language === 'zh' ? 'Review (間隔週期複盤)' : 'Review',
            target: language === 'zh' ? '皮質長時存儲與結晶智力轉化 (Cortex Crystallization)' : 'Long-term Cortex Storage',
            time: 'Day 1, 3, 7',
            icon: RotateCcw,
            color: '#10b981',
            action: language === 'zh' ? '在第 1 天、第 3 天、第 7 天拿出 SQ3R 提問卡進行自我盲測，並將精華整合進個人雙鏈知識庫。' : 'Self-test using Q-cards on Day 1, 3, 7 and link into second brain.',
            neuroReason: language === 'zh' ? '海馬迴在睡眠期間將暫存記憶向新大腦皮質遷移，間隔複習阻斷遺忘酶分解突觸連接。' : 'Hippocampus transfers traces to neocortex during consolidation.',
            trap: language === 'zh' ? '誤區：以為讀完一本書就結束了。沒有間隔複審，30 天後保留率不足 10%。' : 'Trap: One-and-done reading; losing 90% without spaced review.'
        }
    ];

    const cur = steps[activeStep];
    const IconComp = cur.icon;

    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <BookOpen size={20} />
                    </div>
                    <div>
                        <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                            {language === 'zh' ? 'SQ3R 科學五步深度閱讀法 (Francis Robinson 經典體系)' : 'SQ3R Scientific Reading Framework'}
                        </h4>
                        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                            {language === 'zh' ? '打破被動閱讀幻覺，以前額葉主動提取建構結晶知識' : 'Transform passive reading into active cognitive mastery'}
                        </p>
                    </div>
                </div>

                <div style={{ fontSize: '12px', fontWeight: '800', color: cur.color, background: `${cur.color}15`, padding: '4px 12px', borderRadius: '20px' }}>
                    階段 {activeStep + 1} / 5：{cur.time}
                </div>
            </div>

            {/* Stepper Tabs */}
            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '16px' }}>
                {steps.map((s, idx) => (
                    <button
                        key={idx}
                        onClick={() => setActiveStep(idx)}
                        style={{
                            flex: 1,
                            minWidth: '100px',
                            padding: '10px 8px',
                            borderRadius: '10px',
                            border: activeStep === idx ? `2px solid ${s.color}` : '1px solid #e2e8f0',
                            background: activeStep === idx ? `${s.color}10` : '#f8fafc',
                            cursor: 'pointer',
                            textAlign: 'center',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <div style={{ fontSize: '13px', fontWeight: '900', color: activeStep === idx ? s.color : '#64748b' }}>
                            {s.code}
                        </div>
                        <div style={{ fontSize: '11px', fontWeight: '700', color: activeStep === idx ? '#1e293b' : '#94a3b8', whiteSpace: 'nowrap' }}>
                            {s.name.split(' ')[0]}
                        </div>
                    </button>
                ))}
            </div>

            {/* Step Detail Card */}
            <div style={{
                background: '#f8fafc',
                borderRadius: '14px',
                padding: '20px',
                border: `1px solid ${cur.color}40`,
                position: 'relative'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: cur.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <IconComp size={18} />
                    </div>
                    <div>
                        <div style={{ fontSize: '15px', fontWeight: '850', color: '#1e293b' }}>
                            {cur.name}
                        </div>
                        <div style={{ fontSize: '11.5px', color: cur.color, fontWeight: '750' }}>
                            🎯 {cur.target}
                        </div>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px', marginTop: '14px' }}>
                    <div style={{ background: '#ffffff', padding: '12px 14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                        <div style={{ fontSize: '11px', fontWeight: '800', color: '#047857', marginBottom: '4px' }}>
                            ⚡ 實操動作心法 (Action Protocol)
                        </div>
                        <p style={{ fontSize: '11.5px', color: '#334155', lineHeight: 1.6, margin: 0 }}>
                            {cur.action}
                        </p>
                    </div>

                    <div style={{ background: '#ffffff', padding: '12px 14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                        <div style={{ fontSize: '11px', fontWeight: '800', color: '#6d28d9', marginBottom: '4px' }}>
                            🧠 底層神經認知機制 (Neuroscience)
                        </div>
                        <p style={{ fontSize: '11.5px', color: '#334155', lineHeight: 1.6, margin: 0 }}>
                            {cur.neuroReason}
                        </p>
                    </div>
                </div>

                <div style={{ marginTop: '12px', background: '#fef2f2', padding: '10px 14px', borderRadius: '10px', border: '1px solid #fecaca', fontSize: '11px', color: '#991b1b', lineHeight: 1.5 }}>
                    ⚠️ <strong>避坑提醒：</strong>{cur.trap}
                </div>
            </div>
        </div>
    );
}

/**
 * 15. 萊特納 5 級間隔記憶盒子動態模擬 (Leitner 5-Box Spaced Repetition Simulator)
 */
export function LeitnerBoxDiagram({ language = 'zh' }) {
    const flashcards = [
        { id: 1, term: '第一性原理 (First Principles)', q: '什麼是第一性原理？推演核心是什麼？', a: '將事物分解至不可再分的基本真理與公理，再從底層向上嚴密推導，絕不基於現成類比。' },
        { id: 2, term: '認知負荷理論 (Cognitive Load)', q: '大腦認知負荷包含哪三種？優化方向為何？', a: '外在負荷（消除排版干擾）、內在負荷（拆解本質難度）、關聯負荷（最大化基模整合）。' },
        { id: 3, term: '超晝夜節律 (Ultradian Rhythm)', q: '專注時長的黃金波形是什麼？休息時間該做什麼？', a: '90 分鐘專注峰值 + 20 分鐘無刺激神經休息（NSDR），藉此代謝腺苷並由膠淋巴排毒。' },
        { id: 4, term: '檢驗效應 (Testing Effect)', q: '為什麼反覆閱讀不如主動提取？', a: '主動自測提取的難度直接刺激突觸後膜蛋白質合成，使記憶長期抗衰減率提升 50% 以上。' }
    ];

    const [cardIndex, setCardIndex] = useState(0);
    const [cardBox, setCardBox] = useState(1);
    const [showAnswer, setShowAnswer] = useState(false);
    const [moveLog, setMoveLog] = useState([]);

    const currentCard = flashcards[cardIndex];

    const boxes = [
        { box: 1, interval: language === 'zh' ? '每天複習' : 'Daily', color: '#ef4444', desc: language === 'zh' ? '新知識與易錯點' : 'New / Mistakes' },
        { box: 2, interval: language === 'zh' ? '每 3 天' : '3 Days', color: '#f59e0b', desc: language === 'zh' ? '初步形成突觸' : 'Initial Synapses' },
        { box: 3, interval: language === 'zh' ? '每週複習' : 'Weekly', color: '#3b82f6', desc: language === 'zh' ? '長時突觸增強' : 'LTP Formed' },
        { box: 4, interval: language === 'zh' ? '每 2 週' : 'Bi-Weekly', color: '#8b5cf6', desc: language === 'zh' ? '髓鞘加速包裹' : 'Myelination' },
        { box: 5, interval: language === 'zh' ? '每月永久' : 'Monthly', color: '#10b981', desc: language === 'zh' ? '永久結晶基模' : 'Crystallized' }
    ];

    const handleCorrect = () => {
        const nextBox = Math.min(cardBox + 1, 5);
        setCardBox(nextBox);
        setShowAnswer(false);
        setMoveLog(prev => [`[${new Date().toLocaleTimeString()}] ✅ 答對！【${currentCard.term}】晉升至 Box ${nextBox} (${boxes[nextBox - 1].interval})`, ...prev.slice(0, 4)]);
    };

    const handleWrong = () => {
        setCardBox(1);
        setShowAnswer(false);
        setMoveLog(prev => [`[${new Date().toLocaleTimeString()}] ❌ 答錯！【${currentCard.term}】打回 Box 1 (強制每天重新提取)`, ...prev.slice(0, 4)]);
    };

    const handleNextCard = () => {
        setCardIndex((cardIndex + 1) % flashcards.length);
        setCardBox(1);
        setShowAnswer(false);
    };

    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Boxes size={20} />
                    </div>
                    <div>
                        <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                            {language === 'zh' ? '萊特納 5 級間隔記憶盒子動態模擬 (Leitner Spaced Box)' : 'Leitner 5-Tier Spaced Repetition Box'}
                        </h4>
                        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                            {language === 'zh' ? '答對晉級下一盒擴大間隔；答錯無情歸零，精準防禦遺忘衰減' : 'Advance on correct; reset to Box 1 on failure to reset synapses'}
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleNextCard}
                    style={{
                        padding: '6px 14px',
                        borderRadius: '8px',
                        background: '#f1f5f9',
                        border: '1px solid #cbd5e1',
                        fontSize: '11px',
                        fontWeight: '700',
                        color: '#475569',
                        cursor: 'pointer'
                    }}
                >
                    🔄 {language === 'zh' ? '換下一張閃卡' : 'Next Card'}
                </button>
            </div>

            {/* Visual 5 Boxes Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', marginBottom: '20px' }}>
                {boxes.map(b => (
                    <div
                        key={b.box}
                        style={{
                            background: cardBox === b.box ? `${b.color}15` : '#f8fafc',
                            borderRadius: '12px',
                            padding: '12px 8px',
                            border: cardBox === b.box ? `2px solid ${b.color}` : '1px solid #e2e8f0',
                            textAlign: 'center',
                            transition: 'all 0.25s ease',
                            position: 'relative'
                        }}
                    >
                        {cardBox === b.box && (
                            <div style={{
                                position: 'absolute',
                                top: '-10px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                background: b.color,
                                color: '#fff',
                                fontSize: '9px',
                                fontWeight: '900',
                                padding: '1px 6px',
                                borderRadius: '10px'
                            }}>
                                當前所在
                            </div>
                        )}
                        <div style={{ fontSize: '13px', fontWeight: '900', color: b.color, marginBottom: '2px' }}>
                            Box {b.box}
                        </div>
                        <div style={{ fontSize: '11px', fontWeight: '750', color: '#1e293b', marginBottom: '2px' }}>
                            {b.interval}
                        </div>
                        <div style={{ fontSize: '9.5px', color: '#64748b' }}>
                            {b.desc}
                        </div>
                    </div>
                ))}
            </div>

            {/* Interactive Flashcard Testing Card */}
            <div style={{
                background: '#ffffff',
                borderRadius: '14px',
                padding: '20px',
                border: '1.5px solid #e2e8f0',
                boxShadow: '0 6px 16px rgba(0,0,0,0.04)',
                marginBottom: '16px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span style={{ fontSize: '11px', fontWeight: '800', color: '#8b5cf6', background: '#f5f3ff', padding: '3px 8px', borderRadius: '6px' }}>
                        卡片 #{currentCard.id} · {currentCard.term}
                    </span>
                    <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748b' }}>
                        當前所在：<strong>Box {cardBox}</strong>
                    </span>
                </div>

                <div style={{ fontSize: '15px', fontWeight: '800', color: '#0f172a', marginBottom: '14px', lineHeight: 1.5 }}>
                    ❓ {currentCard.q}
                </div>

                {showAnswer ? (
                    <div style={{ background: '#ecfdf5', padding: '12px 14px', borderRadius: '10px', border: '1px solid #a7f3d0', marginBottom: '16px', fontSize: '12.5px', color: '#065f46', lineHeight: 1.6 }}>
                        💡 <strong>標準解答：</strong>{currentCard.a}
                    </div>
                ) : (
                    <button
                        onClick={() => setShowAnswer(true)}
                        style={{
                            width: '100%',
                            padding: '10px',
                            background: '#f8fafc',
                            border: '1px dashed #cbd5e1',
                            borderRadius: '10px',
                            fontSize: '12px',
                            fontWeight: '750',
                            color: '#64748b',
                            cursor: 'pointer',
                            marginBottom: '16px'
                        }}
                    >
                        👁️ 點擊檢視翻轉背後答案 (Check Answer)
                    </button>
                )}

                <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                        onClick={handleWrong}
                        style={{
                            flex: 1,
                            padding: '10px',
                            borderRadius: '10px',
                            background: '#fef2f2',
                            border: '1.5px solid #fecaca',
                            color: '#dc2626',
                            fontSize: '12px',
                            fontWeight: '800',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px'
                        }}
                    >
                        ❌ 答錯（跌回 Box 1 重練）
                    </button>

                    <button
                        onClick={handleCorrect}
                        style={{
                            flex: 1,
                            padding: '10px',
                            borderRadius: '10px',
                            background: '#ecfdf5',
                            border: '1.5px solid #a7f3d0',
                            color: '#059669',
                            fontSize: '12px',
                            fontWeight: '800',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px'
                        }}
                    >
                        ✅ 答對（晉升至下一盒）
                    </button>
                </div>
            </div>

            {/* Move Log */}
            {moveLog.length > 0 && (
                <div style={{ fontSize: '10.5px', color: '#64748b', background: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontWeight: '800', color: '#1e293b', marginBottom: '4px' }}>📜 模擬晉降級日誌：</div>
                    {moveLog.map((log, i) => (
                        <div key={i} style={{ fontFamily: 'monospace', lineHeight: 1.6 }}>{log}</div>
                    ))}
                </div>
            )}
        </div>
    );
}

/**
 * 16. 超晝夜節律 BRAC 專注波形圖 (Ultradian Rhythm Diagram)
 */
export function UltradianRhythmDiagram({ language = 'zh' }) {
    const [selectedTab, setSelectedTab] = useState('phases'); // 'phases', 'nsdr', 'calc'
    const [workStart, setWorkStart] = useState('09:00');

    const phases = [
        {
            time: '0 - 15 min',
            name: language === 'zh' ? '入定過渡區 (Ramp-Up)' : 'Ramp-Up Phase',
            neuro: language === 'zh' ? '去甲腎上腺素與多巴胺逐漸釋放，前額葉克服起步阻抗。' : 'Norepinephrine & dopamine recruit to overcome initial friction.',
            action: language === 'zh' ? '隔離所有干擾，先做微阻力任務（如通讀前言或列出 3 個目標）。' : 'Block all distractions; execute zero-friction micro-task.',
            color: '#3b82f6'
        },
        {
            time: '15 - 75 min',
            name: language === 'zh' ? '深度心流黃金區 (Deep Flow Peak)' : 'Deep Flow Peak',
            neuro: language === 'zh' ? '乙醯膽鹼達到最高峰值，突觸高頻放電，工作記憶與邏輯推理能力最強。' : 'Acetylcholine peaks; high synaptic firing, working memory optimal.',
            action: language === 'zh' ? '完全投入最高認知負擔的學習與複雜問題推演，不可中斷！' : 'Total immersion in hardest problem; zero interruptions.',
            color: '#10b981'
        },
        {
            time: '75 - 90 min',
            name: language === 'zh' ? '疲勞遞增區 (Cognitive Fade)' : 'Cognitive Fade',
            neuro: language === 'zh' ? '腺苷（Adenosine）在大腦間質積累，神經元傳導速度下降，失誤率上升。' : 'Adenosine accumulates; neural conduction slows down, error rate rises.',
            action: language === 'zh' ? '停止高強度推演，做摘要整理、歸檔卡片或列出下一步待辦。' : 'Wind down, summarize notes, log pending questions.',
            color: '#f59e0b'
        },
        {
            time: '90 - 110 min',
            name: language === 'zh' ? '20分鐘神經修復谷值 (NSDR / Rest)' : '20-min NSDR Recovery',
            neuro: language === 'zh' ? '大腦發散模式接管，膠淋巴系統（Glymphatic System）清除代謝廢物。' : 'Diffuse mode engages; glymphatic clearout of metabolic debris.',
            action: language === 'zh' ? '禁止看手機或滑社群！閉目深呼吸、走動飲水、向遠方凝視。' : 'NO SCREENS! NSDR protocol, hydrate, panoramic soft gaze.',
            color: '#8b5cf6'
        }
    ];

    const calculateTimes = () => {
        try {
            const [h, m] = workStart.split(':').map(Number);
            const startMins = h * 60 + m;
            const fmt = (totalMins) => {
                const hh = Math.floor((totalMins % 1440) / 60).toString().padStart(2, '0');
                const mm = (totalMins % 60).toString().padStart(2, '0');
                return `${hh}:${mm}`;
            };
            return {
                start: fmt(startMins),
                flowStart: fmt(startMins + 15),
                flowEnd: fmt(startMins + 75),
                fadeEnd: fmt(startMins + 90),
                breakEnd: fmt(startMins + 110)
            };
        } catch {
            return { start: '09:00', flowStart: '09:15', flowEnd: '10:15', fadeEnd: '10:30', breakEnd: '10:50' };
        }
    };

    const times = calculateTimes();

    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #0ea5e9, #0284c7)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Activity size={20} />
                    </div>
                    <div>
                        <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                            {language === 'zh' ? '超晝夜節律 BRAC 專注波形圖 (Nathaniel Kleitman 90-20 模型)' : 'Ultradian 90-20 Rhythm & BRAC Architecture'}
                        </h4>
                        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                            {language === 'zh' ? '順應大腦內源生理週期：90 分鐘深度心流 + 20 分鐘神經遞質修復' : 'Align with innate biology: 90-min peak output + 20-min refractory recharge'}
                        </p>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '6px' }}>
                    {[
                        { id: 'phases', label: language === 'zh' ? '🌊 四階段生理波形' : 'Phases' },
                        { id: 'nsdr', label: language === 'zh' ? '🧘 NSDR 修復指南' : 'NSDR Protocol' },
                        { id: 'calc', label: language === 'zh' ? '⏱️ 節律計算器' : 'Calculator' }
                    ].map(btn => (
                        <button
                            key={btn.id}
                            onClick={() => setSelectedTab(btn.id)}
                            style={{
                                padding: '5px 12px',
                                borderRadius: '8px',
                                fontSize: '11px',
                                fontWeight: '700',
                                border: selectedTab === btn.id ? '1px solid #0284c7' : '1px solid #cbd5e1',
                                background: selectedTab === btn.id ? '#f0f9ff' : 'transparent',
                                color: selectedTab === btn.id ? '#0369a1' : 'var(--text-secondary, #475569)',
                                cursor: 'pointer',
                                transition: 'all 0.15s ease'
                            }}
                        >
                            {btn.label}
                        </button>
                    ))}
                </div>
            </div>

            {selectedTab === 'phases' && (
                <>
                    {/* Visual Wave Bar */}
                    <div style={{ display: 'flex', height: '14px', borderRadius: '7px', overflow: 'hidden', marginBottom: '16px', border: '1px solid #cbd5e1' }}>
                        <div style={{ width: '13.6%', background: '#3b82f6' }} title="0-15m 入定" />
                        <div style={{ width: '54.5%', background: '#10b981' }} title="15-75m 深度心流黃金區" />
                        <div style={{ width: '13.6%', background: '#f59e0b' }} title="75-90m 疲勞遞增" />
                        <div style={{ width: '18.3%', background: '#8b5cf6' }} title="90-110m 20分神經修復" />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                        {phases.map((p, idx) => (
                            <div key={idx} style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', border: `1px solid ${p.color}35` }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <span style={{ fontSize: '10px', fontWeight: '800', color: p.color, background: `${p.color}15`, padding: '2px 6px', borderRadius: '4px' }}>
                                        {p.time}
                                    </span>
                                    <span style={{ fontSize: '12px' }}>{idx === 0 ? '🛫' : idx === 1 ? '⚡' : idx === 2 ? '⚠️' : '💤'}</span>
                                </div>
                                <div style={{ fontSize: '13px', fontWeight: '850', color: '#1e293b', marginBottom: '4px' }}>
                                    {p.name}
                                </div>
                                <p style={{ fontSize: '11px', color: '#64748b', lineHeight: 1.5, margin: 0, marginBottom: '6px' }}>
                                    🧠 {p.neuro}
                                </p>
                                <div style={{ fontSize: '10.5px', color: '#0369a1', fontWeight: '700' }}>
                                    🎯 {p.action}
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {selectedTab === 'nsdr' && (
                <div style={{ background: '#f8fafc', padding: '18px', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '14px', fontWeight: '850', color: '#1e293b', marginBottom: '8px' }}>
                        🧘 Andrew Huberman 博士推薦：20 分鐘無睡眠深層休息 (NSDR) 核心準則
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px', marginTop: '10px' }}>
                        <div style={{ background: '#ffffff', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                            <div style={{ fontSize: '12px', fontWeight: '800', color: '#047857', marginBottom: '4px' }}>
                                ✅ 推薦神經修復動作
                            </div>
                            <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '11.5px', color: '#475569', lineHeight: 1.7 }}>
                                <li>閉目做生理性嘆息（兩次吸氣，一次緩慢長呼氣）。</li>
                                <li>遠眺窗外 20 公尺以上開闊視野，放鬆睫狀肌與縮瞳肌。</li>
                                <li>慢速散步並補充 300ml 電解質溫水。</li>
                            </ul>
                        </div>
                        <div style={{ background: '#fef2f2', padding: '12px', borderRadius: '10px', border: '1px solid #fecaca' }}>
                            <div style={{ fontSize: '12px', fontWeight: '800', color: '#991b1b', marginBottom: '4px' }}>
                                🛑 致命禁忌（避免多巴胺劫持）
                            </div>
                            <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '11.5px', color: '#7f1d1d', lineHeight: 1.7 }}>
                                <li><strong>嚴禁看社群媒體或短影音：</strong>強烈聲光刺激會搶先榨乾前額葉多巴胺儲備。</li>
                                <li><strong>嚴禁即時查看大量訊息：</strong>會迫使大腦維持高警覺焦慮狀態，阻斷膠淋巴代謝。</li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}

            {selectedTab === 'calc' && (
                <div style={{ background: '#f8fafc', padding: '18px', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '14px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '800', color: '#1e293b' }}>
                            設定今日專注起跑時間：
                        </span>
                        <input
                            type="time"
                            value={workStart}
                            onChange={(e) => setWorkStart(e.target.value)}
                            style={{
                                padding: '6px 12px',
                                borderRadius: '8px',
                                border: '1.5px solid #0284c7',
                                fontSize: '13px',
                                fontWeight: '800',
                                color: '#0369a1',
                                background: '#fff'
                            }}
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
                        <div style={{ background: '#ffffff', padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                            <div style={{ fontSize: '10.5px', color: '#64748b' }}>🛫 入定啟動</div>
                            <div style={{ fontSize: '14px', fontWeight: '850', color: '#3b82f6' }}>{times.start} ~ {times.flowStart}</div>
                        </div>
                        <div style={{ background: '#ffffff', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #10b981' }}>
                            <div style={{ fontSize: '10.5px', color: '#047857' }}>⚡ 深度心流黃金區</div>
                            <div style={{ fontSize: '14px', fontWeight: '850', color: '#059669' }}>{times.flowStart} ~ {times.flowEnd}</div>
                        </div>
                        <div style={{ background: '#ffffff', padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                            <div style={{ fontSize: '10.5px', color: '#64748b' }}>⚠️ 疲勞整理</div>
                            <div style={{ fontSize: '14px', fontWeight: '850', color: '#f59e0b' }}>{times.flowEnd} ~ {times.fadeEnd}</div>
                        </div>
                        <div style={{ background: '#ffffff', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #8b5cf6' }}>
                            <div style={{ fontSize: '10.5px', color: '#6d28d9' }}>🧘 NSDR 修復谷值</div>
                            <div style={{ fontSize: '14px', fontWeight: '850', color: '#7c3aed' }}>{times.fadeEnd} ~ {times.breakEnd}</div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

/**
 * 17. 查理·蒙格多元思維模型柵格網 (Munger Latticework Diagram)
 */
export function MungerLatticeworkDiagram({ language = 'zh' }) {
    const [selectedDiscipline, setSelectedDiscipline] = useState('all');

    const disciplines = [
        {
            id: 'physics',
            name: language === 'zh' ? '物理學 (Physics)' : 'Physics',
            icon: Zap,
            color: '#f59e0b',
            models: [
                { name: '熱力學第二定律 (熵增)', desc: '封閉系統必然走向混亂與退化，唯有從外部注入負熵流（持續學習與自律）才能維持秩序。' },
                { name: '臨界質量 (Critical Mass)', desc: '事物必須積累至特定門檻才會發生連鎖反應。知識的複利爆發同樣需要漫長的無形積累。' },
                { name: '槓桿原理 (Leverage)', desc: '找準支點以極小力量撬動巨大重物。在學習中，代碼、資本、心智模型就是認知槓桿。' }
            ]
        },
        {
            id: 'biology',
            name: language === 'zh' ? '生物學 (Biology)' : 'Biology',
            icon: Activity,
            color: '#10b981',
            models: [
                { name: '自然選擇與適應 (Evolution)', desc: '適者生存而非強者生存。根據環境變革迅速重構自己的技能組合與認知範式。' },
                { name: '生態位特化 (Niche Specialization)', desc: '避免在同一個高度同質化的紅海賽道死磕，透過兩到三種獨特技能跨界交叉定義新賽道。' },
                { name: '突觸可塑性 (Neuroplasticity)', desc: '大腦結構受經驗持續重塑，沒有天生不可突破的天花板，挑戰難度是神經重組的催化劑。' }
            ]
        },
        {
            id: 'math',
            name: language === 'zh' ? '數學 (Mathematics)' : 'Mathematics',
            icon: BarChart3,
            color: '#3b82f6',
            models: [
                { name: '複利效應 (Compounding)', desc: '世界上最強大的自然力量。微小的每日持續進步在時間維度下帶來萬倍差距。' },
                { name: '貝氏逆機率 (Bayesian Updating)', desc: '根據新獲得的客觀證據，主動更新先驗信念，拒絕一成不變的頑固執念。' },
                { name: '常態分佈 vs 冪律分佈', desc: '認清知識回報與創新的非對稱性，在關鍵的少數冪律節點傾注 80% 的資源。' }
            ]
        },
        {
            id: 'psychology',
            name: language === 'zh' ? '心理學 (Psychology)' : 'Psychology',
            icon: Brain,
            color: '#ec4899',
            models: [
                { name: '承諾與一致性偏誤', desc: '公開承諾會迫使自我行為與之保持一致。善用此偏誤建立公開學習契約以戰勝拖延。' },
                { name: '激勵超級反應偏誤', desc: '永遠不要低估激勵機制的威力。為自己的微小里程碑設置立即且可預測的多巴胺反饋。' },
                { name: '社會認同與從眾效應', desc: '進入高認知密度的同儕圈層，利用環境的集體引力自動拉升個人認知底線。' }
            ]
        },
        {
            id: 'engineering',
            name: language === 'zh' ? '工程學 (Engineering)' : 'Engineering',
            icon: Workflow,
            color: '#8b5cf6',
            models: [
                { name: '冗餘備份原則 (Redundancy)', desc: '關鍵系統必須有容錯空間與備份機制。構建雙鏈知識庫與本地筆記副本，防止單點崩潰。' },
                { name: '反饋調節迴路 (Feedback Loops)', desc: '沒有及時反饋的系統必然失控。學習必須設置快速自測與公開輸出反饋環節。' },
                { name: '斷裂點與安全邊際 (Margin of Safety)', desc: '在評估時間與記憶負荷時預留 30% 緩衝區，絕不將工作記憶壓到崩潰極限。' }
            ]
        }
    ];

    const filtered = selectedDiscipline === 'all'
        ? disciplines
        : disciplines.filter(d => d.id === selectedDiscipline);

    return (
        <div style={{
            background: 'var(--card-bg, #ffffff)',
            borderRadius: '18px',
            padding: '24px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Compass size={20} />
                    </div>
                    <div>
                        <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '850', color: 'var(--text, #1e293b)' }}>
                            {language === 'zh' ? '查理·蒙格多元思維模型柵格網 (Munger Latticework)' : 'Charlie Munger\'s Mental Model Latticework'}
                        </h4>
                        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>
                            {language === 'zh' ? '「在手握鐵錘的人眼中，滿世界都是釘子。」—— 融合 5 大基礎學科建構無懈可擊的認知防護網' : '"To the man with only a hammer, every problem looks like a nail."'}
                        </p>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <button
                        onClick={() => setSelectedDiscipline('all')}
                        style={{
                            padding: '5px 12px',
                            borderRadius: '8px',
                            fontSize: '11px',
                            fontWeight: '700',
                            border: selectedDiscipline === 'all' ? '1px solid #d97706' : '1px solid #cbd5e1',
                            background: selectedDiscipline === 'all' ? '#fef3c7' : 'transparent',
                            color: selectedDiscipline === 'all' ? '#b45309' : 'var(--text-secondary, #475569)',
                            cursor: 'pointer'
                        }}
                    >
                        {language === 'zh' ? '🌐 全景柵格 (All)' : 'All'}
                    </button>
                    {disciplines.map(d => (
                        <button
                            key={d.id}
                            onClick={() => setSelectedDiscipline(d.id)}
                            style={{
                                padding: '5px 10px',
                                borderRadius: '8px',
                                fontSize: '11px',
                                fontWeight: '700',
                                border: selectedDiscipline === d.id ? `1px solid ${d.color}` : '1px solid #cbd5e1',
                                background: selectedDiscipline === d.id ? `${d.color}15` : 'transparent',
                                color: selectedDiscipline === d.id ? d.color : 'var(--text-secondary, #475569)',
                                cursor: 'pointer'
                            }}
                        >
                            {d.name.split(' ')[0]}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                {filtered.map(d => {
                    const IconComp = d.icon;
                    return (
                        <div key={d.id} style={{ background: '#f8fafc', borderRadius: '14px', padding: '16px', border: `1.5px solid ${d.color}35` }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                <div style={{ width: '28px', height: '28px', borderRadius: '7px', background: d.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <IconComp size={16} />
                                </div>
                                <div style={{ fontSize: '14px', fontWeight: '850', color: '#1e293b' }}>
                                    {d.name}
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {d.models.map((m, mIdx) => (
                                    <div key={mIdx} style={{ background: '#ffffff', borderRadius: '10px', padding: '10px 12px', border: '1px solid #e2e8f0' }}>
                                        <div style={{ fontSize: '12px', fontWeight: '800', color: d.color, marginBottom: '3px' }}>
                                            🔹 {m.name}
                                        </div>
                                        <div style={{ fontSize: '11px', color: '#475569', lineHeight: 1.55 }}>
                                            {m.desc}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div style={{ marginTop: '16px', padding: '12px 16px', background: '#fffbeb', borderRadius: '10px', border: '1px solid #fde68a', fontSize: '11.5px', color: '#92400e', lineHeight: 1.6 }}>
                💡 <strong>蒙格柵格乘數效應：</strong>單一模型容易陷入偏執（例如純生物學家看一切皆是基因進化，純經濟學家看一切皆是金錢激勵）。唯有將物理的「臨界質量」、數學的「貝氏定理」、工程的「安全邊際」與心理學的「認知偏誤」交織成三維柵格，認知盲區才能被徹底瓦解！
            </div>
        </div>
    );
}
