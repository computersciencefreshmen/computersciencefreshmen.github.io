import "../styles/language-scenes.css";

interface LanguageSceneProps {
  index: number;
  text: string;
}

const characters = [
  {
    glyph: "山",
    pinyin: "shān",
    strokes: ["M60 14q-3 37-1 85", "M24 42l-2 56q32-4 75-5", "M97 36q2 30-1 67"],
  },
  {
    glyph: "水",
    pinyin: "shuǐ",
    strokes: ["M60 13l-1 88q-1 10-14 0", "M22 44l24-4q-4 22-26 45", "M92 34q-8 11-24 19", "M68 51q10 26 34 40"],
  },
  {
    glyph: "月",
    pinyin: "yuè",
    strokes: ["M38 19q0 66-18 84", "M39 19l49-4q-2 48-1 84 1 9-16 3", "M39 45l46-3", "M37 69l49-3"],
  },
];

function InkLandscape({ index }: { index: number }) {
  return (
    <svg className="ink-landscape" viewBox="0 0 390 270" preserveAspectRatio="none">
      <g className="ink-landscape__air">
        <circle className="ink-landscape__disc" cx="277" cy="75" r="31" />
        <path className="ink-landscape__haze" d="M141 123c25-6 42-2 71-6m-47 14c18-4 28-4 48-3m76-25c16-6 55-3 76-8m-59 16c17-3 37-6 67-4m-36-50 25-1m-42 23 13-1 37 1" />
        <path className="ink-landscape__birds" d="M221 81q6-6 11 1 4-4 8-2m3 7q4-5 9-1 4-5 7-3" />
      </g>
      <g className="ink-landscape__distance">
        <path d="M-14 184q32-17 53-17l25-10 28 7 42-17 29 4 37-33 20 10 26-18 36 26 18-5 23 15 29-19 51 19v63H-14z" fill="#849183" opacity=".48" />
        <path d="M113 181q44-27 69-25l50-29 19-4 13 20 24 4 25 20 33-13 61 14v35H112z" fill="#748779" opacity=".45" />
        <path d="m197 150 34-22 18-4 12 17m-46 4 18-9m78 33 37-15 25 6" fill="none" stroke="#6a7e70" strokeWidth="1.4" opacity=".53" />
      </g>
      <g className="ink-landscape__feature" key={index}>
        {index === 0 && <>
          <path d="M144 209q27-15 50-21l21-40 12-8 14-29 15-7 23-42 11 23 10 6 13 39 18 11 19 25 40 18 16 19v34z" fill="#425f52" />
          <path d="m198 190 27-44 15-10 16-28 22-45 8 15-7 19 7 8-19 15-8 17 12 5-13 19 8 14-30 6-8 9z" fill="#274a3d" />
          <path d="m219 165 15-18 7-15m9-1 14-18 5-12m11 34-10 24-11 11m37-46 10 26 16 11m-43 21 35-18 16 10m-126 15 27-14" fill="none" stroke="#a6a793" strokeWidth="1.4" opacity=".65" />
        </>}
        {index === 1 && <>
          <path d="M139 217l19-28 24-16 18-38 17-12 18 25 18 20 13 3 19 23 17 14 29 12z" fill="#426c61" />
          <path d="m157 190 27-18 16-36 16-11-5 27 8 7-22 19 6 11-24 15-32 5z" fill="#1f5148" />
          <path d="M241 178c26-2 40-5 58-6m-32 19c26-2 58-2 85-6m-29 12 38-3m-58 15 67-5" fill="none" stroke="#476d62" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M277 207h45l-8 6h-25zm16 0 10-16v16z" fill="#264b40" />
        </>}
        {index === 2 && <>
          <path d="M143 208l23-14 17-19 15 3 13-19 20-8 16 19 16 5 13 17 35 12 20 20H145z" fill="#495a56" />
          <path d="m307 208 13-31 16-16 13-32 8 17 10-4 25 24 12 22v33z" fill="#304c49" />
          <path d="M253 169c18 0 25 2 42 0m-49 9c20-1 56 5 62 0m-34 13h18m-25 7 33-1" fill="none" stroke="#fff3d0" strokeWidth="1.5" strokeLinecap="round" opacity=".8" />
        </>}
      </g>
      <path className="ink-landscape__bank" d="M0 203c38 7 45-4 103-8 64-6 81 14 120 18 42 6 96-7 167-5v62H0z" />
      <path className="ink-landscape__ripples" d="M-7 215c32 5 65 11 106 7m45-7c34-2 42 1 72 7m6 8 53-1m4-12c38-2 66-6 94-3m-62 24c24-4 54-2 93-6m-201 13 44 1m-69 12 55-2m56-1 65-1m-306-16 51 3" />
    </svg>
  );
}

export function ChineseScene({ index, text }: LanguageSceneProps) {
  const { glyph, pinyin, strokes } = characters[index];

  return (
    <span className="ink-scene" data-step={index} aria-hidden="true">
      <InkLandscape index={index} />
      <span className="ink-card-stack">
        <span className="ink-card" key={glyph}>
          <span className="ink-card__glyph" lang="zh-CN">
            <svg viewBox="0 0 120 120">
              <path className="ink-card__guides" d="M7 7h106v106H7zM60 7v106M7 60h106M7 7l106 106M7 113 113 7" />
              <g className="ink-card__brush" aria-label={glyph}>
                {strokes.map(stroke => <path key={stroke} d={stroke} pathLength={1} />)}
              </g>
            </svg>
          </span>
          <span className="ink-card__reading" lang="zh-Latn-pinyin">{pinyin}</span>
          <span className="ink-card__meaning">{text}</span>
          <span className="ink-card__seal" lang="zh-CN">字</span>
        </span>
      </span>
    </span>
  );
}

const rewrites = [
  { chinese: "开会", before: ["Open", " a meeting."], after: ["Hold", " a meeting."] },
  { chinese: "提意见", before: ["Put forward opinions", "."], after: ["Give feedback", "."] },
  { chinese: "周五我方便。", before: ["I’m convenient", " on Friday."], after: ["Friday works for me", "."] },
];

export function UncalqueScene({ index }: LanguageSceneProps) {
  const { chinese, before, after } = rewrites[index];

  return (
    <span className="rewrite-scene" data-step={index} aria-hidden="true">
      <span className="rewrite-scene__grid" />
      <span className="rewrite-desk">
        <span className="rewrite-paper" key={chinese}>
          <span className="rewrite-paper__source" lang="zh-CN">{chinese}</span>
          <span className="rewrite-paper__draft" lang="en"><s>{before[0]}</s>{before[1]}</span>
          <span className="rewrite-paper__result" lang="en"><em>{after[0]}</em>{after[1]}</span>
          <svg className="rewrite-paper__ink" viewBox="0 0 90 85" fill="none">
            <path d="M13 13c18-5 31 0 36 13 6 16-3 24-18 31m13-3-17 7 9-17" pathLength={1} />
            <path d="m67 64 4 8 13-23" pathLength={1} />
          </svg>
        </span>
      </span>
    </span>
  );
}
