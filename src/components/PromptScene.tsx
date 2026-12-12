import { useId } from "react";
import "../styles/prompt-scene.css";

export function PromptScene({ index, text }: { index: number; text: string }) {
  const id = useId();
  const words = text.match(/[\u4e00-\u9fff]{1,2}|[^\u4e00-\u9fff\s]+\s*|\s+/gu) ?? [text];
  return (
    <span className="prompt-scene" aria-hidden="true">
      <svg className="prompt-waves" viewBox="0 0 390 270" width="100%" height="100%" fill="none">
        <linearGradient id={id} x2="1" y2=".35">
          <stop stopColor="#ffc2fb" /><stop offset=".58" stopColor="#dedaff" /><stop offset="1" stopColor="#80ddff" />
        </linearGradient>
        <g stroke={`url(#${id})`} strokeWidth=".9">
          {Array.from({ length: 23 }, (_, i) => (
            <path key={i} d={`M-60 ${25 + i * 8} C64 ${-20 + i * 12}, 193 ${396 - i*9}, 450 ${80 - i * 4}`} />
          ))}
        </g>
      </svg>
      <span className="prompt-window">
        <span className="prompt-page">
          <span className="prompt-heading">
            <svg viewBox="0 0 32 32" fill="currentColor" width="26" height="26">
              <path d="M13 4C14 14 17 17 26 18 17 19 14 22 13 31 12 22 9 19 0 18 9 17 12 14 13 4Z" />
              <path d="M25 0q.7 6.2 7 7-6.3.8-7 7-.8-6.2-7-7 6.2-.8 7-7Z" />
            </svg>
            NotePrompt
            <span>v.0{index + 1}</span>
          </span>
          <span className="prompt-text" key={text} data-version={index + 1}>
            {words.map((word, i) => (
              <span key={i} style={{ animationDelay: `${i * 35}ms` }}>{word}</span>
            ))}
            <i style={{ animationDelay: `${words.length * 35}ms` }} />
          </span>
        </span>
      </span>
    </span>
  );
}
