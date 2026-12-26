import { useId } from "react";
import "../styles/transit-scene.css";

const stops = ["01", "02", "03"];

export function TransitScene({ index, text }: { index: number; text: string }) {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;

  return (
    <span className="transit-scene" data-station={index} aria-hidden="true">
      <svg className="transit-illustration" viewBox="0 0 390 270" width="100%" height="100%" focusable="false">
        <defs>
          <linearGradient id={`${id}-wall`} x2="0" y2="1">
            <stop stopColor="var(--station-light)" />
            <stop offset="1" stopColor="var(--station-dark)" />
          </linearGradient>
          <linearGradient id={`${id}-steel`} x2="0" y2="1">
            <stop stopColor="#87949f" />
            <stop offset=".13" stopColor="#eaf1f0" />
            <stop offset=".63" stopColor="#bac5c8" />
            <stop offset=".72" stopColor="#7c8a92" />
            <stop offset="1" stopColor="#273441" />
          </linearGradient>
          <linearGradient id={`${id}-glass`} x2=".25" y2="1">
            <stop stopColor="#3f6878" />
            <stop offset=".49" stopColor="#182d3b" />
            <stop offset="1" stopColor="#0a121c" />
          </linearGradient>
          <linearGradient id={`${id}-red`} x1="0" x2="1" y1=".1" y2=".7">
            <stop stopColor="#811c2b" />
            <stop offset=".4" stopColor="#ed4b4b" />
            <stop offset=".67" stopColor="#cb2938" />
            <stop offset="1" stopColor="#6d1728" />
          </linearGradient>
          <linearGradient id={`${id}-platform`} x2="0" y2="1">
            <stop stopColor="#52616a" />
            <stop offset="1" stopColor="#131d2a" />
          </linearGradient>
          <pattern id={`${id}-tiles`} width="29" height="14" patternUnits="userSpaceOnUse">
            <path d="M0 0h29M0 0v14" fill="none" stroke="#010914" strokeWidth="1.4" opacity=".32" />
          </pattern>
        </defs>

        <path fill={paint("wall")} d="M0 0h390v222H0z" />
        <g className="transit-wall">
          <path fill={paint("tiles")} d="M-32 0h454v211H-32z" />
          <path d="M-24 69h438M-24 77h438M-24 115h438M-24 159h438" stroke="#040b14" strokeOpacity=".45" strokeWidth="3" />
          <path d="M-24 72h438" stroke="#c3e5e6" strokeOpacity=".24" />
          <path d="M54 82h279m-284 2h290" stroke="#e3eee8" strokeLinecap="round" strokeWidth="2" opacity=".72" />
          <path d="M49 83h290" stroke="#b7eaf1" strokeWidth="11" opacity=".13" />
          <path d="M349 79h17v112h-17z" fill="#b9d0d0" opacity=".19" />
          <path d="M367 79h5v111h-5z" fill="#0d1927" />
          <path d="M377 98h28v53h-28z" fill="#161c26" opacity=".7" />
          <path d="M379 102h14m-14 6h17m-17 6h11" stroke="#cfdddd" strokeWidth="1.2" opacity=".42" />
        </g>

        <path d="M0 157l390 44v37H0z" fill="#0a131c" />
        <path d="M0 162l390 50M0 174l390 54" stroke="#71848b" strokeWidth="1.8" opacity=".43" />
        <path d="M0 181l390 59v30H0z" fill={paint("platform")} />
        <path d="M0 181l390 59" stroke="#a6ac9c" strokeWidth="4" />
        <path d="M0 188l390 59" stroke="#d4af5c" strokeWidth="3" strokeDasharray="1.7 3.8" />
        <path d="M0 202l390 58M38 203l-47 13m128-1-68 16m148-5-75 21m147-10-84 24m148-15-58 23" stroke="#a1b8ba" opacity=".14" />

        <g className="transit-train">
          <g className="transit-arrival" key={index}>
            <path d="M-20 172l254 25 119-8-10 23-83 10L-20 180z" fill="#050b13" opacity=".7" />
            <path d="M-18 134L225 101l49 10 2 95-44 6L-18 173z" fill="#222b34" />
            <path d="M-18 126L231 95l33 8-23 105L-18 174z" fill={paint("steel")} />
            <path d="M-18 126L230 95l19 4L-18 130z" fill="#f3f7ef" opacity=".67" />
            <path d="M-18 148l250 9 3 6-253-11z" fill="#af2938" />
            <path d="M-18 169l252 29-2 5-250-31z" fill="#d4e0e0" opacity=".39" />
            <path d="M-18 174l245 31v4L-18 177z" fill="#151c27" />

            <path d="M7 128l17-2v50l-17-2zm60-8 24-3v69l-24-3zm76-10 35-5v93l-35-5z" fill="#ba2838" />
            <path d="M9 132l5-.5v22h-5zm7-.8 6-.6V154h-6zm55-5.3 7-.8V155l-7-.3zm10-1 7-.8v31l-7-.4zm67-7 11-1.3v41l-11-.7zm14-1.5 12-1.4v43l-12-.7z" fill={paint("glass")} />
            <path d="M15 127v48m64-56v66m82-76v86" fill="none" stroke="#65212d" strokeWidth="1" />
            <path d="M-12 135l14-1v16H-12zm45-4 27-2v22l-27-1zm67-6 34-3v32l-34-2zm90-10 35-4v47l-35-2z" fill="#182531" stroke="#74888f" strokeWidth="1.25" />
            <path d="M-11 137l11-.8m35-3 23-1.8m44-4 29-2.8m61-5.5 29-3.5" stroke="#bcebe2" strokeWidth="2.2" opacity=".66" />
            <path d="M45 132v18m69-24v27m92-35v38" stroke="#798c92" opacity=".55" />
            <path d="M-10 146l10-1m34 0 14-4m53 6 28-8m63 8 27-10" stroke="#677e84" opacity=".56" />
            <path d="M36 164l26 2m42 2.5 29 3m56 4.7 29 3" stroke="#f0f5ec" strokeWidth="1.4" opacity=".45" />
            <path d="M28 125v53m68-62v70m87-82v95" stroke="#324854" opacity=".82" />
            <path d="M190 198l24 3v5l-24-3zM55 181l11 1.5v4L55 185z" fill="#313c46" />

            <path d="M253 93q28-6 61 1c20 4 30 15 34 36l6 43c3 22-8 36-27 42h-75c-20-2-31-12-33-30l-2-45c0-24 13-42 36-47Z" fill="#111925" stroke="#060b13" strokeWidth="2" />
            <path d="M255 95q28-6 58 1c18 4 29 15 33 34l6 41c3 19-6 34-24 39h-75c-18-2-29-11-31-26l-2-44c0-22 12-39 35-45Z" fill={paint("steel")} />
            <path d="M239 107q15-11 45-12t55 16l-9 8-87-1z" fill="#dae1df" />
            <path d="M225 130c6-19 16-24 42-26 19-1 39-1 52 3 15 4 22 13 24 28l5 34-23 28h-74l-26-27z" fill={paint("red")} />
            <path d="M237 123c7-10 18-14 44-15h18c20 1 31 5 37 19l5 31c-12 7-25 10-44 10h-38c-11 0-20-3-28-9l1-21c0-6 2-11 5-15Z" fill="#141d29" stroke="#8d2734" strokeWidth="1.2" />
            <path d="M241 126c6-8 15-11 40-12h18c19 0 29 4 34 16l4 22c-10 7-23 10-40 10h-36c-10 0-18-3-25-7l1-16c0-6 1-10 4-13Z" fill={paint("glass")} />
            <path d="M239 139l54-25 16 .3-71 33zm54 22 39-20 1 5-30 15z" fill="#c7f4f1" opacity=".13" />
            <path d="M284 114v47m3-20 18 17m21-31 5 17" fill="none" stroke="#0f1a24" strokeWidth="2" opacity=".9" />
            <rect x="262" y="119" width="45" height="9" rx="2" fill="#111a1f" />
            <path d="M266 122h36m-36 2h36" stroke="#e4b95f" strokeWidth=".8" strokeDasharray="2 1 .8 1" />
            <path d="M227 167c20 11 38 14 62 14s43-4 60-13l1 10c-18 9-38 13-62 13s-42-3-61-13z" fill="#eaece7" />
            <path d="M230 190c18 8 38 10 60 10 21 0 41-4 57-11-4 12-12 18-21 21h-72c-12-2-19-8-24-20Z" fill="#273441" />
            <path d="M239 171l14 5-1 7-13-4zm84 5 16-6v8l-16 5z" fill="#2f3339" />
            <path d="M240 174l10 3v3l-10-3zm85 3 12-4v3l-12 4z" fill="#fff4d2" />
            <path d="M240 174l10 3m75 0 12-4" fill="none" stroke="#fff1bc" strokeWidth="5" opacity=".22" />
            <path d="M276 190h23l-3 7h-17zm3 14h17l-3 10h-10z" fill="#131923" />
            <path d="M283 193h10m-7 15h5" stroke="#6e808a" strokeWidth="1.4" />
          </g>
        </g>
        <path d="M0 192l390 58" stroke="#dcd7ba" opacity=".28" />
      </svg>

      <span className="transit-station">
        <span className="transit-brand">MTR Live</span>
        <strong className="transit-name" key={text}>{text}</strong>
      </span>
      <span className="transit-route">
        {stops.map((stop, stopIndex) => (
          <span key={stop} className="transit-stop" data-current={stopIndex === index}>{stop}</span>
        ))}
      </span>
    </span>
  );
}
