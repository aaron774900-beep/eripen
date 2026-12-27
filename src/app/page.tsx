"use client";

import React, { useEffect, useState } from "react";

const RELEASE = {
  name: "EciPen",
  version: "v1.0.0",
  date: "2026-12-27",
  fileName: "EciPen-Setup.exe",
  downloadUrl: "/releases/EciPen-Setup.exe",
  repoUrl: "https://github.com/your-username/ecippen",
  sha256: "REPLACE_WITH_ACTUAL_SHA256_CHECKSUM",
  toolbarImage: "/images/ecipen-toolbar.png",
};

const TYPEWRITER_PHRASES = [
  "Windows 透明置頂螢幕標註工具",
  "PyQt6 無邊框光學覆蓋層",
  "一鍵切換穿透與繪圖模式",
  "PyInstaller 單檔免安裝發行",
];

const TECH_STACK = [
  "Python 3",
  "PyQt6",
  "PyInstaller",
  "Win32 API",
  "Click-Through",
  "Multi-Monitor DPI",
  "SHA-256",
];

const HIGHLIGHTS = [
  { label: "核心合成延遲", value: "0.4 ms", sub: "低延遲即時筆觸" },
  { label: "打包發行方式", value: "單檔 EXE", sub: "免裝 Python 環境" },
  { label: "系統相容性", value: "Win 10 / 11", sub: "支援外接 1080p 螢幕" },
];

const TOOLBAR_FEATURES = [
  { icon: "👁", title: "可見與否", desc: "控制標註層顯示或隱藏，講解時可快速對照原始畫面。" },
  { icon: "↖", title: "滑鼠穿透", desc: "切換點擊穿透模式，直接操作底層視窗不卡手。" },
  { icon: "✎", title: "畫筆（鋼筆 / 螢光筆）", desc: "按下可選擇鋼筆或螢光筆，兼顧精準線條與重點標記。" },
  { icon: "／", title: "形狀（圓形 / 矩形 / 直線 / 箭頭）", desc: "按下可切換圓形、矩形、直線與箭頭，框選與指引更俐落。" },
  { icon: "◪", title: "橡皮擦", desc: "正方形圖示對應橡皮擦，局部擦除多餘筆畫。" },
  { icon: "•", title: "粗細", desc: "圓點按鈕調整筆觸粗細，依螢幕解析度與重點切換。" },
  { icon: "↶", title: "復原", desc: "撤銷上一筆操作，修正失誤不用重畫。" },
  { icon: "🗑", title: "全部刪除", desc: "一鍵清空目前畫布上的所有標註。" },
  { icon: "📷", title: "截圖", desc: "擷取目前畫面與標註內容，方便存檔或分享。" },
  { icon: "🎨", title: "色票、最小化與關閉", desc: "快速切換色彩、收合工具列或退出 EciPen。" },
];
const TIMELINE = [
  {
    phase: "01 / OVERLAY",
    title: "無邊框透明置頂視窗",
    desc: "以 FramelessWindowHint + WindowStaysOnTopHint 建構，支援多螢幕游標定位與 DPI 縮放對齊。",
  },
  {
    phase: "02 / COMPOSITOR",
    title: "混合模式筆觸與橡皮擦",
    desc: "獨立管理畫筆、螢光筆與清除遮罩，講解重點時不吃掉底層文字與畫面層次。",
  },
  {
    phase: "03 / PASSTHROUGH",
    title: "穿透與標註瞬切",
    desc: "講完立刻切回底層操作，簡報、瀏覽器、實況與教學節奏不被視窗切換打斷。",
  },
  {
    phase: "04 / RELEASE",
    title: "PyInstaller 單檔交付",
    desc: "輸出獨立執行檔並搭配 SHA-256 校驗面板，方便分發與版本控管。",
  },
];

const CODE_LINES = [
  "class EciPenOverlay(QWidget):",
  "    self.setWindowFlags(Qt.WindowType.FramelessWindowHint | Qt.WindowType.WindowStaysOnTopHint)",
  "    self.setAttribute(Qt.WidgetAttribute.WA_TranslucentBackground)",
  "def toggle_click_through(enabled: bool):",
  "    style = win32gui.GetWindowLong(hwnd, win32con.GWL_EXSTYLE)",
  "# pyinstaller --noconsole --onefile --name EciPen main.py",
  "painter.setRenderHint(QPainter.RenderHint.Antialiasing)",
  "screen = QGuiApplication.screenAt(QCursor.pos())",
];

const COMMANDS = [
  { id: "deps", label: "安裝依賴", code: "pip install pyinstaller pyqt6" },
  {
    id: "build",
    label: "建置單檔 EXE",
    code: "pyinstaller --noconsole --onefile --name EciPen main.py",
  },
  {
    id: "hash",
    label: "PowerShell 校驗 SHA-256",
    code: `Get-FileHash .\\${RELEASE.fileName} -Algorithm SHA256`,
  },
];

const FAQS = [
  {
    q: "為什麼 Windows Defender 或瀏覽器會跳出警告？",
    a: "未簽署的 PyInstaller 執行檔常見 SmartScreen 提示。下載後可先比對官網公布的 SHA-256 雜湊值確認檔案完整性。",
  },
  {
    q: "雙螢幕或外接 1080p 螢幕會不會偏移？",
    a: "視窗初始化會依據游標所在螢幕（QScreen）取得幾何範圍並處理 DPI 縮放，避免多螢幕座標錯位。",
  },
  {
    q: "需要自己安裝 Python 嗎？",
    a: "不需要。官方發布版已透過 PyInstaller 打包為獨立單檔 EXE，只有從原始碼自行建置時才需要 Python。",
  },
];

export default function App() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [shaOpen, setShaOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mouse, setMouse] = useState({ x: 50, y: 30 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const current = TYPEWRITER_PHRASES[phraseIdx];
    const delay = isDeleting ? 45 : charCount === current.length ? 1600 : 85;

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < current.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setPhraseIdx((i) => (i + 1) % TYPEWRITER_PHRASES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, phraseIdx]);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip text-slate-100 selection:bg-cyan-400/30">
      <style>{`
        @keyframes codeFloat {
          0% { transform: translateY(0%); }
          100% { transform: translateY(-50%); }
        }
        @keyframes gridMove {
          0% { background-position: 0 0; }
          100% { background-position: 0 60px; }
        }
        @keyframes scanPulse {
          0%, 100% { opacity: 0.12; }
          50% { opacity: 0.26; }
        }
        @keyframes caretBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .glass-card {
          background: linear-gradient(145deg, rgba(255,255,255,0.08), rgba(14,10,28,0.56));
          backdrop-filter: blur(22px) saturate(150%);
          -webkit-backdrop-filter: blur(22px) saturate(150%);
          border: 1px solid rgba(255,255,255,0.14);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.18), 0 24px 60px -24px rgba(0,0,0,0.9);
        }
        .cyber-grid-top {
          background-image:
            linear-gradient(to right, rgba(34,211,238,0.11) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(217,70,239,0.11) 1px, transparent 1px);
          background-size: 52px 52px;
        }
        .cyber-floor {
          background-image:
            linear-gradient(to right, rgba(34,211,238,0.34) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(217,70,239,0.36) 1px, transparent 1px);
          background-size: 60px 60px;
          transform: perspective(380px) rotateX(66deg);
          transform-origin: center top;
          animation: gridMove 2.4s linear infinite;
          mask-image: linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,1) 25%, rgba(0,0,0,0.9));
          -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,1) 25%, rgba(0,0,0,0.9));
        }
        .scanlines {
          background: repeating-linear-gradient(
            to bottom,
            transparent 0px,
            transparent 2px,
            rgba(0,0,0,0.3) 3px
          );
          animation: scanPulse 6s ease-in-out infinite;
        }
        .code-stream { animation: codeFloat 34s linear infinite; }
        .code-stream-rev { animation: codeFloat 46s linear infinite reverse; }
        .caret-blink { animation: caretBlink 0.9s steps(1) infinite; }
        .float-toolbar { animation: floatSlow 5.5s ease-in-out infinite; }
      `}</style>

      {/* 賽博龐克多層背景 */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05040a]">
        <div className="cyber-grid-top absolute inset-0" />
        <div
          className="absolute inset-0 transition-all duration-150"
          style={{
            background: `radial-gradient(560px circle at ${mouse.x}% ${mouse.y}%, rgba(34,211,238,0.2), rgba(217,70,239,0.12) 38%, transparent 72%)`,
          }}
        />
        <div className="absolute -top-44 left-[12%] h-[34rem] w-[42rem] rounded-full bg-fuchsia-600/30 blur-[140px]" />
        <div className="absolute -top-24 right-[10%] h-[30rem] w-[38rem] rounded-full bg-cyan-500/25 blur-[135px]" />

        <div className="absolute inset-0 grid grid-cols-1 gap-8 px-8 font-mono text-[12px] leading-8 md:grid-cols-2">
          <div className="overflow-hidden text-cyan-300/[0.15]">
            <div className="code-stream whitespace-pre">
              {[...CODE_LINES, ...CODE_LINES, ...CODE_LINES, ...CODE_LINES].map((line, i) => (
                <div key={`l-${i}`}>{line}</div>
              ))}
            </div>
          </div>
          <div className="hidden overflow-hidden text-fuchsia-300/[0.14] md:block">
            <div className="code-stream-rev whitespace-pre text-right">
              {[...CODE_LINES, ...CODE_LINES, ...CODE_LINES, ...CODE_LINES].map((line, i) => (
                <div key={`r-${i}`}>{line}</div>
              ))}
            </div>
          </div>
        </div>

        <div className="cyber-floor absolute inset-x-[-25%] bottom-[-20%] h-[54vh]" />
        <div className="scanlines absolute inset-0" />
      </div>

      {/* 置頂膠囊型液態玻璃導覽列 */}
      <header className="sticky top-5 z-40 mx-auto max-w-5xl px-4">
        <div className="glass-card flex items-center justify-between rounded-2xl px-4 py-2.5 text-xs">
          <a href="#" className="flex items-center gap-2 font-mono text-indigo-300">
            <span className="text-cyan-300">&gt;_</span>
            <span>~/ecipen</span>
          </a>

          <nav className="hidden items-center gap-5 text-slate-300 md:flex">
            <a href="#showcase" className="transition hover:text-cyan-300">實機介面</a>
            <a href="#features" className="transition hover:text-cyan-300">核心特色</a>
            <a href="#timeline" className="transition hover:text-cyan-300">架構演進</a>
            <a href="#build" className="transition hover:text-cyan-300">建置指令</a>
            <a href="#faq" className="transition hover:text-cyan-300">常見問題</a>
            <button
              type="button"
              onClick={() => setShaOpen(true)}
              className="transition hover:text-fuchsia-300"
            >
              SHA-256 校驗
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300">
              {RELEASE.version}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              WINDOWS EXE
            </span>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-4 pb-36 pt-16">
        {/* Hero 雙欄 Bento 佈局 */}
        <section className="grid gap-5 lg:grid-cols-12">
          <div className="glass-card flex flex-col justify-between rounded-3xl p-8 lg:col-span-8 sm:p-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/35 bg-fuchsia-500/15 px-3.5 py-1 text-xs text-fuchsia-200 shadow-[0_0_20px_rgba(217,70,239,0.2)]">
                <span>✦</span> Windows 透明置頂 · PyQt6 螢幕標註引擎
              </span>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                你好，這是{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-fuchsia-400 bg-clip-text text-transparent">
                  {RELEASE.name}
                </span>
              </h1>

              <p className="mt-4 h-7 font-mono text-base font-medium text-cyan-300 sm:text-lg">
                {TYPEWRITER_PHRASES[phraseIdx].slice(0, charCount)}
                <span className="caret-blink ml-1 inline-block h-[1em] w-[2px] bg-cyan-300 align-middle" />
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300">
                不搶焦點、不切全螢幕，直接在簡報、瀏覽器、教學影片與實況畫面上浮出標註層。透過 Python 與 PyQt6 打造，並使用 PyInstaller 打包為單一執行檔，開箱即用。
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={RELEASE.downloadUrl}
                download={RELEASE.fileName}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(56,189,248,0.35)] transition hover:brightness-110"
              >
                <span>⬇</span> 下載 {RELEASE.fileName}
              </a>
              <button
                type="button"
                onClick={() => copyText("sha-btn", RELEASE.sha256)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-slate-200 transition hover:bg-white/10"
              >
                <span>{copiedKey === "sha-btn" ? "✓ 已複製雜湊" : "⧉ 複製 SHA-256"}</span>
              </button>
            </div>
          </div>

          <aside className="glass-card flex flex-col justify-between rounded-3xl p-7 lg:col-span-4">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.2)]">
                ⌘
              </div>
              <h2 className="mt-5 text-xl font-bold text-white">技術武器庫</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                從無邊框透明視窗、低延遲筆觸渲染到單檔打包發行，打造乾淨流暢的桌面工具。
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </aside>
        </section>

        {/* 三格數據亮點卡 */}
        <section id="features" className="mt-5 grid gap-4 md:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="glass-card flex items-center gap-4 rounded-2xl p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-lg text-amber-300">
                ★
              </div>
              <div>
                <div className="text-[11px] text-slate-400">{item.label}</div>
                <div className="text-xl font-bold text-white">{item.value}</div>
                <div className="text-[11px] text-slate-400">{item.sub}</div>
              </div>
            </div>
          ))}
        </section>

        <div className="mt-12 text-center font-mono text-[10px] tracking-[0.25em] text-cyan-300/60">
          SCROLL DOWN TO EXPLORE
          <div className="mt-1">⌄</div>
        </div>

        {/* 實機介面展示（你的 EciPen 工具列截圖） */}
        <section id="showcase" className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="font-mono text-xs text-cyan-300">LIVE INTERFACE</div>
              <h2 className="mt-1 text-2xl font-bold text-white">實機工具列預覽</h2>
            </div>
            <span className="font-mono text-xs text-slate-400">
              懸浮直式設計 · 極低視覺干擾
            </span>
          </div>

          <div className="mt-6 grid items-center gap-6 lg:grid-cols-12">
            {/* 左側：截圖展示框 */}
            <div className="glass-card relative flex min-h-[460px] items-center justify-center overflow-hidden rounded-3xl p-8 lg:col-span-5">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.22),rgba(217,70,239,0.1)_45%,transparent_72%)]" />
              <div className="float-toolbar relative z-10 flex flex-col items-center">
                <img
                  src={RELEASE.toolbarImage}
                  alt="EciPen 懸浮直式工具列實機截圖"
                  className="max-h-[420px] w-auto rounded-2xl border border-white/15 shadow-[0_0_45px_rgba(34,211,238,0.3)]"
                />
                <span className="mt-4 rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-[11px] text-cyan-200">
                  EciPen Toolbar · {RELEASE.version}
                </span>
              </div>
            </div>

            {/* 右側：工具列功能拆解 */}
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {TOOLBAR_FEATURES.map((item) => (
                <div
                  key={item.title}
                  className="glass-card rounded-2xl p-4 transition hover:border-cyan-400/40"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-sm text-cyan-200">
                      {item.icon}
                    </span>
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 建置與校驗指令 */}
        <section id="build" className="mt-24">
          <h2 className="text-2xl font-bold text-white">PyInstaller 建置與校驗</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {COMMANDS.map((cmd) => (
              <div key={cmd.id} className="glass-card rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-400">{cmd.label}</span>
                  <button
                    type="button"
                    onClick={() => copyText(cmd.id, cmd.code)}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-slate-300 hover:bg-white/15"
                  >
                    {copiedKey === cmd.id ? "已複製" : "複製"}
                  </button>
                </div>
                <pre className="mt-3 overflow-x-auto rounded-lg bg-black/50 p-3 font-mono text-xs text-cyan-300">
                  {cmd.code}
                </pre>
              </div>
            ))}
          </div>
        </section>

        {/* 架構演進 */}
        <section id="timeline" className="mt-24">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="font-mono text-xs text-fuchsia-300">SYSTEM ARCHITECTURE</div>
              <h2 className="mt-1 text-2xl font-bold text-white">四層核心設計</h2>
            </div>
            <span className="font-mono text-xs text-slate-400">
              {RELEASE.name} {RELEASE.version}
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {TIMELINE.map((node) => (
              <div key={node.phase} className="glass-card rounded-2xl p-6">
                <div className="font-mono text-xs text-cyan-300">{node.phase}</div>
                <h3 className="mt-2 text-lg font-bold text-white">{node.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{node.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 常見問題 */}
        <section id="faq" className="mt-24">
          <h2 className="text-2xl font-bold text-white">常見問題</h2>
          <div className="mt-4 space-y-2.5">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="glass-card overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-white"
                  >
                    <span>{item.q}</span>
                    <span className="font-mono text-cyan-300">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 px-5 py-3.5 text-sm leading-relaxed text-slate-300">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* 底部懸浮 Dock */}
      <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2">
        <div className="glass-card flex items-center gap-2 rounded-2xl px-3 py-2">
          <a href="#" title="首頁" className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-sm hover:bg-white/20">⌂</a>
          <a href="#showcase" title="實機介面" className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-sm text-cyan-300 hover:bg-white/15">▣</a>
          <a href="#features" title="核心特色" className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-sm text-sky-300 hover:bg-white/15">★</a>
          <a href="#build" title="建置指令" className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-sm text-indigo-300 hover:bg-white/15">&gt;_</a>
          <a href="#faq" title="常見問題" className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-sm text-fuchsia-300 hover:bg-white/15">?</a>
          <button
            type="button"
            onClick={() => setShaOpen(true)}
            title="SHA-256 校驗"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-sm text-amber-300 hover:bg-white/15"
          >
            #
          </button>
          <a
            href={RELEASE.repoUrl}
            target="_blank"
            rel="noreferrer"
            title="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-sm text-emerald-300 hover:bg-white/15"
          >
            ↗
          </a>
        </div>
      </div>

      {/* SHA-256 側邊抽屜 */}
      {shaOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
          <div className="glass-card flex h-full w-full max-w-md flex-col justify-between rounded-l-3xl bg-[#0c0d16]/95 p-7">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">SHA-256 校驗</h3>
                <button
                  type="button"
                  onClick={() => setShaOpen(false)}
                  className="rounded-lg border border-white/15 px-3 py-1 text-xs text-slate-300 hover:bg-white/10"
                >
                  關閉
                </button>
              </div>
              <p className="mt-4 text-sm text-slate-300">
                下載後於 PowerShell 執行以下指令比對：
              </p>
              <pre className="mt-2 overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-3 font-mono text-xs text-cyan-300">
                {`Get-FileHash .\\${RELEASE.fileName} -Algorithm SHA256`}
              </pre>
              <div className="mt-5 text-xs text-slate-400">官方雜湊值</div>
              <div className="mt-1.5 break-all rounded-xl border border-white/10 bg-black/50 p-3 font-mono text-xs text-slate-100">
                {RELEASE.sha256}
              </div>
              <button
                type="button"
                onClick={() => copyText("sha-drawer", RELEASE.sha256)}
                className="mt-4 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-2 text-xs font-semibold text-white"
              >
                {copiedKey === "sha-drawer" ? "已複製" : "複製 SHA-256"}
              </button>
            </div>
            <p className="text-xs text-slate-500">
              {RELEASE.name} {RELEASE.version} · {RELEASE.date}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}