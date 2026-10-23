// 學習科學與認知底層邏輯全景框架核心資料模組 (v2.5 終極旗艦版)
// The Science of Learning & Cognitive Framework System Core Data (v2.5 Ultimate)

export const LEARNING_DIMENSIONS = [
    {
        id: 'neuroscience',
        code: 'DIM-01',
        title: { zh: '腦科學與神經認知底層', en: 'Neuroscience of Learning' },
        subtitle: { zh: '大腦結構、神經可塑性與認知能量調度', en: 'Brain Structures, Neuroplasticity & Cognitive Allocation' },
        icon: 'Brain',
        color: '#8b5cf6',
        gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
        accentBg: '#f5f3ff',
        borderColor: '#c4b5fd',
        tag: '生物物理基礎',
        coreConcept: {
            zh: '學習在大腦中的物理實質，是突觸的重塑、神經元連結的強化以及神經軸突髓鞘質（Myelin）的增生。理解大腦的生物節奏與能量限制，才能避免無效疲勞，實現指數級學習複利。',
            en: 'The biological essence of learning is synaptic plasticity, neural rewiring, and myelin insulation along axons. Understanding biological limits unlocks exponential learning.'
        },
        scientificFormula: 'ΔSynapticStrength = f(LTP × Repetition) ÷ ExtraneousNoise',
        mechanisms: [
            {
                name: { zh: '神經可塑性與赫布定律 (Hebbian Learning)', en: 'Neuroplasticity & Hebbian Synaptic Plasticity' },
                desc: {
                    zh: '「同步發射的神經元連結在一起 (Neurons that fire together, wire together)」。成年大腦具備終身動態自塑能力。每次深度思考與挑戰性操練，都在刺激突觸生長、強化神經電位傳導效率（長期增益效應 LTP）。',
                    en: 'The adult brain retains lifelong neuroplasticity. Deliberate practice stimulates synaptic growth and increases neural transmission efficiency via Long-Term Potentiation (LTP).'
                }
            },
            {
                name: { zh: '雙模式思考：專注模式 vs 發散模式', en: 'Dual-Thinking Modes: Focused vs. Diffuse' },
                desc: {
                    zh: '芭芭拉·歐克莉《學習如何學習》核心：專注模式（前額葉皮質緊繃）負責嚴密邏輯運算與細節攻堅；發散模式（預設模式網絡 DMN）在散步、沐浴、冥想或微睡時啟動，負責跨腦區概念跳躍與頓悟式靈感誕生。',
                    en: 'Focused mode drives intensive linear problem-solving, while diffuse mode (Default Mode Network) connects distant neural territories during relaxation to trigger breakthroughs.'
                }
            },
            {
                name: { zh: '雙系統認知架構：系統 1 與系統 2', en: 'Dual-Process Cognitive Architecture: System 1 & 2' },
                desc: {
                    zh: '康納曼《快思慢想》基石。系統 1（快思）自動直覺、能耗極低但充滿認知偏誤；系統 2（慢想）理性嚴謹、能耗巨大且極易疲勞。學習的終極目標，就是將系統 2 的深度思維，透過刻意練習淬鍊為系統 1 的精準直覺。',
                    en: 'System 1 is fast, automatic, and biased; System 2 is slow, analytical, and energy-depleting. True mastery crystallizes deliberate System 2 operations into intuitive System 1 heuristics.'
                }
            },
            {
                name: { zh: '神經遞質網絡：多巴胺、去甲腎上腺素與乙醯膽鹼', en: 'Neuromodulators: Dopamine, Norepinephrine & Acetylcholine' },
                desc: {
                    zh: '去甲腎上腺素點燃高度警覺與聚焦；乙醯膽鹼精確標記當下活躍的神經元突觸；多巴胺則在「預期突破與即將解鎖新知」時大量釋放，修補突觸路徑並注入持續探索的心智動力。',
                    en: 'Norepinephrine triggers acute vigilance, acetylcholine illuminates target synapses, and dopamine surges upon anticipating mastery to reinforce neural reward pathways.'
                }
            },
            {
                name: { zh: '睡眠、膠淋巴系統與長效記憶固化', en: 'Sleep Architecture, Glymphatic Clearance & Consolidation' },
                desc: {
                    zh: '深層慢波睡眠與快速動眼期（REM）期間，大腦膠淋巴系統運作，腦脊液沖洗代謝廢物（如 β-類澱粉蛋白）；海馬迴則如投影機般高頻重播白天經驗，將短期記憶移轉固化至大腦皮質長效儲存。熬夜等於主動破壞大腦硬碟。',
                    en: 'During deep NREM and REM sleep, the glymphatic system clears metabolic toxins while the hippocampus replays waking neural sequences to consolidate memories into the neocortex.'
                }
            }
        ],
        traps: [
            {
                trap: { zh: '疲勞戰術與通宵熬夜苦讀 (睡眠借貸陷阱)', en: 'Sleep Deprivation & False Hustle' },
                solution: { zh: '睡眠不是學習的停止，而是記憶固化與突觸修剪（Synaptic Pruning）的關鍵生理工序。每天必須確保 7 至 8 小時的高品質睡眠週期。', en: 'Sleep is active biological consolidation. Safeguard 7-8 hours of uninterrupted restorative sleep cycles.' }
            },
            {
                trap: { zh: '持續緊繃、不給大腦發散留白', en: 'Continuous Cognitive Strain without Diffuse Breathers' },
                solution: { zh: '前額葉專注 25-50 分鐘後，務必切換為無螢幕漫步、深呼吸或閉目發呆 5-10 分鐘，啟動預設模式網絡整合深層概念組塊。', en: 'Alternate 25-50 min focused sprints with screen-free diffuse wandering to let subconscious neural networks percolate.' }
            },
            {
                trap: { zh: '連續長時間刷題進入偽專注 (注意力邊際效益遞減)', en: 'Mindless Grinding Past Cognitive Drop-off' },
                solution: { zh: '遵循超晝夜節律（Ultradian Rhythm），單次深度工作上限不超過 90 分鐘，及時補充水分與電解質，保護前額葉葡萄糖儲備。', en: 'Cap focus sprints at 90 minutes. Replenish glucose and hydration to protect prefrontal executive resources.' }
            }
        ],
        actionProtocols: [
            {
                title: { zh: '90 分鐘人體生理節律聚焦律動 (Ultradian Rhythm)', en: 'Ultradian Rhythm Deep Work Protocol' },
                step: { zh: '依循大腦 90 分鐘專注上限波段，進入深度心流；隨後強制進行 10-15 分鐘無螢幕、純放空的發散模式漫步，重啟認知能量。', en: 'Align deep focus with 90-minute ultradian cycles, immediately followed by 10-15 minutes of non-screen diffuse recovery.' }
            },
            {
                title: { zh: '微多巴胺回饋階梯設計 (Micro-Dopamine Stacking)', en: 'Micro-Dopamine Reward Stacking' },
                step: { zh: '將令人望而生畏的龐大主題，拆解為 10-15 分鐘即可驗證的微任務。每攻克一題即刻打勾，主動誘發大腦內在多巴胺獎賞迴路。', en: 'Deconstruct massive chapters into 10-15 minute verifiable wins. Check off tasks immediately to trigger natural dopamine reinforcements.' }
            },
            {
                title: { zh: '發散模式尤里卡漫步法 (Diffuse Eureka Walk)', en: 'Diffuse Eureka Walking Protocol' },
                step: { zh: '遭遇難解瓶頸時立即停止盯螢幕，外出進行無手機漫步 15 分鐘，放空前額葉，允許預設模式網絡 (DMN) 跨腦區自由聯想。', en: 'Stop staring at roadblocks; embark on a 15-minute phone-free walk to unleash subconscious DMN synthesis.' }
            }
        ],
        bookCodes: ['S1-43', 'S4-28', 'S1-81', 'S5-58', 'S5-43', 'S4-88', 'S5-39', 'S1-61', 'S1-62']
    },
    {
        id: 'memory',
        code: 'DIM-02',
        title: { zh: '記憶編碼與科學提取', en: 'Memory & Retention Science' },
        subtitle: { zh: '艾賓浩斯遺忘曲線、主動回想與認知負荷管理', en: 'Ebbinghaus Curve, Active Recall & Cognitive Load Theory' },
        icon: 'Zap',
        color: '#0284c7',
        gradient: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
        accentBg: '#f0f9ff',
        borderColor: '#7dd3fc',
        tag: '資訊存取引擎',
        coreConcept: {
            zh: '記憶不是硬碟錄像，而是一次又一次的神經重構。越費力提取的資訊，在大腦中烙印的神經連結越堅固；反覆重讀只是製造「熟悉的認知假象」，主動提取（Active Recall）才是神經強化的王道。',
            en: 'Memory is neural reconstruction, not static recording. Desirable difficulty and retrieval practice forge indomitable neural circuits, overcoming the fluency illusion.'
        },
        scientificFormula: 'R = e^(-t/S) (艾賓浩斯保留率方程：間隔提取令記憶強度 S 指數級提升)',
        mechanisms: [
            {
                name: { zh: '提取練習效應 (The Testing Effect)', en: 'Retrieval Practice & Testing Effect' },
                desc: {
                    zh: '《超牢記憶法》(Make It Stick) 實證：從記憶中費力「調取」資訊的動作，比重新「閱讀輸入」更能大幅倍增長期記憶保留率。合上書本、自我提問、口述闡述，能讓神經提取路徑愈發寬闊。',
                    en: 'Active retrieval from long-term memory strengthens neural retrieval pathways significantly more than passive re-reading or highlighted review.'
                }
            },
            {
                name: { zh: '間隔重複與抗遺忘節奏 (Spaced Repetition)', en: 'Spaced Repetition & Spacing Effect' },
                desc: {
                    zh: '艾賓浩斯曲線表明新知識在 24 小時內會遺忘高達 70%。若在即將遺忘的臨界點（第 1 天、第 3 天、第 7 天、第 15 天）進行主動提取，大腦會將該突觸標記為「生存攸關」，升級為永久儲存。',
                    en: 'Spacing review sessions across expanding intervals forces the brain to re-consolidate fading memory traces into stable long-term semantic structures.'
                }
            },
            {
                name: { zh: '交錯練習與模式識別 (Interleaved Practice)', en: 'Interleaved Practice vs. Blocking' },
                desc: {
                    zh: '不要連續數小時只操練同一題型（區塊練習）。交錯穿插練習不同類型的問題，會迫使大腦訓練高階的「模式辨識與情境鑑別力」，學會判斷問題的底層結構而非表面特徵。',
                    en: 'Interleaving distinct but related problem types trains pattern recognition and adaptive discrimination between underlying structural principles.'
                }
            },
            {
                name: { zh: '認知負荷理論 (Cognitive Load Theory)', en: 'Cognitive Load & Working Memory' },
                desc: {
                    zh: '約翰·斯威勒（John Sweller）提出：人類工作記憶僅能同時乘載 4±1 個資訊組塊。學習時必須消滅「外在無效負荷」（雜亂介面、噪音），合理調節「內在難度」，將心智帶寬保留給「關聯負荷」（基模建構）。',
                    en: 'Working memory can hold only 4±1 chunks. Streamline extraneous cognitive load to maximize germane load for rich mental schema construction.'
                }
            },
            {
                name: { zh: '雙重編碼與空間表徵 (Dual-Coding Theory)', en: 'Dual-Coding Theory & Spatial Mnemonics' },
                desc: {
                    zh: '佩維奧（Allan Paivio）證實：人類大腦分別以「語義系統（文字概念）」與「非語言系統（圖像空間）」獨立編碼。將抽象理論轉化為空間結構圖、心智模型或圖解隱喻，能在大腦中建立雙重索引檢索通路。',
                    en: 'Encoding concepts simultaneously through linguistic propositions and spatial visualizations generates redundant, resilient cognitive retrieval paths.'
                }
            }
        ],
        traps: [
            {
                trap: { zh: '反覆劃線與重複刷書 (流暢度假象 Fluency Illusion)', en: 'Passive Highlighting & Fluency Illusion' },
                solution: { zh: '劃線只帶來「我看懂了」的眼睛辨識錯覺。看完一個小節立刻蓋上書，用紙筆憑記憶默寫出 3 個核心本質要點。', en: 'Replace passive highlighting with closed-book retrieval: write down 3 key takeaways entirely from memory.' }
            },
            {
                trap: { zh: '考前突擊死記硬背 (短期填鴨 Cramming)', en: 'Massed Cramming Session' },
                solution: { zh: '突擊只將資訊暫存於脆弱的工作記憶，考完 48 小時內消逝殆盡。透過 Anki 或間隔排程，將複習精力分散於數週進行。', en: 'Distribute revision across weeks using spaced intervals or flashcard systems for durable long-term retention.' }
            },
            {
                trap: { zh: '單純機械抄寫書中原話 (低認知負荷偽勤奮)', en: 'Verbatim Transcription Pseudo-Work' },
                solution: { zh: '禁絕原話謄抄！強迫自己用自己的話（大白話）重新組織語句，進行意義編碼。', en: 'Ban verbatim transcription. Rephrase insights using your own vernacular to induce semantic elaboration.' }
            }
        ],
        actionProtocols: [
            {
                title: { zh: '3 步白紙閉卷自檢法 (Closed-Book Recall)', en: '3-Step Closed-Book Active Recall Protocol' },
                step: { zh: '閱讀小節 ➔ 蓋上書本，在一張白紙上默繪心智骨架與核心推論 ➔ 翻開書本比對漏失處，標記並強化認知盲區。', en: 'Read section ➔ Close book and diagram core concepts from memory on blank paper ➔ Reopen to calibrate omissions.' }
            },
            {
                title: { zh: '萊特納五階間隔複習盒 (Leitner Box System)', en: 'Leitner Expanding Box Protocol' },
                step: { zh: '依難易度將知識卡片依 1 天、3 天、7 天、14 天、30 天推進；答錯一張即刻退回第 1 盒，確保薄弱環節被高頻淬鍊。', en: 'Promote cards across 1, 3, 7, 14, 30 day intervals upon correct recall; demote failed cards back to Box 1 immediately.' }
            },
            {
                title: { zh: '問題導向式自測卡建構 (Question-First Flashcards)', en: 'Question-First Flashcard Architecture' },
                step: { zh: '不做「正面概念 / 背面定義」的死板卡片，而是寫下「真實棘手情境題 / 破局底層模型」，強迫大腦在問題情境中檢索知識。', en: 'Author situational challenge cards rather than rote vocabulary cards to trigger context-dependent retrieval.' }
            }
        ],
        bookCodes: ['S4-84', 'S4-80', 'S4-83', 'VW-03', 'S1-47', 'S1-48', 'S4-78']
    },
    {
        id: 'mindset',
        code: 'DIM-03',
        title: { zh: '成長心態與內在驅動', en: 'Growth Mindset & Inner Drive' },
        subtitle: { zh: '刻意練習、抗挫心理韌性與行為微習慣系統', en: 'Deliberate Practice, Resilience & Atomic Habit Loop' },
        icon: 'Flame',
        color: '#ea580c',
        gradient: 'linear-gradient(135deg, #f97316 0%, #c2410c 100%)',
        accentBg: '#fff7ed',
        borderColor: '#fdba74',
        tag: '心理與能量驅動',
        coreConcept: {
            zh: '卓越從非天賦所賜，而是正確心智模型與刻意練習累積的產物。將挫折與犯錯視為大腦突觸正在生長的客觀生物訊號，構建不依賴意志力的原子習慣系統，是終身成長的永動發動機。',
            en: 'Mastery is not gifted; it is sculpted through deliberate practice and identity-based habit loops. Failure is merely biological feedback of synaptic growth.'
        },
        scientificFormula: 'Mastery = DeliberatePractice(StretchZone) × ImmediateFeedback × Resilience',
        mechanisms: [
            {
                name: { zh: '成長型心態 vs 固定型心態 (Growth Mindset)', en: 'Growth vs. Fixed Mindset Dynamics' },
                desc: {
                    zh: '卡蘿·杜維克（Carol Dweck）發現：固定型心態深信天賦不可改變，將困難視為能力不足的羞辱而逃避；成長型心態深信神經網路具備演化能力，將「感到艱澀卡關」視為大腦正在擴展心智頻寬的黃金信號。',
                    en: 'Growth mindset reframes challenges and mistakes as indispensable biological evidence that neural circuits are expanding and adapting.'
                }
            },
            {
                name: { zh: '刻意練習與心理表徵 (Deliberate Practice)', en: 'Deliberate Practice & Mental Representations' },
                desc: {
                    zh: '安德斯·艾利克森《刻意練習》：單純重複一萬小時只是機械平庸。卓越的練習必須位於「舒適圈邊緣（學習區）」、具備明確具體的微技能目標、獲取即時精確反饋，並在腦中構建高解析度的「心理表徵」。',
                    en: 'Deliberate practice demands training at the edge of comfort, targeting micro-skills, seeking immediate feedback, and building rich mental representations.'
                }
            },
            {
                name: { zh: '心流通道黃金比例 (The Flow Channel)', en: 'Csikszentmihalyi Flow State Dynamics' },
                desc: {
                    zh: '契克森米哈伊提出：當「任務挑戰難度」剛好比「當前個人技能」高出約 4% 時，自我意識消融、時間感知扭曲，個體進入極致專注的心流境地。難度過高產生焦慮，難度過低產生無聊。',
                    en: 'Flow emerges at the sweet spot where task difficulty slightly exceeds personal skill by ~4%, dissolving self-doubt into deep absorption.'
                }
            },
            {
                name: { zh: '原子習慣四步閉環 (The Atomic Habit Loop)', en: 'The Atomic Habit Loop (Clear)' },
                desc: {
                    zh: '詹姆斯·克利爾法則：提示（顯而易見）➔ 渴望（具吸引力）➔ 回應（簡便易行，2 分鐘定律）➔ 獎勵（即刻滿足）。永遠不要依賴易枯竭的意志力，而要依賴精心設計的無阻力環境。',
                    en: 'Cue, Craving, Response, and Reward. Eliminate friction using the 2-minute rule and anchor new study habits onto existing daily routines.'
                }
            },
            {
                name: { zh: '情緒調節與拖延本質 (Emotional Regulation)', en: 'Procrastination as Emotional Defense' },
                desc: {
                    zh: '拖延從來不是時間管理問題，而是杏仁核主導的情緒防衛機制（對無聊、挫敗感、未知恐懼的逃避）。學會認知重評（Cognitive Reappraisal），先做 2 分鐘打破靜摩擦力。',
                    en: 'Procrastination is an amygdala-driven emotional defense against perceived discomfort and perfectionism, dissolved by lowering the starting threshold.'
                }
            }
        ],
        traps: [
            {
                trap: { zh: '追求完美主義導致的癱瘓性拖延', en: 'Perfectionist Paralysis' },
                solution: { zh: '完成遠勝於完美。啟動「粗糙初稿原則 (Embrace a rough first draft)」，先寫下或做完最粗糙的 2 分鐘版本打破心智僵局。', en: 'Lower starting barriers: embrace an imperfect 2-minute draft to overcome cognitive inertia.' }
            },
            {
                trap: { zh: '在舒適圈內的低效自我感動 (偽刻意練習)', en: 'Mindless Repetition within Comfort Zone' },
                solution: { zh: '停止反覆做自己早就會的題目。主動挑選讓自己感到「微卡頓、需動腦」的邊界題，追求外部精準指標的反饋。', en: 'Leave the effortless comfort zone; target the 5% error zone where real skill acquisition takes place.' }
            },
            {
                trap: { zh: '忽視環境摩擦力、單純硬扛意志力', en: 'Willpower Depletion Trap' },
                solution: { zh: '消除啟動阻力：把學習工具與書籍預先攤開在書桌正中央，將手機鎖在另一個房間，讓正確行為阻力趨近於零。', en: 'Optimize behavioral physics: place target materials in plain sight and isolate distraction sources.' }
            }
        ],
        actionProtocols: [
            {
                title: { zh: '習慣堆疊與 2 分鐘啟動公式 (Habit Stacking)', en: 'Identity Habit Stacking Formula' },
                step: { zh: '「在［每天必然發生的固定動作］之後，我會［花 2 分鐘打開筆記默寫一條核心模型］」，讓行為阻力無限接近於零。', en: 'Apply formula: "After [Current Habit], I will [study deliberately for 2 minutes]." Make initial friction zero.' }
            },
            {
                title: { zh: '微挫折成長型自我對話卡 (Growth Reframing)', en: 'Growth Reframing Self-Talk' },
                step: { zh: '當想說「這太難我學不會」時，強制替換為：「我只是『尚未』掌握它，這正是我大腦神經元建立新連結的物理過程。」', en: 'Replace "I cannot do this" with "I haven\'t mastered this yet; my neural circuits are actively rewiring."' }
            },
            {
                title: { zh: '微技能邊界 5% 攻堅清單 (5% Stretch Drilling)', en: '5% Stretch Zone Micro-Drill' },
                step: { zh: '在日常練習中，鎖定那 5% 讓自己經常出錯的盲點，連續進行 5 次隔離專項突破，直至心理表徵清晰穩固。', en: 'Isolate the specific 5% error-prone sub-skill; execute 5 deliberate micro-reps until effortless.' }
            }
        ],
        bookCodes: ['S1-10', 'S1-41', 'S2-11', 'S3-87', 'S4-87', 'S4-89', 'S1-65', 'S4-07', 'S4-77']
    },
    {
        id: 'mental_models',
        code: 'DIM-04',
        title: { zh: '學習哲學與心智模型', en: 'Philosophy & Mental Models' },
        subtitle: { zh: '蒙格思維格柵、元認知監控與反脆弱思維', en: 'Munger Latticework, Metacognition & Antifragility' },
        icon: 'Compass',
        color: '#16a34a',
        gradient: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
        accentBg: '#f0fdf4',
        borderColor: '#86efac',
        tag: '認知操作系統',
        coreConcept: {
            zh: '「在手裡拿著鐵鎚的人看來，每個問題都長得像釘子。」只有跨學科構建 80-90 個重大思維模型格柵，才能突破單一學科的認知盲點，穿透紛擾複雜現象，直達事物的本質常識。',
            en: 'To avoid the man with a hammer syndrome, assemble a multidisciplinary latticework of fundamental mental models to perceive reality without distortions.'
        },
        scientificFormula: 'Wisdom = MultidisciplinaryLatticework(Math + Physics + Bio + Psych) × Metacognition',
        mechanisms: [
            {
                name: { zh: '多元思維模型格柵 (Munger Latticework)', en: 'Multidisciplinary Mental Latticework' },
                desc: {
                    zh: '查理·蒙格終身推崇：從數學（機率、複利、排列組合）、物理（臨界點、力矩、熵增）、生物（自然選擇、生態位）、心理（認知偏差、激勵反應）汲取核心模型，交織為立體思考框架。',
                    en: 'Synthesize foundational principles from physics, evolutionary biology, math, and psychology into an interconnected analytical latticework.'
                }
            },
            {
                name: { zh: '元認知監控與思維校準 (Metacognition)', en: 'Metacognitive Executive Monitoring' },
                desc: {
                    zh: '「對自己思考過程的再審視與批判」。抽離至第三人稱視角，審視自己的心智運行：「我是真正理解因果邏輯，還是只是被作者的文筆說服？我的推論中隱藏了哪些未經驗證的默認假設？」',
                    en: 'Thinking about thinking: the metacognitive ability to monitor, audit, and calibrate one\'s own reasoning paths and cognitive biases.'
                }
            },
            {
                name: { zh: '逆向思維 (Inversion: Invert, Always Invert)', en: 'Inversion Thinking (Jacobi & Munger)' },
                desc: {
                    zh: '數學家雅可比名言。與其苦思「怎樣才能高效學好一門學問」，不如先徹底研究：「怎樣的學習習慣能確保我思維僵化、迅速忘光、成為半吊子？」列出所有致命毒藥並徹底避開，成就自然水到渠成。',
                    en: 'Solve problems backwards: investigate thoroughly what guarantees failure, and rigorously eliminate those catastrophic pitfalls.'
                }
            },
            {
                name: { zh: '科學家心態 (The Scientist Mindset)', en: 'The Scientist Mindset (Grant)' },
                desc: {
                    zh: '亞當·格蘭特《逆思維》：拋棄傳教士（捍衛既有教條）、檢察官（猛烈攻擊他人謬誤）或政客（迎合群體認同）心態；以科學家精神將自身知識視為待檢驗的「暫時性假說」，為發現自己過去的錯誤而歡呼。',
                    en: 'Reject preacher, prosecutor, and politician postures; embrace the scientist mindset that treats opinions as hypotheses eager to be disproven.'
                }
            },
            {
                name: { zh: '反脆弱知識習得 (Antifragility)', en: 'Antifragile Knowledge Acquisition' },
                desc: {
                    zh: '納西姆·塔雷伯概念：脆弱系統畏懼擾動與壓力；反脆弱系統則能從隨機波動、阻力與錯誤中汲取能量、自我增強。在學習中主動尋找難以解答的反例與悖論，是認知架構升級的最佳催化劑。',
                    en: 'Design learning systems that gain from disorder and contradictions, using disconfirmed beliefs as raw fuel for conceptual expansion.'
                }
            }
        ],
        traps: [
            {
                trap: { zh: '單一學科鐵鎚人綜合症 (專業傲慢盲點)', en: 'Man with a Hammer Syndrome' },
                solution: { zh: '強迫自己用至少 3 種完全跨領域的學科模型（如演化生物學、熱力學熵增、微觀經濟激勵）重新解釋同一問題。', en: 'Force yourself to explain a single complex issue using foundational models from three disparate fields.' }
            },
            {
                trap: { zh: '達克效應愚昧山丘 (不知己不知)', en: 'Dunning-Kruger Peak of Mount Stupid' },
                solution: { zh: '當感覺某領域「太簡單了、全懂了」時，立刻去解答該領域頂級專家的經典難題，讓現實數據給予清醒校準。', en: 'Calibrate confidence against rigorous external benchmarks or expert peer review to expose blind spots.' }
            },
            {
                trap: { zh: '確認偏誤與信息繭房 (Confirmation Bias)', en: 'Confirmation Bias & Echo Chamber' },
                solution: { zh: '主動尋找最強有力的反方論點，建立「紅隊對抗思維 (Red Teaming)」，直到能比對手更精彩地陳述其論據為止。', en: 'Steel-man opposing viewpoints until you can articulate their arguments better than they do.' }
            }
        ],
        actionProtocols: [
            {
                title: { zh: '事前剖析逆向失敗清單 (Pre-Mortem Failure Audit)', en: 'Pre-Mortem Failure Audit Protocol' },
                step: { zh: '在開始一項新技能學習前，寫下「未來 3 個月內可能導致這次學習徹底流產的 5 種致命錯誤」，並為每一條設立防禦防線。', en: 'Draft the 5 fastest pathways to complete learning failure before starting, and install concrete guardrails.' }
            },
            {
                title: { zh: '跨學科模型隱喻遷移筆記 (Latticework Mapping)', en: 'Cross-Disciplinary Analogy Mapping' },
                step: { zh: '在讀書筆記中強制建立一個專欄：「這個概念與物理/生物/經濟學中的哪個根本定律互相印證？」鍛鍊心智格柵聯網。', en: 'Add a mandatory section in study notes: "How does this concept map to principles in physics, biology, or economics?"' }
            },
            {
                title: { zh: '林迪效應經典書單過濾器 (Lindy Classic Filter)', en: 'Lindy Effect Classic Filter' },
                step: { zh: '優先研讀出版超過 10 年仍被奉為經典的源頭原著，拒絕被轉譯二手快餐文章稀釋認知能量。', en: 'Dedicate 80% of reading time to classics surviving over a decade to ingest high-purity intellectual signals.' }
            }
        ],
        bookCodes: ['S1-38', 'S3-12', 'S1-37', 'S2-18', 'S1-49', 'S4-20', 'S2-35', 'VS-25']
    },
    {
        id: 'underlying_logic',
        code: 'DIM-05',
        title: { zh: '底層邏輯與系統思考', en: 'Underlying Logic & Systems' },
        subtitle: { zh: '第一性原理、反饋迴路、槓桿解與動態演化', en: 'First Principles, Feedback Loops & High-Leverage Dynamics' },
        icon: 'Layers',
        color: '#dc2626',
        gradient: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
        accentBg: '#fef2f2',
        borderColor: '#fca5a5',
        tag: '本質洞察骨架',
        coreConcept: {
            zh: '「現象是變數，規律是公式，底層邏輯是公理。」事物表象日新月異，但背後支配運行的系統動力學與反饋迴路始終穩定。看懂事物背後的系統結構，才能找到以小博大的最高槓桿點。',
            en: 'Phenomena are transient variables; laws are equations; underlying logic is foundational axioms. Master systemic structures to act on maximum leverage points.'
        },
        scientificFormula: 'Stock(t) = Stock(t0) + ∫[Inflow(s) - Outflow(s)] ds (存量隨時間之積累微分方程)',
        mechanisms: [
            {
                name: { zh: '第一性原理思考 (First Principles Thinking)', en: 'First Principles Deconstruction' },
                desc: {
                    zh: '亞里斯多德與馬斯克推崇：拒絕「按類比推論（別人怎麼做我就怎麼做）」，而是將複雜事物層層剝離至不可爭議的最根本物理真實或數學公理，再從最底層向上演繹構建全新解法。',
                    en: 'Break a system down to its most fundamental, indubitable physical truths and reason upwards, bypassing blind analogical reasoning.'
                }
            },
            {
                name: { zh: '系統動力學：存量、流量與延遲效應', en: 'Systems Thinking: Stocks, Flows & Delays' },
                desc: {
                    zh: '梅多斯《系統思考》：現實是由「存量（長期蓄水池）」、「流量（進出速率）」與「時間延遲」構成的動態網絡。學習成果不是當天線性產生的，而是內在知識存量跨越臨界閥值後的突變相變。',
                    en: 'Systems comprise stocks, flows, delays, and non-linear thresholds. Breakthroughs occur when cumulative internal stock crosses tipping points.'
                }
            },
            {
                name: { zh: '增強迴路與平衡迴路 (Feedback Loops)', en: 'Reinforcing & Balancing Feedback Loops' },
                desc: {
                    zh: '增強迴路（滾雪球效應）帶來指數級爆發，但也可能形成惡性循環；平衡迴路（自動調節抗力）則維持系統穩定，但也形成隱形天花板。優秀學習系統懂得拆除平衡阻力、強化正向增強迴路。',
                    en: 'Reinforcing loops amplify compounding growth, while balancing loops impose systemic resistance. Optimize outcomes by mitigating systemic friction.'
                }
            },
            {
                name: { zh: '尋找系統最高槓桿解 (Strategic Leverage Points)', en: 'High-Leverage Intervention Points' },
                desc: {
                    zh: '在複雜系統中，最直觀、最費力的用力點往往成效最低甚至帶來反作用（如機械式死記硬背）；真正的槓桿點藏在「資訊流通結構」、「底層目標規則」以及「支配系統的心智範式（Paradigms）」。',
                    en: 'Highest systemic leverage lies not in tweaking superficial parameters, but in transforming information structure, rules, and overarching paradigms.'
                }
            },
            {
                name: { zh: '二階思維與貝氏動態更新 (Second-Order & Bayesian)', en: 'Second-Order Thinking & Bayesian Updating' },
                desc: {
                    zh: '一階思維只看眼前即時後果；二階思維追問：「然後呢？三年後這會引發何種連鎖反應？」結合貝氏機率思維，依據先驗機率隨新證據不斷更新認知信念，逼近真實客觀世界。',
                    en: 'First-order thinking asks for immediate results; second-order thinking simulates downstream chain reactions and continuously updates beliefs via Bayes\' theorem.'
                }
            }
        ],
        traps: [
            {
                trap: { zh: '盲目套用成功模版 (類比推論陷阱)', en: 'Copy-Paste Template Syndrome' },
                solution: { zh: '別人的成功是特定環境、機遇與變數的產物。必須用第一性原理剝離特定外在條件，提煉出放諸四海皆準的底層公理。', en: 'Distinguish context-dependent environmental variables from invariant underlying axioms before adopting methods.' }
            },
            {
                trap: { zh: '頭痛醫頭的一階局部修補 (症狀解治標不治本)', en: 'Superficial Symptom Relief' },
                solution: { zh: '繪製因果迴路圖（Causal Loop），識別問題背後是否存在反向平衡迴路，從結構層面解決根本問題。', en: 'Map causal loops to identify root causes and structural balancing bottlenecks rather than applying temporary band-aids.' }
            },
            {
                trap: { zh: '忽視非線性延遲導致的過早放棄 (高原期心態瓦解)', en: 'Impatience with Systemic Delays' },
                solution: { zh: '理解知識存量積累具備「時間延遲 (Delays)」特徵。在冰山浮出水面之前，水面下的融化早已在默默發生。', en: 'Trust non-linear dynamics: understand the threshold lag between unseen stock accumulation and observable results.' }
            }
        ],
        actionProtocols: [
            {
                title: { zh: '5-Why 本質回溯追問沙盤 (5-Whys Root Deconstruction)', en: '5-Whys Root Deconstruction Protocol' },
                step: { zh: '面對任何棘手問題連續追問 5 次「為什麼」，直到抵達無法再拆解的生物物理限制、心理動機或數學規律為止。', en: 'Ask "Why" sequentially five times until uncovering the irreducible first principles governing the scenario.' }
            },
            {
                title: { zh: '決策連鎖反應推演卡 (Second-Order Cascade Matrix)', en: 'Second-Order Cascade Matrix' },
                step: { zh: '在重大學習或事業決策前，列出：1. 直接效果 (T+0)；2. 伴隨副作用 (T+1)；3. 系統各參與者的動態應對與終局平衡 (T+2)。', en: 'Diagram cascading impacts across immediate results (T+0), secondary ripples (T+1), and long-term systemic equilibrium (T+2).' }
            },
            {
                title: { zh: '貝氏先驗信念更新表 (Bayesian Belief Audit)', en: 'Bayesian Belief Calibration Log' },
                step: { zh: '寫下當前核心假設與信心概率 (0-100%)；每當遇到客觀反例或新數據時，強制按貝氏公式更新信念值。', en: 'Log your baseline assumptions with confidence percentages; dynamically adjust probabilities when encountering verified counter-evidence.' }
            }
        ],
        bookCodes: ['S1-02', 'S1-16', 'VS-17', 'VS-25', 'S5-06', 'S2-26', 'S1-18']
    },
    {
        id: 'action_systems',
        code: 'DIM-06',
        title: { zh: '全閉環實踐學習系統', en: 'Closed-Loop Actionable Systems' },
        subtitle: { zh: '費曼學習法、超速學習 9 原則與數位第二大腦', en: 'The Feynman Technique, Ultralearning & Building a Second Brain' },
        icon: 'Workflow',
        color: '#2d6648',
        gradient: 'linear-gradient(135deg, #2d6648 0%, #1b452e 100%)',
        accentBg: '#eaf3ed',
        borderColor: '#86efac',
        tag: '終極工程實踐',
        coreConcept: {
            zh: '「輸入是徒勞，輸出是王道；輸出倒逼輸入，閉環方得複利。」樺澤紫苑研究發現輸入與輸出的黃金比例是 3:7。任何沒有形成「教導、寫作、實踐、交付」的知識，都只是大腦中的短暫資訊垃圾。',
            en: 'Input is futile without output. The golden ratio of learning is 30% consumption to 70% production. Knowledge unapplied is transient cognitive noise.'
        },
        scientificFormula: 'Retention = 0.30(Input) + 0.70(OutputDelivery) × FeedbackLoop',
        mechanisms: [
            {
                name: { zh: '費曼學習技巧四步閉環 (The Feynman Technique)', en: 'The 4-Step Feynman Technique' },
                desc: {
                    zh: '諾貝爾物理獎得主理查·費曼心法：1. 選擇核心概念；2. 假想向一位 8 歲小孩解釋（用最通俗大白話與生動類比，禁用專業術語）；3. 發現卡頓處回溯查證；4. 簡化提煉形成優雅表徵。能講明白才是真懂。',
                    en: '1. Select concept; 2. Teach it to an 8-year-old in plain words; 3. Pinpoint comprehension gaps and consult sources; 4. Refine analogies until crystal clear.'
                }
            },
            {
                name: { zh: '超速學習九大原則 (Ultralearning)', en: 'Ultralearning 9 Principles (Scott Young)' },
                desc: {
                    zh: '史考特·楊《超速學習》：1. 元學習（先畫知識地圖）；2. 專注力；3. 直接性（在真實情境做中學）；4. 反覆操練（攻克最脆弱微技能）；5. 提取測試；6. 即時反饋；7. 記憶保留；8. 培養直覺；9. 勇於實驗。',
                    en: 'Master extreme self-directed skill acquisition through meta-learning maps, directness in actual contexts, intense drilling, and bold experimentation.'
                }
            },
            {
                name: { zh: '打造第二大腦 CODE 模型 (Tiago Forte)', en: 'Building a Second Brain: CODE Framework' },
                desc: {
                    zh: '大腦是用來思考的，不是用來記事情的。C (Capture 捕捉共鳴靈感)、O (Organize 按行動力組織/PARA 法則)、D (Distill 漸進式提煉核心金句)、E (Express 產出作品與分享)。將外在知識轉化為個人終身數位資產。',
                    en: 'Your biological brain is for creative processing, not storage. Capture resonant sparks, Organize by actionability (PARA), Distill essence, Express finished creations.'
                }
            },
            {
                name: { zh: '輸入與輸出 3:7 黃金法則 (Output-Driven Learning)', en: 'The 3:7 Input-to-Output Golden Ratio' },
                desc: {
                    zh: '神經科學證實：神經元只有在反覆對外傳遞信號時才會建立長期髓鞘。每投入 30 分鐘閱讀吸收，必須搭配 70 分鐘的口述、筆記、心智圖重構或公開實踐分享。以輸出倒逼輸入，學習效率提升 5 倍以上。',
                    en: 'Neurons build myelin insulation through active signal generation. Invest 30% time absorbing and 70% producing summaries, mental maps, or public teachings.'
                }
            },
            {
                name: { zh: 'SQ3R 經典精讀閉環法 (Survey to Review)', en: 'The SQ3R Reading Mastery Framework' },
                desc: {
                    zh: 'S (Survey 快速掃描目錄與結構) ➔ Q (Question 將小標題轉化為自問問題) ➔ R1 (Read 帶著問題主動閱讀) ➔ R2 (Recite 闔書憑記憶口述回答) ➔ R3 (Review 定期展開間隔複習)。',
                    en: 'Survey overall structure ➔ formulate Questions ➔ Read intentionally to answer ➔ Recite from memory ➔ Review at spaced intervals.'
                }
            }
        ],
        traps: [
            {
                trap: { zh: '數位囤積狂人 (收藏等於學會的心理幻覺)', en: 'Digital Hoarding & The Bookmark Illusion' },
                solution: { zh: '收藏是認知廉價的心理撫慰。建立個人鐵律：「若未寫下 3 句自己的反思提煉或行動方案，嚴禁打勾收藏或歸檔」。', en: 'Bookmark nothing without appending three sentences of personal reflection or actionable synthesis.' }
            },
            {
                trap: { zh: '只進不出 (被動聽書上癮、毫無實踐產出)', en: 'Passive Audiobook Consumption Addiction' },
                solution: { zh: '聽完一集說書或讀完一章，立刻在筆記區寫下一項「24 小時內我能落地的具體微行動」。', en: 'Translate every book or podcast into one tangible micro-action executed within 24 hours.' }
            },
            {
                trap: { zh: '閉門造車、逃避真實世界檢驗反饋', en: 'Insulated Output Without Peer Calibration' },
                solution: { zh: '將成果公開發表（部落格、工作彙報、社群討論），讓外部行家或真實用戶的嚴苛反饋打磨知識盲點。', en: 'Publish output publicly to invite candid feedback and accelerate calibration.' }
            }
        ],
        actionProtocols: [
            {
                title: { zh: '費曼小鴨 3 分鐘白話音頻法 (Feynman Audio Protocol)', en: 'Feynman Rubber-Duck Audio Protocol' },
                step: { zh: '開啟手機錄音機，想像在向一位完全不懂該領域的小朋友解釋。限時 3 分鐘用生活類比講明白，回聽錄音標記任何卡頓或術語堆砌處。', en: 'Record a 3-minute voice note explaining the concept to a child using everyday metaphors. Listen back to spot confusing jargon.' }
            },
            {
                title: { zh: 'PARA 行動導向個人知識庫架構 (PARA File Architecture)', en: 'PARA Actionable File Architecture' },
                step: { zh: '將筆記與檔案依據行動性嚴格劃分為：1. Projects (當前短期專案)；2. Areas (長期持續責任)；3. Resources (未來參考主題)；4. Archives (封存庫)。', en: 'Organize notes strictly by actionability: Projects, Areas of Responsibility, Resources, and Archives.' }
            },
            {
                title: { zh: '24 小時微行動交付清單 (24-Hour Micro-Delivery)', en: '24-Hour Micro-Delivery Protocol' },
                step: { zh: '研讀完一本好書後，24 小時內完成至少一項具體交付：如寫一篇 300 字摘要、製作一張心智架構圖、或向同事分享 1 個核心觀點。', en: 'Ship at least one tangible artifact (300-word brief, mindmap, or peer briefing) within 24 hours of reading.' }
            }
        ],
        bookCodes: ['S1-06', 'S3-69', 'S4-32', 'S1-42', 'S1-46', 'S1-44', 'S1-19', 'S1-22']
    }
];

// 24 大經典學習心智模型速查庫 (24 Mental Models & Axioms Extended)
export const LEARNING_MENTAL_MODELS = [
    {
        id: 'feynman',
        name: { zh: '費曼學習技巧', en: 'The Feynman Technique' },
        category: '輸出閉環',
        tag: '極致白話',
        formula: '選擇核心概念 ➔ 白話向外行教導 ➔ 標記模糊卡點 ➔ 查證簡化與類比重構',
        description: {
            zh: '若你無法向一個八歲孩子用通俗大白話講明白一個概念，說明你自己根本還沒真正弄懂。以教代學是最高級別的學習。',
            en: 'If you cannot explain something in simple terms to an 8-year-old child, you do not truly understand it.'
        },
        deepPrinciples: [
            '用生動的生活比喻取代生硬的學術黑話',
            '在教學過程中精準揪出大腦的知識假熟盲點',
            '將碎片知識壓縮為優雅的心智基模表徵'
        ],
        applicationScenario: '技術分享會、跨部門溝通、個人學習筆記提煉、親子教學',
        antiPattern: '堆砌大量專業術語自我陶醉，一旦被追問底層邏輯立刻語塞',
        sourceBook: 'S1-42 《學習究竟是什麼》',
        icon: 'MessageSquareQuote'
    },
    {
        id: 'spaced_repetition',
        name: { zh: '間隔重複法', en: 'Spaced Repetition' },
        category: '記憶編碼',
        tag: '遺忘阻擊',
        formula: '學習 (Day 0) ➔ 提取 (Day 1) ➔ 提取 (Day 3) ➔ 提取 (Day 7) ➔ 固化 (Day 15)',
        description: {
            zh: '在記憶即將消逝的臨界邊界進行主動提取，大腦會釋放化學信號將突觸連結判定為生存攸關，轉化為永久長期記憶。',
            en: 'Challenging retrieval right at the verge of forgetting triggers deep neural consolidation.'
        },
        deepPrinciples: [
            '利用遺忘臨界點強迫海馬迴向新皮質進行神經固化',
            '以倍增間隔（1-3-7-14-30）最大化時間投入產出比',
            '對抗艾賓浩斯遺忘曲線的物理規律'
        ],
        applicationScenario: '語言詞彙記憶、專業術語認證備考、演講大綱熟記',
        antiPattern: '考前通宵突擊填鴨，考完兩天內全數忘光',
        sourceBook: 'S4-84 《超牢記憶法》',
        icon: 'Repeat'
    },
    {
        id: 'active_recall',
        name: { zh: '主動回想 (提取練習)', en: 'Active Recall' },
        category: '記憶編碼',
        tag: '拒絕假熟',
        formula: '合上書本 ➔ 腦中重建基模 ➔ 白紙默寫 ➔ 校對糾偏',
        description: {
            zh: '強迫大腦在沒有提示的情況下重構資訊，比反覆閱讀課本有效 300% 以上。神經回溯路徑在每一次費力提取中被實質拓寬。',
            en: 'Forcing memory retrieval without cues builds exponentially stronger cognitive pathways than passive reading.'
        },
        deepPrinciples: [
            '打破「眼睛辨識」等同於「大腦掌握」的流暢度假象',
            '每一次費力提取都在拓寬神經電位傳導的突觸通道',
            '自檢反饋能即時暴露思考死角'
        ],
        applicationScenario: '讀書小結閉卷自測、程式語法手寫默背、商務報告無稿演練',
        antiPattern: '拿著螢光筆反覆在書本上劃線，產生自我感動的勤奮幻象',
        sourceBook: 'S4-83 《如何記住任何事》',
        icon: 'Sparkles'
    },
    {
        id: 'diffuse_focus',
        name: { zh: '專注與發散雙重模式', en: 'Focused vs. Diffuse Thinking' },
        category: '腦科學',
        tag: '靈感切換',
        formula: '前額葉專注衝刺 ➔ 遭遇瓶頸 ➔ 切換散步/休息發散 ➔ 頓悟靈感湧現',
        description: {
            zh: '大腦在專注模式下處理既有路徑的細節運算，在發散模式下調動全腦各神經群進行宏觀連結與創新。二者交替是頂級思考者的節奏。',
            en: 'Alternate between intense focused problem-solving and screen-free diffuse wandering for breakthrough insights.'
        },
        deepPrinciples: [
            '前額葉皮質負責高能耗線性攻堅，但容易陷入思維定勢',
            '預設模式網絡 (DMN) 在放鬆時自發進行跨腦區遠程突觸聯想',
            '偉大突破往往誕生於沐浴、散步與微睡的放鬆時刻'
        ],
        applicationScenario: '複雜架構設計、寫作卡關破局、高難度演算法攻堅',
        antiPattern: '遇到難題硬著頭皮連坐 5 小時，精神崩潰且毫無進展',
        sourceBook: 'S1-43 《學習如何學習》',
        icon: 'Maximize2'
    },
    {
        id: 'first_principles',
        name: { zh: '第一性原理', en: 'First Principles Thinking' },
        category: '底層邏輯',
        tag: '破除盲從',
        formula: '剝離表象類比 ➔ 追溯物理本質/公理 ➔ 由底層重新演繹全新方案',
        description: {
            zh: '不因循守舊地照抄前人做法，而是將事物解構到最不可爭議的基礎事實，再推論出全局最優解。',
            en: 'Boil things down to the most fundamental truths you can confirm and reason up from there.'
        },
        deepPrinciples: [
            '拒絕「別人怎麼做我就怎麼做」的廉價類比思維',
            '尋找不可再分的物理極限、數學公理或人性本質',
            '從最底層支點自下而上演繹出顛覆性創新解'
        ],
        applicationScenario: '商業模式重構、成本極限優化、學習路徑自創',
        antiPattern: '死搬競爭對手的現成模板，在錯誤的方向上精益求精',
        sourceBook: 'S1-02 《底層邏輯 I》',
        icon: 'Layers'
    },
    {
        id: 'deliberate_practice',
        name: { zh: '刻意練習與心理表徵', en: 'Deliberate Practice' },
        category: '心態修煉',
        tag: '突破平庸',
        formula: '明確微技能 ➔ 舒適圈邊界 ➔ 專注投入 ➔ 即時精準反饋 ➔ 修訂心理表徵',
        description: {
            zh: '反覆重複已知的事情只是浪費光陰；大師的練習永遠專注在自己做不好的那 5% 學習區邊界上。',
            en: 'Progress requires operating at the razor edge of ability with immediate, unambiguous feedback.'
        },
        deepPrinciples: [
            '走出自動化平原，將複雜技能拆解為原子級微任務',
            '在心理表徵指引下，對照行家標準即時校正微小動作',
            '追求「高頻糾錯」而非「時間積累」'
        ],
        applicationScenario: '公開演講技巧、編程重構操練、樂器演奏微段落突破',
        antiPattern: '天天機械式重複自己早就會的事情，自我感動為具備 10 年經驗',
        sourceBook: 'S1-10 《刻意練習》',
        icon: 'Crosshair'
    },
    {
        id: 'habit_loop',
        name: { zh: '原子習慣四步迴路', en: 'The Habit Loop' },
        category: '心態修煉',
        tag: '無痛自律',
        formula: '讓提示顯而易見 ➔ 讓渴望極具吸引 ➔ 讓回應簡便易行 ➔ 讓獎勵令人滿足',
        description: {
            zh: '不要依賴不可靠的意志力，而是依賴優雅的環境架構設計，讓好的學習行為成為阻力最小的自然路徑。',
            en: 'Design environment architectures that make productive learning habits frictionless and rewarding.'
        },
        deepPrinciples: [
            '意志力是極易枯竭的生理資源，環境設計才是終身靠山',
            '兩分鐘啟動法則消弭前額葉的靜摩擦阻力',
            '將身分認同（我是終身學習者）與微習慣行為深度綁定'
        ],
        applicationScenario: '晨間閱讀養成、運動健身自律、每日寫作輸出閉環',
        antiPattern: '指望單純靠立豪言壯語用意志力硬撐，三天熱度後徹底棄療',
        sourceBook: 'S2-11 《原子習慣》',
        icon: 'RotateCw'
    },
    {
        id: 'systems_thinking',
        name: { zh: '系統思考與因果反饋', en: 'Systems Feedback Loops' },
        category: '底層邏輯',
        tag: '全局視野',
        formula: '識別存量與流量 ➔ 繪製因果反饋迴路 ➔ 洞察時間延遲 ➔ 尋找核心槓桿點',
        description: {
            zh: '看懂系統的內在結構勝過指責單一事件。解決問題要找深層結構的槓桿解，而非應急的表面症狀解。',
            en: 'True leverage lies in restructuring systemic feedback loops rather than treating isolated symptoms.'
        },
        deepPrinciples: [
            '存量變化受制於流入流出速率與非線性時間延遲',
            '正向增強迴路創造爆發複利，負向平衡迴路帶來隱形阻力',
            '微小的高槓桿介入點，能帶動整個複雜系統的自發演化'
        ],
        applicationScenario: '個人知識積累飛輪、團隊流程瓶頸突破、商業生態位選擇',
        antiPattern: '只看眼前單一事件的線性因果，頭痛醫頭導致副作用更劇烈',
        sourceBook: 'VS-17 《系統思考》',
        icon: 'Network'
    },
    {
        id: 'inversion',
        name: { zh: '逆向思維 (Inversion)', en: 'Inversion Thinking' },
        category: '學習哲學',
        tag: '反向求真',
        formula: '反過來想，總是反過來想 ➔ 列出保證失敗的途徑 ➔ 嚴格規避所有愚蠢錯誤',
        description: {
            zh: '研究如何變得偉大往往充斥倖存者偏差；研究如何必然愚蠢並竭力避免，是勝率最高的成功策略。',
            en: 'Invert, always invert: identify how to fail completely and avoid those pitfalls with religious discipline.'
        },
        deepPrinciples: [
            '規避致命愚蠢比盲目追求天才更有確定性',
            '提前設想「專案若在 6 個月後徹底爛尾是因為什麼」',
            '在學習中先清空保證忘光的致命壞習慣'
        ],
        applicationScenario: '專案啟動事前驗屍 (Pre-Mortem)、投資風險把控、健康生活方式建立',
        antiPattern: '只盯著成功人士的光鮮經驗照搬，對腳下的致命深坑視而不見',
        sourceBook: 'S1-38 《窮查理的普普通常識》',
        icon: 'Shuffle'
    },
    {
        id: 'flow_channel',
        name: { zh: '心流通道 (Flow Channel)', en: 'The Flow Channel' },
        category: '心態修煉',
        tag: '極致專注',
        formula: '挑戰難度 = 當前能力 + 4% ➔ 阻絕外在干擾 ➔ 沉浸式時間感知扭曲',
        description: {
            zh: '維持在焦慮與無聊之間的狹窄通道中，讓任務難度剛好比現有水平高一點點，激發大腦神經的最佳潛能。',
            en: 'Keep challenge calibrated just slightly above your skill level to sustain prolonged autotelic focus.'
        },
        deepPrinciples: [
            '難度過高誘發杏仁核焦慮，難度過低誘發無聊退場',
            '即時明確的反饋讓大腦始終維持在最佳專注張力區',
            '自我意識消融，注意力與行動高度合一'
        ],
        applicationScenario: '深度編程寫作、複雜數學演算、體育競技訓練',
        antiPattern: '一上來就啃過於龐大的世紀難題，被巨大挫敗感擊退放棄',
        sourceBook: 'S1-41 《心流》',
        icon: 'Waves'
    },
    {
        id: 'code_second_brain',
        name: { zh: '第二大腦 CODE 架構', en: 'CODE Second Brain' },
        category: '輸出閉環',
        tag: '數位延伸',
        formula: 'Capture (捕捉) ➔ Organize (按行動組織) ➔ Distill (提煉金句) ➔ Express (輸出分享)',
        description: {
            zh: '將記憶外包給個人數位筆記庫，釋放生物大腦的運算與創造能量，形成個人可檢索的終身知識資產。',
            en: 'Offload memory storage to an external digital brain to liberate biological processing bandwidth.'
        },
        deepPrinciples: [
            '生物大腦是用來產生創意的處理器，不是用來囤積雜物的硬碟',
            '按「行動力 (PARA)」組織檔案，而非按僵化的主題分類',
            '漸進式提煉 (Progressive Summarization) 讓知識具備隨時被調用的活力'
        ],
        applicationScenario: '個人知識庫管理 (Notion/Obsidian)、研究論文撰寫、專案成果交付',
        antiPattern: '瘋狂收藏數百篇未讀文章，筆記庫淪為雜亂無章的數位垃圾堆',
        sourceBook: 'S4-32 《打造第二大腦》',
        icon: 'Database'
    },
    {
        id: 'cognitive_load',
        name: { zh: '認知負荷優化模型', en: 'Cognitive Load Optimization' },
        category: '腦科學',
        tag: '工作記憶',
        formula: '消滅外在干擾負荷 ➔ 模組化拆解內在負荷 ➔ 釋放容量給基模建構 (關聯負荷)',
        description: {
            zh: '工作記憶一次只能處理 4 個組塊。學習新概念前先清理桌面與手機干擾，保護極為稀缺的認知能量。',
            en: 'Working memory bandwidth is severely capped; rigorously eliminate distractions to preserve capacity.'
        },
        deepPrinciples: [
            '工作記憶容量極端有限 (4±1 組塊)，注意力頻寬極易過載',
            '外在干擾會搶佔前額葉運算空間，導致深度思考直接崩潰',
            '透過組塊化 (Chunking) 將複雜資訊封裝為高階單元以節省頻寬'
        ],
        applicationScenario: '無干擾學習空間打造、高階架構簡報設計、微課程模組拆解',
        antiPattern: '邊看教學影片邊開通訊軟體回訊息，在頻繁切換中認知耗竭',
        sourceBook: 'S4-88 《在大腦外思考》',
        icon: 'Cpu'
    },
    {
        id: 'second_order',
        name: { zh: '二階思維 (Second-Order Thinking)', en: 'Second-Order Thinking' },
        category: '底層邏輯',
        tag: '長遠穿透',
        formula: '問「這件事的直接後果是什麼？」➔ 再問「然後呢？三年後連鎖反應為何？」',
        description: {
            zh: '平庸者只看眼前第一階好處；卓越者能推演行動引發的二階、三階系統性連鎖後果，規避隱形成本。',
            en: 'Examine downstream systemic repercussions and delayed consequences rather than immediate surface gains.'
        },
        deepPrinciples: [
            '一階思考簡單直觀，二階思考穿透延遲副作用',
            '短期最爽快的決策（如熬夜突擊、暴飲暴食），往往帶來毀滅性的二階惡果',
            '以長期複利視角權衡當下的阻力與收益'
        ],
        applicationScenario: '重大事業決策、學習路徑選擇、生活作息安排',
        antiPattern: '只顧眼前一時輕鬆而逃避深度學習，導致三年後職業競爭力徹底斷崖',
        sourceBook: 'S1-16 《反直覺思考》',
        icon: 'TrendingUp'
    },
    {
        id: 'desirable_difficulties',
        name: { zh: '期望困難理論', en: 'Desirable Difficulties (Bjork)' },
        category: '記憶編碼',
        tag: '有益阻力',
        formula: '引入適度困難 (間隔/交錯/提取) ➔ 阻斷順滑感 ➔ 深度重構永久記憶',
        description: {
            zh: '羅伯特·比約克提出：學習過程看似費力痛苦的「有益障礙」，反而是長期神經鞏固與概念深化的必由之路。',
            en: 'Obstacles during learning that make retrieval challenging trigger durable, flexible long-term retention.'
        },
        deepPrinciples: [
            '短暫的流暢感往往是記憶衰退的預兆',
            '費力而成功的檢索能極大程度激發突觸長期增益 (LTP)',
            '交錯與變更環境有助於剝離無效的情境線索，淬煉本質理解'
        ],
        applicationScenario: '自製無提示考卷、混合同類不同題型操練、變換學習地點檢驗',
        antiPattern: '只想看講解精美、聽起來無比順暢的網紅短影片，誤把輕鬆當學會',
        sourceBook: 'S4-84 《超牢記憶法》',
        icon: 'Target'
    },
    {
        id: 'pareto_principle',
        name: { zh: '帕累托 80/20 法則', en: '80/20 Pareto Principle' },
        category: '學習哲學',
        tag: '高槓桿解',
        formula: '找出創造 80% 價值的 20% 核心骨幹概念 ➔ 集中優勢兵力徹底擊穿',
        description: {
            zh: '任何學科中，80% 的理解與成果來自 20% 的底層核心公理。抓準 20% 核心，即可掌握整個領域的主幹。',
            en: 'Focus disproportionate deliberate effort on the vital 20% of core concepts that generate 80% of systemic comprehension.'
        },
        deepPrinciples: [
            '知識並非均勻分佈，核心公理具備壓倒性的統攝力',
            '先掌握學科 20% 的骨架模型，再將細枝末節如葉片般掛載',
            '避免在邊緣瑣碎細節上耗盡 80% 的寶貴心力'
        ],
        applicationScenario: '新領域快速破局、外語核心 1000 詞攻堅、商業核心槓桿指標鎖定',
        antiPattern: '一上來就從第一頁字典按字母順序背單詞，半個月還在背 A 開頭詞彙',
        sourceBook: 'S1-18 《關鍵少數》',
        icon: 'Award'
    },
    {
        id: 'lindy_effect',
        name: { zh: '林迪效應 (Lindy Effect)', en: 'The Lindy Effect' },
        category: '學習哲學',
        tag: '經典篩選',
        formula: '已經存在 N 年的非易損知識 ➔ 預期還能再持續存在 N 年',
        description: {
            zh: '過濾瞬息萬變的新聞短訊，將寶貴的閱讀時間投入那些已經歷幾十年、甚至幾百年時光淬鍊的經典好書。',
            en: 'For non-perishable knowledge, future life expectancy is proportional to current age. Prioritize time-tested classics.'
        },
        deepPrinciples: [
            '時間是世間最無情的濾網，能洗去浮華噪音與偽科學',
            '經典著作經過幾代人的檢驗，資訊密度與智慧純度最高',
            '遠離瞬時資訊流的高頻刺激，保護大腦深度思考能力'
        ],
        applicationScenario: '年度書單挑選、哲學與人文底蘊修煉、經典投資框架構建',
        antiPattern: '每天花 3 小時刷社交媒體快訊與短影音，一年後腦中空無一物',
        sourceBook: 'S1-37 《黑天鵝》',
        icon: 'BookOpen'
    },
    {
        id: 'dual_coding',
        name: { zh: '雙重編碼理論 (Dual-Coding)', en: 'Dual-Coding Theory (Paivio)' },
        category: '記憶編碼',
        tag: '圖文共振',
        formula: '語義文本表徵 (Verbal) + 空間圖像表徵 (Visual) ➔ 雙重突觸索引通路',
        description: {
            zh: '佩維奧實驗證實：大腦使用獨立的視覺與文字通道處理資訊。將抽象公式轉化為空間結構圖解，記憶保留率成倍提升。',
            en: 'Information is processed through independent verbal and visual cognitive channels, creating redundant associative cues.'
        },
        deepPrinciples: [
            '文字符號與視覺圖像在大腦皮質中激活完全不同的神經群',
            '雙重編碼在大腦中搭建兩條互相獨立的提取索引檢索通路',
            '將抽象因果關係空間化、視覺化，大幅降低理解難度'
        ],
        applicationScenario: '心智圖繪製、系統架構流程圖解、資訊圖表 (Infographics) 製作',
        antiPattern: '整本筆記全是大段大段密密麻麻的純文字，缺乏空間層次感',
        sourceBook: 'S4-78 《心智圖大師》',
        icon: 'Compass'
    },
    {
        id: 'hebbian_learning',
        name: { zh: '赫布突觸法則 (Hebbian Plasticity)', en: 'Hebbian Synaptic Learning' },
        category: '腦科學',
        tag: '神經塑形',
        formula: '同步發射 (Fire Together) ➔ 緊密連結 (Wire Together) ➔ 長期增益 (LTP)',
        description: {
            zh: '學習在大腦中的物理實質：兩個神經元如果反覆同時被激發，彼此突觸傳導強度便會永久強化，形成穩固通路。',
            en: 'Simultaneous neural activation triggers long-term potentiation, physically rewiring synaptic connections into permanent highways.'
        },
        deepPrinciples: [
            '神經突觸具備生物力學上的可塑性與長效增益能力',
            '刻意將新概念與已知舊概念同步關聯，能直接借用既有神經高速公路',
            '長時間不提取的神經通路會被膠質細胞主動修剪 (Synaptic Pruning)'
        ],
        applicationScenario: '新舊知識掛鉤、類比遷移學習、壞習慣神經通路阻斷',
        antiPattern: '孤立死記硬背，不將新概念與大腦中已有的生活經驗建立關聯',
        sourceBook: 'S4-28 《大腦的秘密》',
        icon: 'Brain'
    },
    {
        id: 'yerkes_dodson',
        name: { zh: '耶基斯-多德森倒 U 定律', en: 'Yerkes-Dodson Law' },
        category: '腦科學',
        tag: '喚醒張力',
        formula: '過低喚醒 (無聊鬆懈) ➔ 中度喚醒 (巔峰專注) ➔ 過高喚醒 (焦慮失常)',
        description: {
            zh: '心理喚醒程度與認知表現呈倒 U 型曲線。面對高難度複雜智力任務，需維持在平靜沉著但略帶張力的最佳中度喚醒區間。',
            en: 'Cognitive performance optimizes at intermediate arousal levels; excessive stress collapses working memory processing.'
        },
        deepPrinciples: [
            '去甲腎上腺素適量分泌提升警覺，過量分泌則導致前額葉皮質功能暫時離線',
            '簡單任務需要較高興奮度，複雜邏輯任務則需要相對冷靜的心智狀態',
            '深呼吸與生理性嘆息（Physiological Sigh）能迅速下調過載焦慮'
        ],
        applicationScenario: '考場抗壓心態調節、商務高壓談判、演算法攻堅前的定心儀式',
        antiPattern: '在極度焦慮驚恐的狀態下硬讀高深理論，導致越看越看不懂',
        sourceBook: 'S1-61 《情緒解剖書》',
        icon: 'Activity'
    },
    {
        id: 'dunning_kruger',
        name: { zh: '達克效應愚昧山丘', en: 'Dunning-Kruger Effect' },
        category: '學習哲學',
        tag: '自省清醒',
        formula: '愚昧之巔 (不知道自己不知道) ➔ 絕望之谷 (知道自己不知道) ➔ 開悟之坡 (大師之路)',
        description: {
            zh: '初學者往往在剛接觸皮毛時自信心爆棚（愚昧之巔）；隨著深入探索發現深不見底（絕望之谷）；唯有持續深耕才能走向開悟。',
            en: 'Incompetence breeds unjustified confidence until deliberate depth reveals the vast ocean of unknown unknowns.'
        },
        deepPrinciples: [
            '缺乏專業知識本身，會同時剝奪個人識別自己無能的能力',
            '「感到艱澀與自慚形穢」是走出愚昧山丘、邁向真知的唯一標誌',
            '保持謙遜與敬畏，隨時做好信念被顛覆的心理準備'
        ],
        applicationScenario: '新進職場評估、跨界轉行心態調適、學術研究批判性思考',
        antiPattern: '剛讀了一本入門科普書就自封專家，對該領域數十年的實證研究嗤之以鼻',
        sourceBook: 'S3-12 《逆思維》',
        icon: 'Compass'
    },
    {
        id: 'bayesian_updating',
        name: { zh: '貝氏推論與信念動態更新', en: 'Bayesian Belief Updating' },
        category: '底層邏輯',
        tag: '動態逼真',
        formula: 'P(H|E) = [P(E|H) × P(H)] ÷ P(E) (依據新客觀證據動態修正先驗機率)',
        description: {
            zh: '不要將信念視為神聖不可侵犯的教條，而是當作一個帶有機率的暫時假說。每當獲得新的客觀證據，就相應動態更新你的信心值。',
            en: 'Treat personal beliefs not as immutable dogmas, but as probabilistic hypotheses calibrated by fresh empirical data.'
        },
        deepPrinciples: [
            '拋棄「對或錯」的二元非黑即白思維，擁抱「機率與信心區間」',
            '對抗確認偏誤的最佳數學武器',
            '頂級決策者隨時準備在獲得反證時更新自己的認知體系'
        ],
        applicationScenario: '宏觀趨勢研判、商業投資組合配置、重大職涯決策',
        antiPattern: '為了捍衛自己過去的一句錯誤斷言，死不承認新出現的鐵證數據',
        sourceBook: 'S1-16 《反直覺思考》',
        icon: 'TrendingUp'
    },
    {
        id: 'testing_effect',
        name: { zh: '檢驗效應 (The Testing Effect)', en: 'The Testing Effect' },
        category: '記憶編碼',
        tag: '以測代練',
        formula: '做 1 次閉卷小測驗的記憶保留收益 ＞ 反覆重讀課文 4 次',
        description: {
            zh: '測驗絕不僅僅是衡量成果的尺規，它本身就是極具爆發力的學習工具。每一次答題測試，都是對突觸提取通路的深度改造。',
            en: 'Testing is not merely an assessment gauge; it is an active cognitive modification engine.'
        },
        deepPrinciples: [
            '即使在測驗中答錯，只要隨後查看正確答案，大腦對該知識的記憶反而更加刻骨銘心',
            '測驗創造了極佳的「期望困難」，徹底粉碎眼睛閱讀時的虛假流暢度',
            '將測驗日常化、遊戲化，消除對考試的恐懼心理'
        ],
        applicationScenario: '每日自我小測 5 分鐘、程式碼挑戰題刷題、同行互問互考',
        antiPattern: '非要把整本書「全部看熟了」才肯去做第一道題，結果永遠不敢開始',
        sourceBook: 'S4-84 《超牢記憶法》',
        icon: 'Sparkles'
    },
    {
        id: 'ultradian_rhythm',
        name: { zh: '超晝夜 90 分鐘人體節律', en: 'Ultradian 90-Min Rhythm' },
        category: '腦科學',
        tag: '生理節拍',
        formula: '90 分鐘專注波峰 (高度代謝消耗) ➔ 15 分鐘無螢幕波谷 (修復與突觸整合)',
        description: {
            zh: '人體大腦與神經系統在白天以約 90-120 分鐘為一週期起伏。在波峰全力以赴，在波谷果斷休息，才能維持整天的高能量續航。',
            en: 'Human alertness follows biological 90-minute ultradian rhythms; synchronizing focus sprints avoids cognitive burnout.'
        },
        deepPrinciples: [
            '強行對抗波谷疲勞信號會導致皮質醇異常升高，損害海馬迴神經元',
            '發散模式的休息必須杜絕手機社交媒體等高頻多巴胺干擾',
            '依循生理波段工作，效率比平均用力高出 2-3 倍'
        ],
        applicationScenario: '日常深度工作排程、高階寫作衝刺、重要考試時間管理',
        antiPattern: '連續伏案工作 4 小時不喝水不起身，下午大腦徹底當機萎靡',
        sourceBook: 'S4-28 《大腦的秘密》',
        icon: 'Clock'
    },
    {
        id: 'antifragile_learning',
        name: { zh: '反脆弱認知學習法', en: 'Antifragile Learning' },
        category: '學習哲學',
        tag: '越挫越強',
        formula: '擾動與反例衝擊 ➔ 打碎脆弱教條 ➔ 結構升級 ➔ 收穫更大韌性與智慧',
        description: {
            zh: '脆弱的知識害怕反例與新情況；反脆弱的知識體系則能從隨機性、阻力、爭議與錯誤中汲取能量，使自身認知骨架越發剛健。',
            en: 'Antifragile intellect gains from disorder, using anomalies and tough contradictions to expand schema robustness.'
        },
        deepPrinciples: [
            '主動尋找能推翻自己既有模型的極端邊界反例 (Stress Testing)',
            '槓鈴策略：一方面牢牢錨定永恆經典（底層不變的 80%），另一方面大膽嘗試最前沿的瘋狂探索（高變異的 20%）',
            '不犯毀滅性錯誤的前提下，小錯誤犯得越多，認知進化越快'
        ],
        applicationScenario: '新商業模式探索、跨界綜合研究、極端情境抗壓推演',
        antiPattern: '構築自圓其說的封閉認知套子，一旦遇到真實世界反例便徹底崩塌',
        sourceBook: 'S1-37 《黑天鵝》',
        icon: 'Shield'
    }
];

// 12 大致命認知偏誤與科學破局矩陣圖鑑 (Cognitive Bias Codex & Antidotes)
export const COGNITIVE_BIAS_CODEX = [
    {
        id: 'sunk_cost',
        name: { zh: '沉沒成本謬誤', en: 'Sunk Cost Fallacy' },
        category: '決策偏誤',
        severity: '極高',
        tag: '及時停損',
        evolutionaryRoot: {
            zh: '遠古採集狩獵時期食物匱乏，大腦演化出強烈的「不可浪費任何已投入資源」的生理防衛本能。',
            en: 'Scarcity in ancestral environments conditioned the brain to resist writing off past resource expenditures.'
        },
        trapScenario: {
            zh: '明知一本書寫得冗長乏味毫無新知，只因花了 450 元買下，便強迫自己硬著頭皮看完 400 頁；或堅持在不合適的專案上繼續浪費數月青春。',
            en: 'Finishing a terrible book simply because you bought it, or clinging to a failing project due to past sunk time.'
        },
        antidoteProtocol: {
            zh: '「歸零停損法」：閉上雙眼自問：「假若此時此刻我手上沒有這本書/這項專案，我願意在今天掏出時間或金錢重新買它嗎？」若答案為否，立刻清空離場。',
            en: 'Zero-Base Audit: Ask "If I did not own this today, would I invest fresh time/capital to acquire it?" If no, exit immediately.'
        },
        mentalModelLink: '逆向思維、機會成本',
        sourceBook: 'S1-16 《反直覺思考》',
        icon: 'AlertTriangle'
    },
    {
        id: 'confirmation_bias',
        name: { zh: '確認偏誤', en: 'Confirmation Bias' },
        category: '評估偏誤',
        severity: '極高',
        tag: '兼聽求真',
        evolutionaryRoot: {
            zh: '人類部落為維護集體認同與心智穩定，大腦本能地偏愛能證實既有信念的資訊，對矛盾證據視而不見。',
            en: 'Cognitive conservation and tribal identity drive the brain to favor supportive data and reject conflicting facts.'
        },
        trapScenario: {
            zh: '認定某個學習方法最有效，便只在社群上搜尋吹捧該方法的文章，並把所有反面研究批評斥責為惡意抹黑。',
            en: 'Searching only for affirming articles while dismissing verified counter-studies as malicious propaganda.'
        },
        antidoteProtocol: {
            zh: '「紅隊對抗思維 (Red Teaming)」：每次提出一個重大判斷，強迫自己扮演極端反方，列出 3 條能徹底推翻自己結論的鐵證，直到能比對手更精彩地陳述反方觀點。',
            en: 'Red Teaming: Rigorously steel-man the strongest 3 counter-arguments against your own thesis.'
        },
        mentalModelLink: '科學家心態、貝氏更新',
        sourceBook: 'S3-12 《逆思維》',
        icon: 'Shuffle'
    },
    {
        id: 'anchoring',
        name: { zh: '錨定效應', en: 'Anchoring Effect' },
        category: '決策偏誤',
        severity: '高',
        tag: '重設基準',
        evolutionaryRoot: {
            zh: '在缺乏足夠參照資訊時，大腦系統 1 自動抓住最先接收到的數字作為定海神針，以節省認知運算能耗。',
            en: 'System 1 automatically anchors on the first available metric to economize computational energy.'
        },
        trapScenario: {
            zh: '看到一件原本標價 10,000 元的課程打三折特價 3,000 元，大腦便產生「現賺 7,000 元」的虛假超值感，忽視了課程本身是否值 3,000 元。',
            en: 'Buying a course on sale for $300 because it was originally anchored at $1,000, ignoring intrinsic value.'
        },
        antidoteProtocol: {
            zh: '「第一性原理解構定價」：忽視對方拋出的初始錨點，將標的拆解為原子構成要素（時間成本、原料、交付物價值），自下而上演繹客觀真實公允價值。',
            en: 'De-anchor from first principles: value components from ground truth rather than relative discounts.'
        },
        mentalModelLink: '第一性原理',
        sourceBook: 'S1-81 《快思慢想》',
        icon: 'Layers'
    },
    {
        id: 'availability',
        name: { zh: '可得性啟發偏差', en: 'Availability Heuristic' },
        category: '評估偏誤',
        severity: '高',
        tag: '統計理性',
        evolutionaryRoot: {
            zh: '記憶中生動、恐怖或具備強烈情緒衝擊的事件，在神經迴路中更容易被快速提取，大腦誤將「容易想起」等同於「高頻發生」。',
            en: 'Emotionally vivid memories surface rapidly; the brain confuses ease of recall with statistical likelihood.'
        },
        trapScenario: {
            zh: '剛在新聞上看到飛機失事或某位大學輟學者創業成百億巨富，便認定坐飛機極端危險，或認為輟學創業成功率極高。',
            en: 'Assuming plane crashes are frequent or college dropouts regularly become billionaires based on sensational media.'
        },
        antidoteProtocol: {
            zh: '「客觀基礎比率錨定 (Base Rate Recall)」：遇到任何生動個案時，強制查詢整體母體的統計大數概率（Base Rate），以客觀機率取代主觀想像。',
            en: 'Consult actuarial base rates and sample distributions before trusting vivid personal anecdotes.'
        },
        mentalModelLink: '二階思維、貝氏推論',
        sourceBook: 'S1-16 《反直覺思考》',
        icon: 'Activity'
    },
    {
        id: 'survivorship',
        name: { zh: '倖存者偏差', en: 'Survivorship Bias' },
        category: '評估偏誤',
        severity: '極高',
        tag: '看見墓地',
        evolutionaryRoot: {
            zh: '沉默的失敗者往往已被淘汰退場或無法發聲，大腦只能觀察到鎂光燈下的少數成功倖存個體。',
            en: 'Failures are silenced or erased from view, leaving only conspicuous winners for observation.'
        },
        trapScenario: {
            zh: '只研究成功企業家每天早上 4 點起床、冥想晨跑，就斷定「4 點起床是成功的秘訣」，完全無視了數百萬同樣 4 點起床但依然貧困破產的人。',
            en: 'Attributing success to 4 AM wake-ups while ignoring the silent graveyard of bankrupt early risers.'
        },
        antidoteProtocol: {
            zh: '「檢視沉默的公墓 (Graveyard Audit)」：研究任何成功經驗前，先徹底調查同一時期採取相同策略但慘遭失敗的樣本群體，辨識哪些是運氣噪音、哪些才是真實規律。',
            en: 'Audit the graveyard: study failed ventures who adopted identical methods to isolate luck from causation.'
        },
        mentalModelLink: '逆向思維、反脆弱',
        sourceBook: 'S1-37 《黑天鵝》',
        icon: 'Shield'
    },
    {
        id: 'planning_fallacy',
        name: { zh: '規劃謬誤', en: 'Planning Fallacy' },
        category: '自我感知',
        severity: '高',
        tag: '預留邊界',
        evolutionaryRoot: {
            zh: '樂觀偏誤（Optimism Bias）為早期人類提供冒險探索的驅動力，但會讓人嚴重低估未來的突發阻力與摩擦時間。',
            en: 'Evolutionary optimism spurring exploration causes systemic underestimation of friction and delay.'
        },
        trapScenario: {
            zh: '自信地認為「這本書我兩天就能讀完精通、這個軟體系統一週就能上線」，結果實際花費 4 倍時間依然進展緩慢。',
            en: 'Projecting mastery in 2 days or shipping code in a week, only to take 4x longer under real-world friction.'
        },
        antidoteProtocol: {
            zh: '「霍夫施塔特定律與安全邊際乘數」：估算任務時間時，自動乘以 2.5 倍係數，並採用「外部視角（參考過去同類任務平均耗時）」而非「內部樂觀視角」。',
            en: 'Apply a 2.5x safety multiplier and adopt an external reference class forecast.'
        },
        mentalModelLink: '帕累托 80/20、刻意練習',
        sourceBook: 'S1-81 《快思慢想》',
        icon: 'Clock'
    },
    {
        id: 'dunning_kruger_bias',
        name: { zh: '達克效應愚昧山丘', en: 'Dunning-Kruger Effect' },
        category: '自我感知',
        severity: '極高',
        tag: '保持敬畏',
        evolutionaryRoot: {
            zh: '缺乏某領域的專業能力本身，會同時剝奪個人精準評估自身水準與缺陷的元認知監控能力。',
            en: 'Incompetence in a domain robs individuals of the metacognitive capacity to recognize deficiency.'
        },
        trapScenario: {
            zh: '剛讀了一篇十幾分鐘的醫學或經濟學科普，就自封行家，在社群上高談闊論、反駁該領域具備數十年深厚積累的專家學者。',
            en: 'Reading a short explainer and arrogantly lecturing tenured specialists on their subject.'
        },
        antidoteProtocol: {
            zh: '「行家基準壓力測試」：當感覺某門學問「太簡單了、全懂了」時，立刻去做該領域國際標準認證試卷或閱讀頂級同行評審論文，讓現實難度給予清醒校準。',
            en: 'Benchmark against rigorous external exam standards or professional peer review to reveal blind spots.'
        },
        mentalModelLink: '達克效應、元認知',
        sourceBook: 'S3-12 《逆思維》',
        icon: 'Compass'
    },
    {
        id: 'framing_effect',
        name: { zh: '框架效應', en: 'Framing Effect' },
        category: '決策偏誤',
        severity: '中',
        tag: '重構視角',
        evolutionaryRoot: {
            zh: '大腦對「獲得」與「損失」的語言修辭觸發不同的情緒迴路，同一客觀事實會因敘述方式不同而產生截然相反的決策。',
            en: 'Linguistic framing toggles disparate emotional circuits, reversing choices without altering underlying facts.'
        },
        trapScenario: {
            zh: '醫生說「手術存活率高達 90%」時病人欣然接受；若說「手術有 10% 的死亡風險」時病人驚恐拒絕，即便客觀概率完全一致。',
            en: 'Accepting surgery described as "90% survival rate" but rejecting it when framed as "10% mortality risk".'
        },
        antidoteProtocol: {
            zh: '「雙向框架對照翻轉 (Frame Flipping)」：做重大抉擇時，強制用對立框架重新描述情境（如將「每天花 1 小時學習」翻轉為「每天浪費 1 小時看廢片等於一年損失 365 小時」）。',
            en: 'Frame flipping: Invert loss and gain descriptions to isolate underlying objective numbers.'
        },
        mentalModelLink: '逆向思維、雙系統思維',
        sourceBook: 'S1-16 《反直覺思考》',
        icon: 'Shuffle'
    },
    {
        id: 'spotlight_effect',
        name: { zh: '聚光燈效應', en: 'Spotlight Effect' },
        category: '自我感知',
        severity: '中',
        tag: '放下包袱',
        evolutionaryRoot: {
            zh: '人類以自我為宇宙中心的認知模式，導致個體極度高估他人對自己外貌、口誤或微小過失的關注程度。',
            en: 'Egocentric cognitive bias leads individuals to drastically overestimate others\' scrutiny of their actions.'
        },
        trapScenario: {
            zh: '因為在讀書會或公司會議上講錯了一句話，便整整自責失眠一個月，甚至從此害怕公開發言與對外輸出。',
            en: 'Dwelling on a minor verbal stumble in public for weeks, paralyzed from speaking again.'
        },
        antidoteProtocol: {
            zh: '「眾人皆在關注自己定律」：深切理解每個人都在各自忙著擔心自己的形象。你的失誤在別人腦海中停留不會超過 3 秒鐘。大膽公開輸出與犯錯！',
            en: 'Realize that everyone else is occupied worrying about their own spotlight. Ship work boldly.'
        },
        mentalModelLink: '成長型心態、費曼學習法',
        sourceBook: 'S1-25 《被討厭的勇氣》',
        icon: 'Sparkles'
    },
    {
        id: 'hindsight_bias',
        name: { zh: '後見之明偏差 (馬後砲)', en: 'Hindsight Bias' },
        category: '評估偏誤',
        severity: '高',
        tag: '決策日記',
        evolutionaryRoot: {
            zh: '大腦在獲知最終結果後，會自動重構記憶中的因果推論路徑，產生「我早就料到了」的宿命論假象。',
            en: 'Post-outcome memory reconstruction creates the illusion that the result was obvious and inevitable.'
        },
        trapScenario: {
            zh: '某項投資大獲全勝後，誤以為自己最初的邏輯神機妙算，將隨機運氣當作個人實力，在下次下注時盲目梭哈招致滅頂之災。',
            en: 'Attributing lucky outcomes to personal predictive genius, breeding reckless overconfidence.'
        },
        antidoteProtocol: {
            zh: '「事前決策沙盤日誌 (Decision Journal)」：在做重大決策前，用紙上記錄當時獲知的所有資訊、推論邏輯與信心概率；事後覆盤時比對紙面記錄，防範記憶自我美化。',
            en: 'Keep a decision journal: document priors, logic, and probabilities before outcomes are known.'
        },
        mentalModelLink: '貝氏更新、元認知',
        sourceBook: 'S1-08 《原則》',
        icon: 'Repeat'
    },
    {
        id: 'loss_aversion',
        name: { zh: '損失厭惡與反射效應', en: 'Loss Aversion & Reflection' },
        category: '決策偏誤',
        severity: '極高',
        tag: '非對稱收益',
        evolutionaryRoot: {
            zh: '康納曼諾貝爾獎實證：損失 100 元帶來的心理劇痛，需要賺取 200-250 元的快感才能勉強抹平。',
            en: 'Prospect theory proves pain from losses is psychologically 2-2.5x more intense than equal gains.'
        },
        trapScenario: {
            zh: '股票或事業出現 5% 輕微利潤就急忙賣出落袋為安，而遇到虧損 50% 時卻死抱不放甚至盲目加碼攤平，截斷利潤、放大虧損。',
            en: 'Selling winners early for minor profits while bag-holding deep losers in desperate hope of break-even.'
        },
        antidoteProtocol: {
            zh: '「不對稱風險收益比 (Asymmetric Payoff) 規則」：建立紀律系統：下行風險設定硬性停損（如 8%），上行空間則留給長期複利飛輪奔跑。',
            en: 'Asymmetric Payoff Protocol: Cap downside with strict mechanical stops; let winners compound.'
        },
        mentalModelLink: '非對稱風險、心智模型格柵',
        sourceBook: 'S1-01 《巨人思維》',
        icon: 'Flame'
    },
    {
        id: 'fundamental_attribution',
        name: { zh: '基本歸因謬誤', en: 'Fundamental Attribution Error' },
        category: '評估偏誤',
        severity: '中',
        tag: '看清結構',
        evolutionaryRoot: {
            zh: '大腦在評判他人時，傾向歸咎於個人性格或道德缺陷；評判自己時，卻傾向歸咎於不可抗力的外部環境。',
            en: 'Overattributing others\' actions to internal character while blaming one\'s own on external circumstance.'
        },
        trapScenario: {
            zh: '同事遲到或犯錯時，立刻斷定他「懶惰、不負責任」；自己遲到時，卻辯解「今天路上塞車太嚴重，都是天氣害的」。',
            en: 'Labeling tardy colleagues as lazy, while excusing personal tardiness on unexpected traffic.'
        },
        antidoteProtocol: {
            zh: '「系統結構歸因優先法則 (Systems Attribution)」：每當想指責他人性格時，先問：「是系統中的何種誘因結構、資訊延遲或環境阻力，誘發了這個結果？」從制度面優化而非人格攻擊。',
            en: 'Search for systemic incentives, latency, or environmental constraints before judging character.'
        },
        mentalModelLink: '系統思考、非暴力溝通',
        sourceBook: 'VS-17 《系統思考》',
        icon: 'Network'
    }
];

// 個人學習模式自測診斷問卷 (7 維度全面升級版)
export const LEARNING_DIAGNOSTICS_QUESTIONS = [
    {
        id: 'q1',
        dimension: 'neuroscience',
        dimensionName: { zh: '腦科學與節律調度', en: 'Neuroscience & Rhythms' },
        question: {
            zh: '當你在學習或深度研究遭遇卡關、百思不得其解時，你的典型第一反應是？',
            en: 'When hitting a cognitive wall while learning, your typical response is?'
        },
        options: [
            {
                text: { zh: '死嗑到底，強迫自己坐在螢幕前繼續盯著看，直到想出來為止。', en: 'Force myself to sit and grind until a breakthrough happens.' },
                score: 1,
                feedback: { zh: '【低分警示】陷入前額葉專注模式的「思維定勢死鎖」。過度疲勞會阻斷大腦神經突觸的靈活跳躍，缺乏發散模式的及時介入。', en: 'Trapped in focused mode lockup without diffuse recovery, depleting prefrontal resources.' }
            },
            {
                text: { zh: '滑手機看社交媒體短影音放鬆，但往往一滑就是一小時，回來時大腦更加昏沉。', en: 'Scroll social media to relax, but end up more cognitively depleted.' },
                score: 2,
                feedback: { zh: '【中分警示】高頻短影音是超量外在認知負荷，不僅不是真正的大腦休息，反而搶佔工作記憶並加劇多巴胺耐受。', en: 'Social media adds high-frequency cognitive noise rather than true restorative neural rest.' }
            },
            {
                text: { zh: '果斷起身喝杯水，或在無螢幕環境下散步放空 10-15 分鐘；往往在洗手、散步或小憩時靈感自然浮現。', en: 'Take a screen-free walk or drink water; breakthroughs often surface during wandering.' },
                score: 4,
                feedback: { zh: '【高分典範】卓越的大腦節奏大師！懂得自如切換專注模式與預設模式網絡（DMN），運用全腦神經跳躍催生尤里卡頓悟。', en: 'Mastery of focused-diffuse switching, leveraging the default mode network to synthesize subconscious connections.' }
            }
        ]
    },
    {
        id: 'q2',
        dimension: 'memory',
        dimensionName: { zh: '記憶編碼與提取機制', en: 'Memory & Retention' },
        question: {
            zh: '在讀完一本重要好書或研讀完一個複雜章節後，你通常如何複習鞏固？',
            en: 'After reading a book or finishing a course section, how do you review?'
        },
        options: [
            {
                text: { zh: '把書中劃線和熒光筆標記的地方，重新拿出來翻看一遍。', en: 'Reread the highlighted passages and sticky notes.' },
                score: 1,
                feedback: { zh: '【低分警示】掉入經典的「流暢度假象（Fluency Illusion）」。眼睛認識文字不代表神經掌握；重讀帶來的熟悉感會欺騙大腦。', en: 'Victim of fluency illusion. Rereading produces recognition familiarity, not durable retrieval circuits.' }
            },
            {
                text: { zh: '整理精美的章節筆記，把作者的原話與架構逐字摘抄在漂亮的筆記本中。', en: 'Transcribe key paragraphs neatly into an aesthetic notebook.' },
                score: 2,
                feedback: { zh: '【中分提示】單純謄抄是低認知負荷的體力勞動。缺乏主動重構與費力提取，對長期記憶突觸強化的效果十分有限。', en: 'Verbatim copying offers minimal cognitive friction needed for neuroplastic retention.' }
            },
            {
                text: { zh: '合上書本，在一張白紙上或閃卡中憑記憶默寫核心架構，並嘗試自問自答、解釋因果邏輯。', en: 'Close the book, recall core schemas on a blank page, and self-test.' },
                score: 4,
                feedback: { zh: '【高分典範】主動提取練習（Active Recall）頂級實踐者！每一次費力的記憶回想，都在拓寬並加固神經突觸提取路徑！', en: 'Exemplary active recall practitioner! Retrieval effort drives deep, permanent memory traces.' }
            }
        ]
    },
    {
        id: 'q3',
        dimension: 'mindset',
        dimensionName: { zh: '成長心態與刻意練習', en: 'Mindset & Deliberate Practice' },
        question: {
            zh: '面對自己過去完全不擅長的高難度新領域（如程式碼、高階財務、複雜理論），你的直覺心態是？',
            en: 'When confronting a challenging new domain, what is your mindset?'
        },
        options: [
            {
                text: { zh: '「我天生就不是這塊料，我沒這方面的天賦，學了也是浪費時間。」', en: '"I am not built for this; my brain is wired differently, so why bother."' },
                score: 1,
                feedback: { zh: '【低分警示】典型固定型心態（Fixed Mindset）。無視了大腦終生具備神經可塑性的生物學事實，主動鎖死了個人潛能。', en: 'Fixed mindset trap. Ignores the biological reality of lifelong neuroplasticity.' }
            },
            {
                text: { zh: '很有興趣但追求完美，一遇到碰壁挫折就產生強烈挫敗焦慮，常常半途而廢。', en: 'Enthusiastic but perfectionist; stumble and abandon at initial friction.' },
                score: 2,
                feedback: { zh: '【中分提示】完美主義引發杏仁核的情緒防衛。需學會將「挫折與卡頓」重新定性為「突觸正在生長」的生理反應。', en: 'Perfectionism triggers defensive retreat; learn to reframe cognitive struggle as physical neural growth.' }
            },
            {
                text: { zh: '「這正是我大腦神經突觸升級的好機會！」拆解為微小目標，在舒適圈邊界刻意練習並享受每一次突破。', en: '"This is prime neural growth!" Deconstruct micro-steps and embrace stretch zones.' },
                score: 4,
                feedback: { zh: '【高分典範】卓越的成長型心態！深諳刻意練習精髓，將難題視為智力升級的磨刀石，具備強大的反脆弱性。', en: 'Supreme growth mindset. Treats error signals as the fundamental fuel for cognitive mastery.' }
            }
        ]
    },
    {
        id: 'q4',
        dimension: 'underlying_logic',
        dimensionName: { zh: '底層邏輯與系統思考', en: 'Underlying Logic & Mental Models' },
        question: {
            zh: '在剖析一個複雜的新現象、商業難題或現實決策時，你習慣從何處著手？',
            en: 'When deconstructing a complex problem or business case, how do you think?'
        },
        options: [
            {
                text: { zh: '看當紅網紅或熱門文章怎麼說，直接照搬套用最流行的流行語或套路做法。', en: 'Follow industry influencers and copy trending templates by analogy.' },
                score: 1,
                feedback: { zh: '【低分警示】類比思維的受害者。盲目照搬表象模板，一旦外部環境變數產生微小擾動，模型便會徹底失效。', en: 'Analogy trap. Surface-level mimicking fails when environment variables fluctuate.' }
            },
            {
                text: { zh: '單純憑藉自己過往有限的直覺經驗或單一學科視角下結論。', en: 'Rely solely on intuitive gut feeling and past singular experiences.' },
                score: 2,
                feedback: { zh: '【中分提示】過度依賴系統 1 快思直覺，容易掉入「鐵鎚人盲點」與確認偏差，無法看清多維系統的全貌。', en: 'Over-reliant on System 1 heuristics, vulnerable to the man-with-a-hammer bias.' }
            },
            {
                text: { zh: '用第一性原理追問 5 次為什麼，拆解系統的存量、流量與反饋迴路，並跨學科檢驗。', en: 'Apply first principles, 5 Whys, and cross-disciplinary causal feedback maps.' },
                score: 4,
                feedback: { zh: '【高分典範】底層邏輯大師！兼具馬斯克的第一性原理與梅多斯的系統思考視角，能洞穿事物本質並找到槓桿解。', en: 'Master system architect! Synthesizes Munger lattices and first principles reasoning to identify high-leverage points.' }
            }
        ]
    },
    {
        id: 'q5',
        dimension: 'action_systems',
        dimensionName: { zh: '全閉環輸出與實踐', en: 'Closed-Loop Output & Action' },
        question: {
            zh: '你平時吸收大量新資訊（看書、看影片、聽講座）與真實對外輸出/實踐應用的比例大概是？',
            en: 'What is your actual ratio of content consumption to tangible output?'
        },
        options: [
            {
                text: { zh: '9:1 或 10:0。只看不做，收藏夾裡存了上百篇好文章與幾十本書，但很少有自己的產出。', en: '9:1 or 10:0. Hoard dozens of unread books and bookmarks with zero synthesis.' },
                score: 1,
                feedback: { zh: '【低分警示】「資訊囤積症」。大腦將「收藏」誤以為「學會」；未經輸出與實踐的資訊，在 48 小時內就會被大腦當作垃圾清理。', en: 'Digital hoarder syndrome. Unexpressed knowledge decays within 48 hours.' }
            },
            {
                text: { zh: '6:4。偶爾會寫點閱讀隨筆或社群動態，但沒有形成穩定的知識交付、教導他人或專案落地系統。', en: '6:4. Occasionally jot down thoughts or social posts, but lack systematic delivery.' },
                score: 2,
                feedback: { zh: '【中分提示】具備良好的輸出意識，但缺乏工程級閉環體系。需要引入 CODE 模型或費曼白話輸出法建立個人知識資產。', en: 'Nascent output awareness, yet lacks an automated production pipeline and delivery habit.' }
            },
            {
                text: { zh: '3:7。嚴格落實費曼技巧，學完立刻寫文章、教同事、製作思維導圖，或在真實專案中落地交付。', en: '3:7 golden ratio. Apply Feynman method, teaching others or shipping projects.' },
                score: 4,
                feedback: { zh: '【高分典範】以輸出倒逼輸入的終身大師！完美踐行 3:7 黃金法則與費曼心法，知識轉化率高達 90% 以上，學習複利最高！', en: 'Master of the 3:7 output golden ratio. Exponential compounding via deliberate delivery and peer teaching!' }
            }
        ]
    },
    {
        id: 'q6',
        dimension: 'mental_models',
        dimensionName: { zh: '心智模型格柵與跨界遷移', en: 'Latticework & Mental Models' },
        question: {
            zh: '面對工作或生活中的未知難題，你如何調動腦中的知識儲備？',
            en: 'How do you deploy your mental knowledge base when confronting novel challenges?'
        },
        options: [
            {
                text: { zh: '就事論事，遇到什麼問題就抓瞎亂試，沒有固定的思考工具或模型概念。', en: 'Ad-hoc guessing without systematic models or framework anchors.' },
                score: 1,
                feedback: { zh: '【低分警示】經驗主義碎片化，每次面臨新難題都如同從零重新造輪子，耗能極大且成功率不可控。', en: 'Fragmented trial and error without structural heuristics or transferable principles.' }
            },
            {
                text: { zh: '習慣用自己最熟悉的單一本行專業知識去套用所有情境（如工程師只看技術、業務只看話術）。', en: 'Apply a single hammer from my core domain to every problem.' },
                score: 2,
                feedback: { zh: '【中分提示】查理·蒙格所謂「拿鐵鎚的人看什麼都像釘子」。需刻意補充物理、生物、心理等基礎學科模型。', en: 'Vulnerable to the man-with-a-hammer bias; enrich mental lattices with physics, biology, and economics.' }
            },
            {
                text: { zh: '調用多元思維模型格柵（如逆向思考、臨界質量、生態位、誘因機制），從多維度交叉審視。', en: 'Deploy Munger multidisciplinary lattices to triangulate reality across varied models.' },
                score: 4,
                feedback: { zh: '【高分典範】蒙格式格柵思維大師！能跨越學科壁壘，洞察事物背後的同構本質，決策精準度超群！', en: 'Exemplary polymath thinker. Triangulates truth across multidisciplinary first principles.' }
            }
        ]
    },
    {
        id: 'q7',
        dimension: 'metacognition',
        dimensionName: { zh: '元認知審計與客觀反省', en: 'Metacognition & Bias Audit' },
        question: {
            zh: '當你的核心判斷被客觀事實或他人提出有力反證無情打臉時，你的自然心態是？',
            en: 'When your core prediction is disproven by verified reality, how do you respond?'
        },
        options: [
            {
                text: { zh: '感到自尊心嚴重受挫，極力尋找藉口辯解、質疑對方動機，甚至惱羞成怒。', en: 'Feel deeply defensive, making excuses and questioning the other person\'s motive.' },
                score: 1,
                feedback: { zh: '【低分警示】將「觀點」與「個人身分自尊」高度綁定，屬於傳教士或檢察官心態，嚴重阻礙認知升級。', en: 'Ego attachment trap. Confusing beliefs with personal identity blocks intellectual growth.' }
            },
            {
                text: { zh: '心裡不太舒服，雖然表面接受，但私下裡依然不願意重新審視自己最初的推論邏輯。', en: 'Grudgingly accept on the surface, but avoid auditing the flawed logical reasoning.' },
                score: 2,
                feedback: { zh: '【中分提示】具備基本的理性認錯態度，但缺乏深入挖掘先驗謬誤的元認知審計工序，未來仍容易在同類盲點跌倒。', en: 'Passive acceptance without deep causal pre-mortem audit to update root priors.' }
            },
            {
                text: { zh: '「太棒了！我又發現了自己的盲區！」像科學家一樣欣喜若狂，立刻按照貝氏法則更新自己的認知信念。', en: '"Fantastic! Another blind spot uncovered!" Excitedly update priors like a true scientist.' },
                score: 4,
                feedback: { zh: '【高分典範】頂級科學家心態！深諳亞當·格蘭特《逆思維》精髓，將反證視為免費的大腦補丁，終身處於指數進化之中！', en: 'Supreme scientist mindset. Treats errors as the highest-grade raw fuel for belief calibration.' }
            }
        ]
    }
];

// 六大認知維度全景對照與科學破局矩陣表 (Master Comparative Matrix Table)
export const LEARNING_COMPARISON_MATRIX = [
    {
        id: 'neuroscience',
        name: { zh: '01 腦科學與神經認知底層', en: 'Neuroscience & Synaptic Allocation' },
        organ: { zh: '前額葉皮質 / 預設網絡 (DMN) / 海馬迴', en: 'PFC / DMN / Hippocampus' },
        mechanism: { zh: '突觸可塑性、髓鞘質增生、長期增益 (LTP)', en: 'Neuroplasticity, Myelination, LTP' },
        trap: { zh: '通宵熬夜苦讀、連續數小時高壓緊繃無留白', en: 'All-nighters, nonstop strain without breaks' },
        breakthrough: { zh: '90 分鐘人體節律衝刺 + 10 分鐘無螢幕漫步發散', en: '90m Ultradian sprint + 10m diffuse walk' },
        mentalModel: { zh: '專注與發散雙重模式、雙系統認知', en: 'Dual Thinking Modes, System 1 & 2' },
        multiplier: '3.2x',
        seminalBook: '《學習如何學習》[S1-43]'
    },
    {
        id: 'memory',
        name: { zh: '02 記憶編碼與科學提取', en: 'Memory & Retrieval Science' },
        organ: { zh: '海馬迴索引 ➔ 大腦新皮質長效網絡', en: 'Hippocampus to Neocortex' },
        mechanism: { zh: '費力提取效應 (Testing Effect)、間隔加固', en: 'Testing Effect, Spaced Consolidation' },
        trap: { zh: '反覆劃線螢光筆、重複刷書產生流暢度假象', en: 'Passive highlighting & fluency illusion' },
        breakthrough: { zh: '白紙閉卷默寫自檢、萊特納五階間隔複習盒', en: 'Closed-book blank recall & Leitner boxes' },
        mentalModel: { zh: '艾賓浩斯遺忘曲線、主動回想 (Active Recall)', en: 'Ebbinghaus Curve, Desirable Difficulty' },
        multiplier: '4.5x',
        seminalBook: '《超牢記憶法》[S4-84]'
    },
    {
        id: 'mindset',
        name: { zh: '03 成長心態與內在驅動', en: 'Growth Mindset & Inner Drive' },
        organ: { zh: '多巴胺獎賞迴路 / 腹側紋狀體 / 杏仁核調節', en: 'Dopamine & Norepinephrine axes' },
        mechanism: { zh: '挑戰與技能動態平衡、耶基斯-多德森倒U曲線', en: 'Yerkes-Dodson Arousal, +4% stretch challenge' },
        trap: { zh: '固定型逃避卡關、在舒適圈自我感動', en: 'Fixed mindset avoidance, comfort zone plateaus' },
        breakthrough: { zh: '習慣堆疊兩分鐘啟動、5% 邊界微技能攻堅', en: 'Habit stacking 2-min rule, 5% stretch drilling' },
        mentalModel: { zh: '心流通道 (Flow)、原子習慣四步迴路', en: 'The Flow Channel, Atomic Habit Loop' },
        multiplier: '3.8x',
        seminalBook: '《原子習慣》[S2-11]'
    },
    {
        id: 'mental_models',
        name: { zh: '04 學習哲學與心智模型', en: 'Mental Models & Latticework' },
        organ: { zh: '全腦跨聯想神經迴路 / 聯覺網絡', en: 'Inter-hemispheric semantic associative web' },
        mechanism: { zh: '跨學科同構性識別、高階基模編碼', en: 'Isomorphism recognition, high-order schema' },
        trap: { zh: '拿著鐵鎚找釘子 (單一學科偏見)、盲從表象類比', en: 'Man with a hammer bias, surface analogies' },
        breakthrough: { zh: '第一性原理拆解公理、查理·蒙格格柵思維跨界互檢', en: 'First principles dissection & Munger latticework' },
        mentalModel: { zh: '第一性原理、逆向思維、系統思考', en: 'First Principles, Inversion, Systems Thinking' },
        multiplier: '5.0x',
        seminalBook: '《窮查理的普通常識》[S1-38]'
    },
    {
        id: 'underlying_logic',
        name: { zh: '05 底層邏輯與系統思考', en: 'Underlying Logic & Systems' },
        organ: { zh: '前額葉背外側皮質 (DLPFC) 監控中心', en: 'Dorsolateral Prefrontal Cortex (DLPFC)' },
        mechanism: { zh: '思考自己的思考 (Thinking about Thinking)、誤差修正', en: 'Self-monitoring, Bayesian prior updating' },
        trap: { zh: '達克效應愚昧山丘、頭痛醫頭症狀解', en: 'Dunning-Kruger trap, symptom band-aids' },
        breakthrough: { zh: '5-Why 本質回溯、二階連鎖推演、因果迴路槓桿點', en: '5-Why root search, second-order cascade, leverage points' },
        mentalModel: { zh: '第一性原理、系統動力學、貝氏更新', en: 'First Principles, Systems Dynamics, Bayesian' },
        multiplier: '4.8x',
        seminalBook: '《底層邏輯 I》[S1-02]'
    },
    {
        id: 'action_systems',
        name: { zh: '06 全閉環實踐學習系統', en: 'Closed-Loop Actionable Systems' },
        organ: { zh: '運動皮質 / 小腦 / 神經突觸髓鞘封裝', en: 'Motor Cortex / Cerebellum / Myelin Sheathing' },
        mechanism: { zh: '心理表徵精準修復、輸學合一以教代學', en: 'Mental representation calibration, Feynman loops' },
        trap: { zh: '只進不出「資訊囤積症」、低水平無效重複 (天花板)', en: 'Information hoarding, automated plateaus' },
        breakthrough: { zh: '3:7 輸學黃金比例、費曼白話外行教學、微技能邊界攻堅', en: '3:7 Output ratio, Feynman teaching, micro-skills' },
        mentalModel: { zh: '費曼學習法、第二大腦 CODE、超速學習 9 原則', en: 'Feynman Technique, CODE Framework, Ultralearning' },
        multiplier: '6.2x',
        seminalBook: '《刻意練習》[S1-10]'
    }
];

// 輸學合一 3 階科學閱讀工作流 (Scientific Reading Workflow)
export const SCIENTIFIC_READING_FRAMEWORK = [
    {
        stage: 'Stage 1',
        name: { zh: '課前定位與問題錨定', en: 'Pre-Read Anchoring' },
        ratio: '15% 時間',
        tag: '框架先行',
        icon: 'Target',
        actions: [
            { zh: 'SQ3R 掃描：花 5 分鐘通覽目錄、前言與每章小結，建立心智骨架', en: 'SQ3R scan of TOC, preface, chapter summaries' },
            { zh: '提出 3 個核心問題：帶著個人真實挑戰閱讀，將大腦切換為「主動尋找答案」狀態', en: 'Draft 3 core hypotheses to verify' },
            { zh: '設定認知預期：這本書要解決我工作或生活中的哪一個根本阻礙？', en: 'Anchor personal problem statement' }
        ]
    },
    {
        stage: 'Stage 2',
        name: { zh: '深度咀嚼與主動提取', en: 'Active Digestion & Recall' },
        ratio: '35% 時間',
        tag: '拒絕假熟',
        icon: 'Brain',
        actions: [
            { zh: '切斷被動螢光筆：讀完一小節立刻合上書，在紙上憑記憶手繪主要邏輯樹', en: 'Closed-book blank page retrieval after each chapter' },
            { zh: '標記 1-2 個底層思維模型：將案例抽象提煉為可遷移的公理', en: 'Extract 1-2 transferable mental models' },
            { zh: '雙模式發散：閱讀 45 分鐘後強制暫停，閉目或散步 10 分鐘，啟動預設網絡固化突觸', en: '45m focus sprint followed by 10m diffuse walk' }
        ]
    },
    {
        stage: 'Stage 3',
        name: { zh: '費曼外行教學與落地交付', en: 'Feynman Delivery & Action' },
        ratio: '50% 時間',
        tag: '輸學閉環',
        icon: 'Sparkles',
        actions: [
            { zh: '費曼通俗講述：用 8 歲小孩能懂的大白話，向朋友、同事或自己錄音口述核心洞見', en: 'Explain aloud using 8-year-old vernacular' },
            { zh: '制定 7 天微行動協議：只挑選書中最有震撼力的一項心法，立刻轉化為行為習慣', en: 'Formulate a 7-day micro-action protocol' },
            { zh: '沉澱為第二大腦資產：將精華收錄入筆記庫，編入查理·蒙格的多元思維模型格柵', en: 'Archive into personal digital second brain' }
        ]
    }
];
