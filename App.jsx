import { useState, useEffect } from "react";

// ========== DATA ==========
const LOVE_SCENES = [
  { scene: "休日の朝、目が覚めたら隣に彼がいる場面", emoji: "🌅" },
  { scene: "二人で手を繋いで街を歩いている場面", emoji: "🤝" },
  { scene: "彼がまこの話を真剣に聞いてくれている場面", emoji: "💬" },
  { scene: "「世界で一番大切なのはまこ」と言ってくれる場面", emoji: "💗" },
  { scene: "一緒にご飯を作って笑っている場面", emoji: "🍳" },
  { scene: "彼が送り迎えして「お疲れ様」と迎えてくれる場面", emoji: "🚗" },
  { scene: "旅行先で二人で景色を見ている場面", emoji: "✈️" },
  { scene: "彼がまこのことをすごく可愛いと思っている場面", emoji: "🌸" },
  { scene: "彼がプレゼントを持って笑顔で現れる場面", emoji: "🎁" },
  { scene: "電話で「声聞きたかった」と言われる場面", emoji: "📞" },
  { scene: "新居の家具を一緒に選んでいる場面", emoji: "🏠" },
  { scene: "「良い旦那さんつかまえたね」と言われる場面", emoji: "💍" },
];

const DIARY_TEMPLATES = {
  "わくわく✨": [
    "今日も彼と過ごして、胸がいっぱいになった。朝起きたら「おはよう、今日もかわいい」って言ってくれて、それだけで一日が輝いて見えた。彼の隣にいると、自分がすごく大切にされているってわかる。こんな毎日が当たり前になっていることが、幸せすぎてこわいくらい。",
    "今日はほんとうに最高の一日だった。彼がずっと手を離さないでいてくれて、歩きながらたくさん話した。くだらない話で二人で笑って、それだけで幸せだった。「まこといると楽しい」って言ってくれた言葉、ずっと忘れない。",
    "彼と一緒にいると時間があっという間に過ぎる。今日も気づいたらこんな時間。帰り際に「また明日ね」って言われるたびに、また会えるのが楽しみになる。こんな人に出会えたこと、本当にラッキーだと思う。",
  ],
  "穏やか🌸": [
    "今日も彼と静かな時間を過ごした。特別なことは何もなかったけど、それがいい。隣にいるだけで安心できる人がいることの、なんてありがたいことか。彼の存在が、私の日常をやわらかくしてくれている。",
    "今日は二人でゆっくり過ごした。彼がそっと体調を気にしてくれて、「無理しないでね」って言ってくれた。その一言で、全部報われる気がした。こんなふうに大切にされる毎日が、今の私の当たり前になっている。",
    "穏やかな一日だった。彼と並んでいると、不思議と何も心配しなくていい気がする。その安心感が、私をやさしい気持ちにしてくれる。",
  ],
  "ちょっと不安😔": [
    "今日は少し不安な気持ちがあったけど、彼が話を全部聞いてくれた。途中で口を挟まず、ただそばにいてくれた。「まこの気持ちが一番大事」って言われて、涙が出そうになった。彼がいれば、きっと大丈夫。",
    "今日はちょっとしんどかった。でも彼に連絡したら、すぐ「どうした？話聞くよ」って返ってきた。それだけで半分楽になった。私にはこんなに心強い人がいる。それが本当にありがたい。",
    "不安な気持ちを正直に話したら、彼は否定しないで全部受け止めてくれた。「大丈夫、一緒に考えよう」って。その言葉に、じんわり安心した。この人となら、どんなことも乗り越えられる気がする。",
  ],
  "やる気満々💪": [
    "今日は仕事も頑張れたし、彼にも会えた。最高の一日。彼が「まこほんとすごいね」って褒めてくれて、もっと頑張ろうって思えた。好きな人に認めてもらえることが、こんなにパワーになるとは思わなかった。",
    "彼に今日の仕事の話をしたら、目をキラキラさせて聞いてくれた。「それかっこいい、さすが」って言われて照れた。私のことをこんなふうに応援してくれる人がいる。それが、毎日の原動力になっている。",
    "やる気に満ちた一日の終わりに、彼の声が聞けた。「今日もお疲れ様、ゆっくり休んでね」って。この一言で、全部の疲れが消える。明日もまた頑張れそう。",
  ],
  "眠い😪": [
    "眠くてぼーっとしていたら、彼から「ちゃんとご飯食べた？」ってメッセージが来た。体調をいつも気にしてくれる彼がいると、自分を大切にしようって思える。",
    "今日はへとへとだったけど、彼の顔を見たら少し元気になった。「無理しないで」ってぎゅっとしてくれて、そのままうとうとしてしまった。気づいたらブランケットをかけてくれていた。この人といると、安心して休める。",
    "眠たい一日だったけど、彼が「今日はゆっくりしよう」って言ってくれた。特別じゃない日が、一番特別かもしれない。",
  ],
};

const IMAGINING_SCRIPTS = {
  "🌅": "目を覚ますと、温かな光の中に彼がいる。鼻が高くて、歯並びのきれいな笑顔でこちらを見ている。「おはよう」と低くて穏やかな声が聞こえる。大きな手がそっと頭に触れる。全身に広がる安心感。ここが私の場所だと、体が知っている。",
  "🤝": "並んで歩いていると、自然に手が繋がれる。大きくて温かい手。歩くたびに、守られている感覚がある。隣を見上げると彼が微笑んでいる。「どこ行きたい？」その言葉が、私のためだけに向けられている。",
  "💬": "話し始めると、彼は真剣な目でこちらを見る。途中で遮らず、ただ聞いてくれる。私の話が彼にとって大切なものだとわかる。その眼差しが、私を満たしていく。",
  "💗": "「世界で一番大切なのはまこ」静かに、でもはっきりと言ってくれる。胸の奥がじんわりと温かくなる。この言葉を、この人から聞けること。それだけで、生きていてよかったと思う。",
  "🍳": "キッチンに二人の笑い声が響く。くだらないやりとりが愛しい。湯気と香りの中で、二人の時間が流れる。こんな日常が、私の宝物。",
  "🚗": "仕事終わり、外に出ると彼の車がある。「お疲れ様」と窓から手を振ってくれる。助手席に乗り込むと、ほっと息が抜ける。この時間が、一日の中で一番好き。",
  "✈️": "見たことのない景色の前に、二人で立っている。「来てよかったね」「うん」。言葉は少なくていい。この人と見る景色は、全部特別になる。",
  "🌸": "彼がじっとこちらを見ている。「かわいいなと思って」と照れもせず言う。私はこの人に、心から愛されている。",
  "🎁": "「はい、これ」と差し出される袋。「まこが好きだから」それだけ。プレゼントより、考えてくれた時間が嬉しい。",
  "📞": "「声聞きたくて」と言う。遠くにいても、この人はいつも私のことを思ってくれている。",
  "🏠": "二人でカタログを広げている。意見が合うたびに、未来が一歩近づく。この人と作る家に、私はいる。そのことが、じんわりと嬉しい。",
  "💍": "「良い旦那さんつかまえたね」と言われた。この人を選んで、この人に選ばれた。それが、今の私の全部。",
};

const ALL_AFFIRMATIONS = [
  "私はすでに深く愛されている",
  "理想の彼氏は今、私に向かってきている",
  "私は安心感に包まれて毎日を過ごしている",
  "まこは世界で一番大切にされている",
  "こんなに良い人と巡り会えてラッキーすぎる",
  "私にふさわしい愛は、もうすぐそこにある",
  "私は愛を受け取る準備ができている",
  "私の笑顔が、最高の彼氏を引き寄せる",
  "豊かな愛が、自然と私のところにやってくる",
  "私はただいるだけで、愛される存在だ",
  "理想の未来は、すでに動き始めている",
  "私が幸せでいることが、引き寄せを加速させる",
  "出会いは必然。私にふさわしい人が来る",
  "私は安心して愛を受け取れる",
];

const WISH_CARDS = [
  { emoji: "💫", title: "宇宙からのサイン", message: "今日、あなたの願いは確実に宇宙に届いています。焦らなくて大丈夫。" },
  { emoji: "🌹", title: "愛のメッセージ", message: "あなたはすでに愛される準備ができています。心を開いていてください。" },
  { emoji: "✨", title: "引き寄せ加速中", message: "あなたの振動数が上がっています。理想の彼氏との出会いは近い。" },
  { emoji: "🦋", title: "変容のとき", message: "あなたは今、大きく変わっています。その変化が素敵な出会いを呼びます。" },
  { emoji: "🌙", title: "月からの贈り物", message: "今夜、理想の未来をイメージしながら眠りについてください。夢が現実になります。" },
  { emoji: "🌸", title: "桜の約束", message: "花が咲くように、あなたの願いも必ず形になります。今は根を張る時期。" },
  { emoji: "🔑", title: "扉が開く", message: "あなたが求めているものは、あなたを求めています。扉はもう開いています。" },
  { emoji: "💎", title: "あなたの価値", message: "あなたはダイヤモンド。磨かれるほど輝く。今のあなたは最高に輝いています。" },
  { emoji: "🌊", title: "流れに乗って", message: "抗わなくていい。宇宙の流れに身を任せると、自然と引き寄せられていきます。" },
  { emoji: "🎯", title: "的中", message: "あなたの意図は明確です。的は絞られています。あとは受け取るだけ。" },
];

const CHECKLIST_ITEMS = [
  "今日のアファーメーションを読んだ",
  "鏡を見て自分に笑顔を向けた",
  "理想の未来を5分イメージした",
  "今日あった良いことを3つ思い浮かべた",
  "自分を大切にする行動を一つした",
  "「ありがとう」を心から言えた",
];

const DEFAULT_BOYFRIEND_LIST = [
  "まこの話たくさん聞いてくれる",
  "たくさん褒めてくれる",
  "まこのことをすごく可愛いと思っている",
  "まこの体調を気にしてくれる",
  "掃除洗濯洗い物やってくれる",
  "お金を稼ぐのが得意",
  "身長170センチ以上",
  "鼻が高い・歯並びが綺麗",
  "メンタルが強くて、まこには優しい",
  "すぐ手を繋ぎたいらしい",
  "まこの送り迎えをしたがる",
  "まこ大好き星人",
  "言葉にして伝えてくれる",
  "1番の相談相手",
  "犬系・男らしくて頼れる",
  "世界で一番大切なのはまこ！",
];

const MOOD_COLORS = {
  "わくわく✨": "#f59e0b",
  "穏やか🌸": "#d4829a",
  "ちょっと不安😔": "#9ca3d4",
  "やる気満々💪": "#6dbf9e",
  "眠い😪": "#b89fd4",
};

function getDiary(mood, sceneEmoji, userText) {
  const templates = DIARY_TEMPLATES[mood] || DIARY_TEMPLATES["穏やか🌸"];
  const idx = (sceneEmoji.codePointAt(0) || 0) % templates.length;
  const base = templates[idx];
  if (userText && userText.trim()) return userText.trim() + "。\n\n" + base;
  return base;
}

// ========== DESIGN TOKENS ==========
// ベース：ほんのり温かみのあるクリーム白 × くすみローズ × チャコール
const C = {
  bg:        "#fdf8f5",       // クリーム白
  surface:   "#ffffff",
  card:      "#ffffff",
  border:    "#ede8e4",
  borderSoft:"#f3ede9",
  rose:      "#c9798f",       // くすみローズ（メインアクセント）
  roseMid:   "#d99daf",       // ミドルローズ
  roseLight: "#ecc4cf",       // ライトローズ
  rosePale:  "#f7ecee",       // 極淡ローズ（背景用）
  roseDim:   "#9e5a6e",       // ダークローズ（テキスト）
  text:      "#2c2320",       // チャコールブラウン
  textMid:   "#6b5b58",       // ミドルブラウン
  textDim:   "#9e8e8b",       // 薄いブラウン
  textMuted: "#c4b4b1",       // ミュートブラウン
  cream:     "#f5ede8",       // クリーム
  night:     "#1e1628",       // 夜タブ用ダーク
};

export default function App() {
  const [tab, setTab] = useState("home");
  const [todayScene, setTodayScene] = useState(null);
  const [mood, setMood] = useState("");
  const [userText, setUserText] = useState("");
  const [diary, setDiary] = useState("");
  const [imagineScene, setImagineScene] = useState(null);
  const [saved, setSaved] = useState([]);
  const [streak, setStreak] = useState(0);
  const [savedToday, setSavedToday] = useState(false);
  const [showSaveAnim, setShowSaveAnim] = useState(false);
  const [todayAffirmation, setTodayAffirmation] = useState("");
  const [bfList, setBfList] = useState(DEFAULT_BOYFRIEND_LIST);
  const [newBfItem, setNewBfItem] = useState("");
  const [editingBf, setEditingBf] = useState(null);
  const [visionImages, setVisionImages] = useState([]);
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newImageLabel, setNewImageLabel] = useState("");
  const [drawnCard, setDrawnCard] = useState(null);
  const [cardDrawn, setCardDrawn] = useState(false);
  const [moodLog, setMoodLog] = useState([]);
  const [checkedItems, setCheckedItems] = useState([]);
  const [realities, setRealities] = useState([]);
  const [newReality, setNewReality] = useState("");

  useEffect(() => {
    const init = async () => {
      try {
        const keys = ["love-saved","love-streak","love-lastdate","love-bflist","love-visions","love-moodlog","love-realities","love-carddate","love-cardval","love-checklist"];
        const results = await Promise.allSettled(keys.map(k => window.storage.get(k)));
        const [sv,st,ld,bfl,vi,ml,rl,cd,cdv,ck] = results.map(r => r.status==="fulfilled"?r.value:null);
        if (sv) setSaved(JSON.parse(sv.value));
        if (st) setStreak(parseInt(st.value));
        if (bfl) setBfList(JSON.parse(bfl.value));
        if (vi) setVisionImages(JSON.parse(vi.value));
        if (ml) setMoodLog(JSON.parse(ml.value));
        if (rl) setRealities(JSON.parse(rl.value));
        if (ck) setCheckedItems(JSON.parse(ck.value));
        const today = new Date().toDateString();
        if (ld && ld.value === today) setSavedToday(true);
        if (cd && cd.value === today && cdv) { setDrawnCard(JSON.parse(cdv.value)); setCardDrawn(true); }
      } catch {}
    };
    init();
    const dayIdx = Math.floor(Date.now() / 86400000) % ALL_AFFIRMATIONS.length;
    setTodayAffirmation(ALL_AFFIRMATIONS[dayIdx]);
    pickScene();
  }, []);

  const pickScene = () => {
    setTodayScene(LOVE_SCENES[Math.floor(Math.random() * LOVE_SCENES.length)]);
    setDiary(""); setUserText("");
  };

  const handleDiary = () => {
    if (!mood || !todayScene) return;
    setDiary(getDiary(mood, todayScene.emoji, userText));
    const today = new Date().toLocaleDateString("ja-JP");
    const newLog = [{ date: today, mood, color: MOOD_COLORS[mood] || C.rose }, ...moodLog.slice(0, 29)];
    setMoodLog(newLog);
    window.storage.set("love-moodlog", JSON.stringify(newLog)).catch(() => {});
  };

  const handleSave = async () => {
    if (!diary || !todayScene) return;
    const today = new Date().toDateString();
    const entry = { date: new Date().toLocaleDateString("ja-JP"), scene: todayScene.scene, emoji: todayScene.emoji, diary, mood };
    const newSaved = [entry, ...saved];
    setSaved(newSaved);
    try {
      await window.storage.set("love-saved", JSON.stringify(newSaved));
      if (!savedToday) {
        const ns = streak + 1; setStreak(ns);
        await window.storage.set("love-streak", String(ns));
        await window.storage.set("love-lastdate", today);
        setSavedToday(true);
      }
    } catch {}
    setShowSaveAnim(true);
    setTimeout(() => setShowSaveAnim(false), 2000);
  };

  const handleDrawCard = async () => {
    const card = WISH_CARDS[Math.floor(Math.random() * WISH_CARDS.length)];
    setDrawnCard(card); setCardDrawn(true);
    const today = new Date().toDateString();
    await window.storage.set("love-carddate", today).catch(() => {});
    await window.storage.set("love-cardval", JSON.stringify(card)).catch(() => {});
  };

  const toggleCheck = async (item) => {
    const n = checkedItems.includes(item) ? checkedItems.filter(i => i !== item) : [...checkedItems, item];
    setCheckedItems(n);
    await window.storage.set("love-checklist", JSON.stringify(n)).catch(() => {});
  };

  const addReality = async () => {
    if (!newReality.trim()) return;
    const n = [{ text: newReality.trim(), date: new Date().toLocaleDateString("ja-JP") }, ...realities];
    setRealities(n); setNewReality("");
    await window.storage.set("love-realities", JSON.stringify(n)).catch(() => {});
  };

  const addBfItem = async () => {
    if (!newBfItem.trim()) return;
    const n = [...bfList, newBfItem.trim()]; setBfList(n); setNewBfItem("");
    await window.storage.set("love-bflist", JSON.stringify(n)).catch(() => {});
  };

  const removeBfItem = async (idx) => {
    const n = bfList.filter((_, i) => i !== idx); setBfList(n);
    await window.storage.set("love-bflist", JSON.stringify(n)).catch(() => {});
  };

  const addVisionImage = async () => {
    if (!newImageUrl.trim()) return;
    const n = [...visionImages, { url: newImageUrl.trim(), label: newImageLabel.trim() || "理想のイメージ" }];
    setVisionImages(n); setNewImageUrl(""); setNewImageLabel("");
    await window.storage.set("love-visions", JSON.stringify(n)).catch(() => {});
  };

  const removeVisionImage = async (idx) => {
    const n = visionImages.filter((_, i) => i !== idx); setVisionImages(n);
    await window.storage.set("love-visions", JSON.stringify(n)).catch(() => {});
  };

  const tabItems = [
    ["home",    "◇", "ホーム"],
    ["diary",   "✍", "日記"],
    ["imagine", "◐", "月夜"],
    ["vision",  "⊞", "未来"],
    ["history", "≡", "記録"],
  ];

  // ---- shared style helpers ----
  const card = (extra = {}) => ({
    background: C.card,
    borderRadius: 18,
    border: `1px solid ${C.border}`,
    padding: "18px",
    ...extra,
  });

  const label = (extra = {}) => ({
    fontSize: 10,
    letterSpacing: 3,
    color: C.textMuted,
    marginBottom: 10,
    fontWeight: 500,
    ...extra,
  });

  const inputStyle = {
    width: "100%",
    padding: "11px 14px",
    borderRadius: 12,
    border: `1px solid ${C.border}`,
    background: C.bg,
    color: C.text,
    fontSize: 13,
    fontFamily: "inherit",
    outline: "none",
    boxSizing: "border-box",
  };

  const primaryBtn = (disabled = false) => ({
    width: "100%",
    padding: "14px",
    borderRadius: 14,
    border: "none",
    background: disabled
      ? C.border
      : `linear-gradient(135deg, ${C.rose}, ${C.roseMid})`,
    color: disabled ? C.textMuted : "#fff",
    fontSize: 14,
    fontWeight: 700,
    cursor: disabled ? "not-allowed" : "pointer",
    letterSpacing: 0.5,
    boxShadow: disabled ? "none" : `0 4px 18px rgba(201,121,143,0.25)`,
    transition: "all 0.2s",
  });

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif", color: C.text, maxWidth: 480, margin: "0 auto", paddingBottom: 76 }}>

      {/* Header */}
      <div style={{ background: "rgba(253,248,245,0.92)", backdropFilter: "blur(14px)", borderBottom: `1px solid ${C.border}`, padding: "18px 20px 14px", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 8, letterSpacing: 4, color: C.textMuted, marginBottom: 3 }}>MANIFESTATION JOURNAL</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.roseDim, letterSpacing: -0.5 }}>未来日記</div>
          </div>
          <div style={{ background: C.rosePale, border: `1px solid ${C.roseLight}`, borderRadius: 24, padding: "7px 14px", display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ fontSize: 13 }}>🔥</span>
            <span style={{ fontSize: 15, fontWeight: 800, color: C.rose }}>{streak}</span>
            <span style={{ fontSize: 9, color: C.textDim }}>日連続</span>
          </div>
        </div>
        {todayAffirmation && (
          <div style={{ marginTop: 12, background: C.rosePale, border: `1px solid ${C.roseLight}`, borderRadius: 12, padding: "9px 16px", fontSize: 12, color: C.roseDim, textAlign: "center", fontStyle: "italic", letterSpacing: 0.3 }}>
            ＊ 「{todayAffirmation}」
          </div>
        )}
      </div>

      <div style={{ padding: "18px 14px" }}>

        {/* ===== HOME ===== */}
        {tab === "home" && (
          <div>
            {/* Wish Card */}
            <div style={{ marginBottom: 16 }}>
              <div style={label()}>今日の願いカード</div>
              {!cardDrawn ? (
                <button onClick={handleDrawCard} style={{ width: "100%", padding: "26px", borderRadius: 20, border: `1.5px dashed ${C.roseLight}`, background: C.rosePale, cursor: "pointer", fontSize: 14, color: C.rose, fontWeight: 700, letterSpacing: 1 }}>
                  ✦ カードを引く
                </button>
              ) : drawnCard && (
                <div style={{ ...card(), background: C.rosePale, border: `1px solid ${C.roseLight}`, textAlign: "center", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: -20, right: -20, fontSize: 80, opacity: 0.08 }}>{drawnCard.emoji}</div>
                  <div style={{ fontSize: 34, marginBottom: 8 }}>{drawnCard.emoji}</div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: C.roseDim, marginBottom: 10, letterSpacing: 0.5 }}>{drawnCard.title}</div>
                  <div style={{ fontSize: 13, color: C.textMid, lineHeight: 1.85 }}>{drawnCard.message}</div>
                </div>
              )}
            </div>

            {/* Checklist */}
            <div style={{ ...card(), marginBottom: 14 }}>
              <div style={label()}>引き寄せチェックリスト</div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 11, color: C.textDim }}>{checkedItems.length} / {CHECKLIST_ITEMS.length} 完了</span>
                <span style={{ fontSize: 11, color: C.rose, fontWeight: 700 }}>{Math.round(checkedItems.length / CHECKLIST_ITEMS.length * 100)}%</span>
              </div>
              <div style={{ width: "100%", height: 3, background: C.borderSoft, borderRadius: 2, marginBottom: 14, overflow: "hidden" }}>
                <div style={{ width: `${(checkedItems.length / CHECKLIST_ITEMS.length) * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.rose}, ${C.roseMid})`, borderRadius: 2, transition: "width 0.4s ease" }} />
              </div>
              {CHECKLIST_ITEMS.map((item, i) => (
                <div key={i} onClick={() => toggleCheck(item)} style={{ display: "flex", alignItems: "center", padding: "10px 0", cursor: "pointer", borderBottom: i < CHECKLIST_ITEMS.length - 1 ? `1px solid ${C.borderSoft}` : "none" }}>
                  <div style={{ width: 18, height: 18, borderRadius: 5, border: `1.5px solid`, borderColor: checkedItems.includes(item) ? C.rose : C.border, background: checkedItems.includes(item) ? C.rose : "transparent", display: "flex", alignItems: "center", justifyContent: "center", marginRight: 12, flexShrink: 0, transition: "all 0.2s" }}>
                    {checkedItems.includes(item) && <span style={{ color: "#fff", fontSize: 11, fontWeight: 900 }}>✓</span>}
                  </div>
                  <span style={{ fontSize: 13, color: checkedItems.includes(item) ? C.textMuted : C.text, textDecoration: checkedItems.includes(item) ? "line-through" : "none", transition: "all 0.2s" }}>{item}</span>
                </div>
              ))}
            </div>

            {/* Reality counter */}
            <div style={card()}>
              <div style={label()}>小さな実現を記録</div>
              <div style={{ fontSize: 11, color: C.textDim, marginBottom: 12 }}>引き寄せが起きた瞬間を残そう（{realities.length} 件）</div>
              <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                <input value={newReality} onChange={e => setNewReality(e.target.value)} onKeyDown={e => e.key === "Enter" && addReality()}
                  placeholder="例：いい感じの人に話しかけられた"
                  style={{ ...inputStyle, flex: 1 }} />
                <button onClick={addReality} style={{ padding: "11px 16px", borderRadius: 12, border: "none", background: C.rose, color: "#fff", fontSize: 18, fontWeight: 900, cursor: "pointer" }}>+</button>
              </div>
              {realities.slice(0, 5).map((r, i) => (
                <div key={i} style={{ padding: "10px 12px", background: C.rosePale, borderRadius: 10, marginBottom: 6, fontSize: 12, color: C.textMid, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span><span style={{ color: C.roseLight, marginRight: 8 }}>✦</span>{r.text}</span>
                  <span style={{ fontSize: 10, color: C.textMuted, flexShrink: 0, marginLeft: 8 }}>{r.date}</span>
                </div>
              ))}
              {realities.length > 5 && <div style={{ fontSize: 11, color: C.textMuted, textAlign: "center", marginTop: 4 }}>他 {realities.length - 5} 件</div>}
            </div>
          </div>
        )}

        {/* ===== DIARY ===== */}
        {tab === "diary" && todayScene && (
          <div>
            <div style={{ ...card(), marginBottom: 14, background: C.rosePale, border: `1px solid ${C.roseLight}`, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -14, right: -14, fontSize: 64, opacity: 0.08 }}>{todayScene.emoji}</div>
              <div style={label()}>TODAY'S SCENE</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.roseDim, lineHeight: 1.6, marginBottom: 12 }}>{todayScene.emoji}　{todayScene.scene}</div>
              <button onClick={pickScene} style={{ fontSize: 11, color: C.textDim, background: "transparent", border: `1px solid ${C.border}`, borderRadius: 8, padding: "4px 10px", cursor: "pointer" }}>↺ 別のシーン</button>
            </div>

            <div style={{ marginBottom: 14 }}>
              <div style={label()}>今日の気分は？</div>
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {[["わくわく✨","#fde68a"],["穏やか🌸","#f7d6de"],["ちょっと不安😔","#dde0f5"],["やる気満々💪","#d1f0e4"],["眠い😪","#ead5f5"]].map(([m, bg]) => (
                  <button key={m} onClick={() => setMood(m)} style={{ padding: "7px 13px", borderRadius: 20, border: `1.5px solid`, borderColor: mood === m ? C.rose : C.border, background: mood === m ? bg : C.surface, color: mood === m ? C.roseDim : C.textDim, fontWeight: mood === m ? 700 : 400, fontSize: 12, cursor: "pointer", transition: "all 0.15s" }}>{m}</button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <div style={label()}>書き始めてみる（任意）</div>
              <textarea value={userText} onChange={e => setUserText(e.target.value)} placeholder="今日も彼が..."
                style={{ ...inputStyle, minHeight: 72, lineHeight: 1.8, resize: "vertical" }} />
            </div>

            <button onClick={handleDiary} disabled={!mood} style={{ ...primaryBtn(!mood), marginBottom: 14 }}>
              ✦ 今日の日記を書く
            </button>

            {diary && (
              <div style={{ ...card(), border: `1px solid ${C.roseLight}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div style={label({ marginBottom: 0 })}>TODAY'S DIARY</div>
                  <div style={{ fontSize: 10, color: C.textMuted }}>{new Date().toLocaleDateString("ja-JP")}</div>
                </div>
                <div style={{ fontSize: 13, lineHeight: 1.95, color: C.textMid, whiteSpace: "pre-wrap", marginBottom: 14, fontStyle: "italic" }}>{diary}</div>
                <button onClick={handleSave} style={{ width: "100%", padding: "11px", borderRadius: 11, border: `1px solid ${C.roseLight}`, background: savedToday ? "transparent" : C.rosePale, color: savedToday ? C.textMuted : C.rose, fontWeight: 700, fontSize: 12, cursor: savedToday ? "default" : "pointer", transition: "all 0.2s" }}>
                  {showSaveAnim ? "✦ 保存しました" : savedToday ? "✓ 今日は保存済み" : "✦ 日記を保存する"}
                </button>
              </div>
            )}
          </div>
        )}

        {/* ===== IMAGINE ===== */}
        {tab === "imagine" && (
          <div>
            <div style={{ background: "linear-gradient(160deg, #16102a, #221640)", borderRadius: 20, padding: "26px 22px", marginBottom: 16, textAlign: "center", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 0%, rgba(180,140,255,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
              <div style={{ fontSize: 34, marginBottom: 10 }}>🌙</div>
              <div style={{ fontSize: 17, fontWeight: 800, color: "#e2d5ff", marginBottom: 6, letterSpacing: 0.5 }}>夜のイメージング</div>
              <div style={{ fontSize: 12, color: "#8a7aaa", lineHeight: 1.75 }}>シーンを選んで目を閉じてください<br/>五感で感じることが大切です</div>
            </div>

            {!imagineScene ? (
              <div>
                {LOVE_SCENES.map((sc, i) => (
                  <button key={i} onClick={() => setImagineScene(sc)} style={{ display: "flex", alignItems: "center", width: "100%", textAlign: "left", padding: "13px 16px", marginBottom: 7, borderRadius: 14, border: `1px solid ${C.border}`, background: C.surface, color: C.text, fontSize: 13, cursor: "pointer" }}>
                    <span style={{ fontSize: 20, marginRight: 12 }}>{sc.emoji}</span>
                    <span style={{ color: C.textMid, flex: 1 }}>{sc.scene}</span>
                    <span style={{ color: C.textMuted, fontSize: 16 }}>›</span>
                  </button>
                ))}
              </div>
            ) : (
              <div>
                <div style={{ background: "#16102a", border: "1px solid #2e2050", borderRadius: 20, padding: "20px", marginBottom: 12 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#e2d5ff", marginBottom: 14 }}>{imagineScene.emoji}　{imagineScene.scene}</div>
                  <div style={{ background: "rgba(180,140,255,0.07)", borderRadius: 12, padding: "14px", marginBottom: 14, fontSize: 13, lineHeight: 1.95, color: "#b8a8d8", fontStyle: "italic", border: "1px solid rgba(180,140,255,0.15)" }}>
                    {IMAGINING_SCRIPTS[imagineScene.emoji] || "目を閉じて、彼との幸せな場面を思い浮かべてください。"}
                  </div>
                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 14 }}>
                    <div style={{ fontSize: 10, letterSpacing: 3, color: "#6a5a88", marginBottom: 12 }}>五感ガイド</div>
                    {[["👁 視覚","鼻が高くて歯並びがきれい、ずっと見ていたい顔を思い浮かべて"],["👂 聴覚","「まこが一番大切」という声のトーン、温かさを感じて"],["🤲 触覚","大きくて温かい手を繋いだ感覚、守られている安心感を感じて"],["💗 感情","胸の奥からじんわり広がる安心感と幸せを全身で感じて"]].map(([sense, text]) => (
                      <div key={sense} style={{ marginBottom: 10 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: "#c4b0f0", marginBottom: 3 }}>{sense}</div>
                        <div style={{ fontSize: 12, color: "#8a7aaa", lineHeight: 1.65 }}>{text}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 14, padding: "11px", background: "rgba(180,140,255,0.08)", borderRadius: 10, textAlign: "center", fontSize: 12, color: "#c4b0f0", border: "1px solid rgba(180,140,255,0.15)" }}>
                    🙏 「こんな幸せをありがとう」と感謝して終えましょう
                  </div>
                </div>
                <button onClick={() => setImagineScene(null)} style={{ width: "100%", padding: "12px", borderRadius: 12, border: `1px solid ${C.border}`, background: "transparent", color: C.textDim, fontSize: 12, cursor: "pointer" }}>← 別のシーンを選ぶ</button>
              </div>
            )}
          </div>
        )}

        {/* ===== VISION ===== */}
        {tab === "vision" && (
          <div>
            <div style={label()}>ビジョンボード</div>
            <div style={{ ...card(), marginBottom: 16 }}>
              <div style={{ fontSize: 11, color: C.textDim, marginBottom: 10 }}>画像URLを登録して理想のイメージを可視化</div>
              <input value={newImageUrl} onChange={e => setNewImageUrl(e.target.value)} placeholder="https://..."
                style={{ ...inputStyle, marginBottom: 8 }} />
              <input value={newImageLabel} onChange={e => setNewImageLabel(e.target.value)} placeholder="ラベル（例：理想の朝）"
                style={{ ...inputStyle, marginBottom: 12 }} />
              <button onClick={addVisionImage} style={primaryBtn()}>+ 追加する</button>
            </div>

            {visionImages.length === 0 ? (
              <div style={{ textAlign: "center", padding: "32px", color: C.textMuted, border: `1.5px dashed ${C.border}`, borderRadius: 18, marginBottom: 20 }}>
                <div style={{ fontSize: 36, marginBottom: 8 }}>🖼</div>
                <div style={{ fontSize: 13 }}>理想のイメージを追加しましょう</div>
                <div style={{ fontSize: 11, marginTop: 4 }}>Pinterestなどから画像URLをコピー</div>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
                {visionImages.map((img, i) => (
                  <div key={i} style={{ borderRadius: 14, overflow: "hidden", border: `1px solid ${C.border}`, position: "relative" }}>
                    <img src={img.url} alt={img.label} style={{ width: "100%", height: 120, objectFit: "cover", display: "block" }} onError={e => { e.target.style.display = "none"; }} />
                    <div style={{ padding: "7px 10px", background: C.surface, fontSize: 11, color: C.textMid, fontWeight: 600 }}>{img.label}</div>
                    <button onClick={() => removeVisionImage(i)} style={{ position: "absolute", top: 6, right: 6, width: 22, height: 22, borderRadius: "50%", border: "none", background: "rgba(0,0,0,0.45)", color: "white", fontSize: 12, cursor: "pointer" }}>×</button>
                  </div>
                ))}
              </div>
            )}

            <div style={label()}>理想の彼氏リスト</div>
            <div style={card()}>
              {bfList.map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", padding: "9px 0", borderBottom: i < bfList.length - 1 ? `1px solid ${C.borderSoft}` : "none" }}>
                  <span style={{ color: C.roseLight, marginRight: 10, fontSize: 11 }}>♡</span>
                  {editingBf === i ? (
                    <input defaultValue={item} onBlur={async e => {
                      const n = [...bfList]; n[i] = e.target.value; setBfList(n); setEditingBf(null);
                      await window.storage.set("love-bflist", JSON.stringify(n)).catch(() => {});
                    }} autoFocus style={{ flex: 1, border: `1px solid ${C.roseLight}`, borderRadius: 6, padding: "3px 8px", fontSize: 12, fontFamily: "inherit", background: C.rosePale, outline: "none" }} />
                  ) : (
                    <span style={{ flex: 1, fontSize: 12, color: C.textMid }} onClick={() => setEditingBf(i)}>{item}</span>
                  )}
                  <button onClick={() => removeBfItem(i)} style={{ background: "transparent", border: "none", color: C.textMuted, fontSize: 14, cursor: "pointer", padding: "0 4px" }}>×</button>
                </div>
              ))}
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <input value={newBfItem} onChange={e => setNewBfItem(e.target.value)} onKeyDown={e => e.key === "Enter" && addBfItem()}
                  placeholder="新しい条件を追加..."
                  style={{ ...inputStyle, flex: 1 }} />
                <button onClick={addBfItem} style={{ padding: "11px 16px", borderRadius: 12, border: "none", background: C.rose, color: "#fff", fontSize: 18, fontWeight: 900, cursor: "pointer" }}>+</button>
              </div>
            </div>
          </div>
        )}

        {/* ===== HISTORY ===== */}
        {tab === "history" && (
          <div>
            {moodLog.length > 0 && (
              <div style={{ ...card(), marginBottom: 14 }}>
                <div style={label()}>気分の記録</div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 48, marginBottom: 10 }}>
                  {moodLog.slice(0, 14).reverse().map((log, i) => (
                    <div key={i} style={{ flex: 1, height: 40, background: log.color || C.rose, borderRadius: "3px 3px 0 0", opacity: 0.6 }} title={log.mood} />
                  ))}
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {Object.entries(MOOD_COLORS).map(([m, c]) => (
                    <div key={m} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <div style={{ width: 7, height: 7, borderRadius: 2, background: c, opacity: 0.7 }} />
                      <span style={{ fontSize: 9, color: C.textMuted }}>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {saved.length === 0 ? (
              <div style={{ textAlign: "center", padding: "44px 20px", color: C.textMuted, border: `1.5px dashed ${C.border}`, borderRadius: 18 }}>
                <div style={{ fontSize: 44, marginBottom: 10 }}>📔</div>
                <div style={{ fontSize: 14 }}>まだ日記がありません</div>
                <div style={{ fontSize: 12, marginTop: 5 }}>今日の日記を書いてみましょう</div>
              </div>
            ) : (
              <>
                <div style={{ ...card(), marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center", background: C.rosePale, border: `1px solid ${C.roseLight}` }}>
                  <div>
                    <div style={label({ marginBottom: 2 })}>引き寄せ継続中</div>
                    <div style={{ fontSize: 22, fontWeight: 900, color: C.rose }}>🔥 {streak}日連続</div>
                  </div>
                  <div style={{ fontSize: 11, color: C.textDim }}>{saved.length}件の日記</div>
                </div>
                {saved.map((entry, i) => (
                  <div key={i} style={{ ...card(), marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <div style={{ fontSize: 11, color: C.rose, fontWeight: 700 }}>{entry.emoji}　{entry.date}</div>
                      <div style={{ fontSize: 10, color: C.textMuted }}>{entry.mood}</div>
                    </div>
                    <div style={{ fontSize: 10, color: C.textMuted, marginBottom: 8 }}>{entry.scene}</div>
                    <div style={{ fontSize: 13, lineHeight: 1.9, color: C.textMid, whiteSpace: "pre-wrap", fontStyle: "italic" }}>{entry.diary}</div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, background: "rgba(253,248,245,0.95)", backdropFilter: "blur(14px)", borderTop: `1px solid ${C.border}`, display: "flex", zIndex: 20 }}>
        {tabItems.map(([key, icon, lbl]) => (
          <button key={key} onClick={() => setTab(key)} style={{ flex: 1, padding: "12px 0 10px", border: "none", background: "transparent", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, position: "relative" }}>
            {tab === key && (
              <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 28, height: 2, background: C.rose, borderRadius: "0 0 3px 3px" }} />
            )}
            <span style={{ fontSize: 15, color: tab === key ? C.rose : C.textMuted }}>{icon}</span>
            <span style={{ fontSize: 9, fontWeight: tab === key ? 800 : 400, color: tab === key ? C.rose : C.textMuted, letterSpacing: 0.5 }}>{lbl}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
