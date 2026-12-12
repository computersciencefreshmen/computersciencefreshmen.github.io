import { useId } from "react";
import "../styles/city-scene.css";

function CantonTower() {
  return (
    <g>
      <path d="M68 198v-83l7-6 9 5v84m16 0v-99l6-7 12 6v100m14 0 5-78h16l4 78m27 0v-47h17v47m133 0v-71l8-10 9 10v71" />
      <path d="M75 109v80m32-96v88m37-60v74m197-72v61" stroke="#fbebbc" strokeWidth="3" opacity=".6" />
      <path d="M266 71V20m-2 48V46h4v22" stroke="currentColor" strokeWidth="1.6" />
      <path d="M250 66Q272 111 245 199h44Q261 121 280 66Z" fill="#24565c" />
      <path d="M250 66Q272 111 245 199h12q-1-49 23-133" fill="#fb9665" />
      <g fill="none" stroke="#fcdd9e" strokeWidth=".9">
        {[0,1,2,3,4,5].map(n =>
          <path key={n} d={`M${249+n*6} 66Q${279-n*6} 125 ${246+n*8} 198M${246+n*8} 198Q${277-n*6} 115 ${279-n*6} 66`} />
        )}
      </g>
      <ellipse cx="265" cy="66" rx="15.5" ry="4" />
      <path d="M251 69q14 4 28 0M259 113h14m-14 3h14m-16 31h18" stroke="#35585a" strokeWidth="2" />
      <g fill="none" stroke="#164d53">
        <path d="M-10 193q62-36 123-18t103 16" strokeWidth="4" />
        <path d="M-8 190q75-84 143-10M0 189q56-72 112-14" strokeWidth="2.4"/>
        <path d="M13 169v16m11-27v23m12-30v27m13-30v27m13-29v26m13-26v27m13-25v26m13-20v23m13-15v19" />
      </g>
    </g>
  );
}

function Bund() {
  return (
    <g>
      <path d="M270 198Q289 121 277 38l17 3q15 90 6 157m12 0V72l18-6v132zm-62 0V99l8-18 7 18v99" />
      <path d="M278 39q28 46-2 141l5-81zM314 75l14-5-2 10h-11" fill="#ffce9a" />
      <path d="M204 202l13-57v-32m20 89-13-57v-32m-4-6v95" stroke="currentColor" strokeWidth="4" />
      <path d="M220 101V42" stroke="currentColor" strokeWidth="2" />
      <path d="M216 107V73h8v34" />
      {[80,112,151].map((y,i) => (
        <g key={y}>
          <circle cx="220" cy={y} r={5 + i * 3.5} />
          <path d={`M${216-i*3.5} ${y}h${8+i*7}`} stroke="#f99462" strokeWidth={3+i*2} />
        </g>
      ))}
      <path d="M36 198v-40h15v-6h13v6h12v-19l9-9v-7h4v7l9 9v15h32v45M142 198v-72h15v72m201 0V97h11v101" />
      <circle cx="87" cy="144" r="4" fill="#f5d9a6" />
    </g>
  );
}

function Temple() {
  return (
    <g>
      <path d="M157 200v-13h20v-12h15v-10h133v10h15v12h20v13" fill="#fae2ab"/>
      <path d="M198 167v-32h16v-29h16V86h57v20h16v29h16v32" fill="#b44f2f" />
      <path d="M258 63V46m-4 15v-8h8v8" stroke="#9d5628" strokeWidth="3" />
      {[0,1,2].map(i => (
        <g key={i} transform={`translate(258 ${54 + i * 28}) scale(${1 + i * .35} 1)`}>
          <path d="M-47 28Q-12 23 0 0q13 24 47 28l-7 5h-80z" />
          <path fill="none" stroke="#ffcf8a" d="M-42 27q24 3 84 0M-23 26l12-10m-3 10 9-14M0 27V10m12 16L6 13m17 14L13 17" />
          <path d="M-33 35h66" stroke="#0a434d" strokeWidth="4" />
        </g>
      ))}
      {[-48,-36,-24,-12,0,12,24,36,48].map(x => <rect x={256+x} key={x} y="147" width="5" height="19"/>)}
      <path d="M191 167h135m-151 10h167m-186 12h207" stroke="#ba8052" strokeWidth="3" />
      <path d="M-15 191v-16h34v-29h93v29h47v16m-159-43q45-2 65-26 22 24 65 26z" />
    </g>
  );
}

const destinations = [
  { coordinates: "23.13° N   113.26° E", Landmark: CantonTower },
  { coordinates: "31.23° N   121.47° E", Landmark: Bund },
  { coordinates: "39.90° N   116.41° E", Landmark: Temple },
];

export function CityScene({ index, text }: { index: number; text: string }) {
  const id = useId();
  const { coordinates, Landmark } = destinations[index];
  return (
    <span className="city-scene" aria-hidden="true" data-city={index}>
      <svg viewBox="0 0 390 270" width="100%" height="100%">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="var(--sky)" />
            <stop offset=".6" stopColor="#ffedbf" />
          </linearGradient>
          <linearGradient id={id + "river"} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="var(--water)" />
            <stop offset="1" stopColor="#0c3c49" />
          </linearGradient>
        </defs>
        <path d="M0 0h390v270H0z" fill={`url(#${id})`} />
        <g className="city-sky">
          <circle cx="280" cy="112" r="62" fill="#ff8355" />
          <path fill="#fff7dc" opacity=".8" d="M-10 109h53q4-8 22-4 16-20 33-1 12-3 15 5h54l-69 3zM290 81h12q4-5 11-3 12-10 21 0h20l3 3h60zM198 94h38l10-4h10l7 4h27l-10 2z" />
          <path fill="#7bb6aa" d="M-20 139l43-22 78 36 70-17 56 19 72-16 25 3 32-26 58-23v101H-20z" />
          <path fill="#508e88" d="M-20 166l57-26 43 17 68-8 33 14 93-10 36 6 100-33v74H-20z" />
        </g>
        <g fill="#2e7274" className="city-distant">
          <path d="M-15 205v-42h41v-13h19v26h21v-36h9v32h12v-20h11v14h31v-15h12v-18h8v39h19v-10h26v-33h13v55h25v-48h9v25h15v-15h18v17h12v-25h5v27h9v-49h13v19h9v22h18v-11h22v-19h13v39h30v52z" />
        </g>
        <g className="city-landmark">
          <g key={index} className="city-switch" fill="currentColor"><Landmark /></g>
        </g>
        <path fill="#124950" d="M0 188l22 2 15-5 31 2 14-2 16 6 56-1 8-4 21 3 19-2 17 4 39-3 59 3 26-5 22 2 25-7v21H0z" />
        <path d="M0 196h390v74H0z" fill={`url(#${id}river)`} />
        <g className="city-glints" fill="none" strokeLinecap="round">
          <path d="M206 198h136m-118 4h34m7 0h43m-63 5h47m6 0h18m-83 4h22m6 2h31m-47 6h30m-11 6h20m-39 4h13" stroke="#ffe6aa" strokeWidth="2" />
          <path d="M13 200h39m29 3h52m-90 6h49m15 4h33m13-11h39m-3 7h13m-50 17h53m-21 7h28m62 3h23m-40 10h20m45-30h42m-7-7h23m-270 42h74" stroke="#80cbc1" />
        </g>
        <g className="city-boat" fill="#133e45">
          <path d="M129 217h27m-19-3h15" stroke="#aad9bd" strokeWidth=".9" />
          <path d="M154 211h40l-6 6h-29zm9-2v-8h20v8m-16-10v-3h5v3" />
          <path d="M166 205h14" stroke="#ffdfa1" strokeWidth="3" strokeDasharray="3 2" />
        </g>
        <g className="city-flight" key={text}>
          <path d="M-5 84Q89 140 193 69" fill="none" stroke="#1c5158" strokeDasharray="3 4" />
          <path className="city-plane" fill="#153f46" d="M-13-2h4l-4-5h3l6 5h5L-5-14h4L7-2h6q7 2 0 4H7L-1 14h-4L1 2h-5l-6 5h-3l4-5h-4z" />
        </g>
      </svg>
      <span key={text} className="city-name">{text}<small>{coordinates}</small></span>
    </span>
  );
}
