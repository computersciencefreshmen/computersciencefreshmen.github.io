import { useId } from "react";
import "../styles/sentiment-scene.css";

const reactions = [
  { mouth: "M-31 14 Q0 29 31 14 C28 65 -28 65 -31 14Z", tilt: -9 },
  { mouth: "M-23 24 Q0 22 23 24", tilt: 0 },
  { mouth: "M-25 34 Q0 6 25 34", tilt: 9 },
];

export function SentimentScene({ index, text }: { index: number; text: string }) {
  const id = useId();
  const { mouth, tilt } = reactions[index];
  return (
    <span className="mood-scene" data-mood={index} aria-hidden="true">
      <svg viewBox="0 0 390 270" width="100%" height="100%" focusable="false">
        <defs>
          <radialGradient id={id + "-face"} cx=".36" cy=".26" r=".78">
            <stop stopColor="#fffbc2" />
            <stop offset=".45" stopColor="var(--mood-light)" />
            <stop offset=".84" stopColor="var(--mood-shadow)" />
            <stop offset=".95" stopColor="var(--mood-rim)" />
            <stop offset="1" stopColor="#fff7cd" />
          </radialGradient>
          <radialGradient id={id + "-cheek"}>
            <stop stopColor="#ff5656" stopOpacity=".87" />
            <stop offset="1" stopColor="#fc4848" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id + "-shine"} x2="0.1" y2="1">
            <stop stopColor="white" stopOpacity=".82" /><stop offset=".8" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <g id={id + "-comment"}>
            <path fill="#fff" d="M0 0h62a16 16 0 0 1 16 16v17a16 16 0 0 1-16 16H31L15 61l1-12H0a16 16 0 0 1-16-16V16A16 16 0 0 1 0 0Z" />
            <circle cx="3" cy="17" r="6" fill="var(--mood-accent)" />
            <path d="M17 17h41M0 32h40" stroke="var(--mood-accent)" opacity=".6" strokeWidth="5" strokeLinecap="round" />
          </g>
        </defs>
        <g fill="none" stroke="#fff" opacity=".38" transform="rotate(-14 195 110)">
          <ellipse cx="195" cy="110" rx="174" ry="62" />
          <ellipse cx="195" cy="110" rx="210" ry="86" strokeDasharray="3 5" />
          <circle cx="46" cy="142" r="4" fill="#fff" />
          <circle cx="335" cy="73" r="3" fill="#fff" />
        </g>
        <g className="mood-comments">
          <use href={`#${id}-comment`} transform="translate(42 70) rotate(-14) scale(.83)" opacity=".95" />
          <use href={`#${id}-comment`} transform="translate(287 108) rotate(12) scale(.94)" />
          <g fill="#fffbd5">
            <path d="M87 143q1 14 14 15-13 1-14 15-2-14-15-15 13-1 15-15M277 39q2 12 13 14-11 2-13 14-2-12-13-14 11-2 13-14Z" />
            <circle cx="308" cy="70" r="3" /><circle cx="63" cy="136" r="2" />
          </g>
        </g>
        <g className="mood-orb">
          <g transform={`translate(195 96) rotate(${tilt})`}>
            <circle r="73" fill={`url(#${id}-face)`} />
            <ellipse transform="rotate(-21)" cy="-51" rx="34" ry="13" fill={`url(#${id}-shine)`} />
            <g className="mood-features" key={index}>
              {[-1, 1].map(side => (
                <g key={side} transform={`scale(${side} 1)`}>
                  <ellipse cx="44" cy="11" rx="21" ry="15" fill={`url(#${id}-cheek)`} opacity={index === 1 ? .35 : 1} />
                  <ellipse cx="26" cy="-8" rx="7.5" ry="13" fill="#331430" />
                  <circle cx="24" cy="-14" r="2.6" fill="white" />
                  {index === 2 && <path d="M14-31q8 7 20 5" stroke="#331430" strokeWidth="5" strokeLinecap="round" fill="none" />}
                </g>
              ))}
              <path d={mouth} fill={index ? "none" : "#331430"} stroke="#331430" strokeWidth={index ? 7 : 3} strokeLinecap="round" strokeLinejoin="round" />
              {!index && <path d="M-18 38q18-14 36 0-18 17-36 0Z" fill="#ff6580" />}
            </g>
          </g>
        </g>
      </svg>
      <span className="mood-label" key={text}>{text}</span>
    </span>
  );
}
