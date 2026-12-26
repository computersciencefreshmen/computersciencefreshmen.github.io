import { useId, type CSSProperties } from "react";
import "../styles/anatomy-scene.css";

const poses = [
  { angle: 0, length: 1, depth: 1, lift: 0 },
  { angle: 55, length: .93, depth: 1.12, lift: -1 },
  { angle: 115, length: .85, depth: 1.27, lift: -3 },
];

const gaugeRadius = 82;
const gaugeTicks = [0, 10, 20, 30, 40, 55, 65, 75, 85, 95, 105, 115];

function ArmGauge({ angle }: { angle: number }) {
  const radians = 115 * Math.PI / 180;
  const endX = gaugeRadius * Math.cos(radians);
  const endY = -gaugeRadius * Math.sin(radians);
  const arc = `M${gaugeRadius} 0 A${gaugeRadius} ${gaugeRadius} 0 0 0 ${endX} ${endY}`;

  return (
    <g fill="none" strokeLinecap="round" className="anatomy-gauge">
      <path d={arc} stroke="#a8d2bb" opacity=".32" />
      <path d={arc} pathLength="115" className="anatomy-gauge-progress" stroke="#ecb983" strokeWidth="1.25" />
      {gaugeTicks.map(tick => (
        <path
          key={tick} d={poses.some(pose => pose.angle === tick) ? "M88 0h7" : "M88 0h3"}
          transform={`rotate(${-tick})`} stroke="#afd0b7" opacity=".55"
        />
      ))}
      <g className="anatomy-angle-marker">
        <circle cx={gaugeRadius} cy="0" r="5.2" stroke="#edbf8d" opacity=".55" />
        <circle cx={gaugeRadius} cy="0" r="2.3" fill="#ffe2af" />
      </g>
      <circle r="22.5" stroke="#b5d2be" strokeDasharray="2 4" opacity=".45" />
      <path d="M-29 0h-8m66 0h8M0-29v-8m0 66v8" stroke="#b5d2be" opacity=".48" />
      {angle === 0 && <path d="M97 0h12" stroke="#e5bd92" opacity=".32" />}
    </g>
  );
}

export function AnatomyScene({ index, text }: { index: number; text: string }) {
  const id = useId();
  const pose = poses[index] ?? poses[0];
  const motion = {
    "--flexion": pose.angle,
    "--forearm-angle": `${-pose.angle}deg`,
    "--belly-length": pose.length,
    "--belly-depth": pose.depth,
    "--belly-lift": `${pose.lift}px`,
  } as CSSProperties;
  const gradient = (name: string) => `url(#${id}-${name})`;

  return (
    <span className="anatomy-scene" aria-hidden="true" style={motion}>
      <svg className="anatomy-plate" viewBox="0 0 390 270" width="100%" height="100%">
        <defs>
          <pattern id={`${id}-grid`} width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M18 0H0v18" fill="none" stroke="#c0edcc" strokeWidth=".55" opacity=".15" />
            <circle r="1" fill="#bbdac9" opacity=".19" />
          </pattern>
          <linearGradient id={`${id}-bone`} x1="0%" y1="0%" x2="25%" y2="100%">
            <stop stopColor="#fff0cf" />
            <stop offset=".47" stopColor="#eac997" />
            <stop offset="1" stopColor="#93694b" />
          </linearGradient>
          <linearGradient id={`${id}-muscle`} x1="8%" y1="0%" x2="80%" y2="100%">
            <stop stopColor="#ffb686" />
            <stop offset=".41" stopColor="#dc7361" />
            <stop offset=".77" stopColor="#a84945" />
            <stop offset="1" stopColor="#622d38" />
          </linearGradient>
          <linearGradient id={`${id}-shadow-muscle`} x1="16%" y1="0%" x2="90%" y2="100%">
            <stop stopColor="#cc7866" />
            <stop offset=".65" stopColor="#864047" />
            <stop offset="1" stopColor="#462938" />
          </linearGradient>
          <linearGradient id={`${id}-tendon`} x1="0%" y1="0%" x2="100%" y2="90%">
            <stop stopColor="#ffd8ab" />
            <stop offset=".54" stopColor="#a67263" />
            <stop offset="1" stopColor="#ecd3a7" />
          </linearGradient>
        </defs>

        <g className="anatomy-grid-layer">
          <path d="M-20-20h430v280H-20z" fill={gradient("grid")} />
          <g fill="none" stroke="#accbb3" opacity=".20">
            <circle cx="213" cy="149" r="124" strokeWidth=".65" />
            <circle cx="213" cy="149" r="134" strokeWidth=".65" strokeDasharray="1 6" />
            <path d="M25 149h340M213 26v199" strokeDasharray="2 5" />
          </g>
        </g>

        <g stroke="#d2e4c4" strokeWidth=".85" opacity=".35" fill="none">
          <path d="M16 34V16h22m314 0h22v18m0 195v24h-22m-314 0H16v-24" />
          <path d="M353 60h21m-15 7h15m-11 7h11M16 184h19m-19 7h13m-13 7h9" />
        </g>

        <g className="anatomy-parallax">
          <g transform="translate(213 149) rotate(18)">
            <ArmGauge angle={pose.angle} />
            <g className="anatomy-artwork" strokeLinejoin="round" strokeLinecap="round">
              <path
                d="M-129-21c-9 7-10 18-4 28 4 8 15 14 32 17 22 6 46 5 68-1 12-3 20-9 31-13 7-3 10-9 5-14-5-5-12-6-22-7-15-2-26-9-41-13-23-7-57-9-69 3Z"
                fill={gradient("shadow-muscle")} stroke="#492f37" strokeWidth="1.4"
              />
              <path d="M-128 2c27 20 63 20 100 9m-97-5c23 15 57 18 89 11m-81-4c21 13 45 13 67 9" fill="none" stroke="#f5ab83" opacity=".39" strokeWidth=".9" />
              <path
                d="M-129-8c-6-9-4-21 4-27 8-6 17-7 24-1 6 5 4 10 11 14 15 10 45 14 70 13 5 0 9-4 14-4C4-13 9-7 8 2 7 12-1 15-8 13c-6-2-7-7-15-8-26-4-51-2-78-8-11-2-20 2-28-5Z"
                fill={gradient("bone")} stroke="#674e43" strokeWidth="1.15"
              />
              <path d="M-127-21c4-12 15-15 22-11m12 13c17 8 45 13 72 12m15-2c8-1 12 6 9 11" fill="none" stroke="#fff2d4" strokeWidth="1.25" opacity=".62" />
              <path d="M-117-12c11 4 17 2 27 7s35 5 57 7m22 2c1 4 5 6 8 6" fill="none" stroke="#795345" strokeWidth=".95" opacity=".64" />

              <path
                d="M-131-22c-2-8 5-16 14-20 9-4 20-3 26 3 3 3 4 7 11 12 3 3 5 6 4 10-20-9-34 3-46 10-5 3-13-6-9-15Z"
                fill={gradient("shadow-muscle")} stroke="#74474a" strokeWidth="1"
              />
              <path d="M-128-26c9-11 19-15 27-12m-27 17c11-10 22-15 31-13m-31 19c11-10 25-14 34-15m-31 19c12-9 21-12 32-14" fill="none" stroke="#f1a184" strokeWidth=".85" opacity=".54" />

              <path d="M-117-24c10-8 15-8 24-6l14 6m47 12C-21-8-13-6-5-5l11-1" fill="none" stroke={gradient("tendon")} strokeWidth="4.8" />
              <g className="anatomy-biceps">
                <path
                  d="M-106-29c9-5 13-12 30-13 17-2 33 4 45 14 7 5 14 11 26 18-12-3-20-7-31-7-9 0-19 5-29 6-18 2-31-5-41-18Z"
                  fill={gradient("muscle")} stroke="#ef9a79" strokeWidth=".72"
                />
                <path d="M-101-30c22-14 48-9 67 5m-64-2c21-12 47-7 66 3m-62 0c20-10 44-5 60 2m-56 0c20-6 41-5 54 3m-50 0c17-4 35-4 48 0m-41 3c12-2 25-4 42-2m-34 4c18-2 26-4 37-4" fill="none" stroke="#ffd0a6" strokeWidth=".82" opacity=".53" />
                <path d="M-91-36c12-4 31-4 45 3m-41 17c14 6 29 2 41-.4 11-2 19-2 27 1" stroke="#873e43" strokeWidth=".9" fill="none" opacity=".65" />
              </g>

              <g className="anatomy-forearm">
                <path d="M-4-8c7-5 15-9 25-10 13-3 30-2 43 3 10 4 24 7 39 7l8 6-9 12c-19-1-31 0-44 3-20 5-42 7-58-2C-8 7-10-1-4-8Z" fill={gradient("shadow-muscle")} stroke="#4e303d" strokeWidth="1.15" />
                <path d="M3-10c15-9 27-11 41-8 17 4 24 8 42 10l16 1-3 4c-22-1-33-3-49-4-18-2-30 2-43 4Z" fill={gradient("muscle")} stroke="#de8b72" strokeWidth=".65" />
                <path d="M11-11c16-8 35-6 52 0m-48-1c22-6 33-3 44 0m-42 1c14-3 30-2 40 0" fill="none" stroke="#ffb891" strokeWidth=".75" opacity=".57" />
                <path d="M-4 0c1-4 7-5 13-3 12 4 27 7 41 6l40-1c8 0 14 2 15 6 0 5-9 6-15 4-10-2-24-2-40-1-18 1-34-1-45-4-5 0-9-2-9-7Z" fill={gradient("bone")} stroke="#6b5145" strokeWidth="1" />
                <path d="M11-8c3-2 8-1 12 0 9 2 19 0 33-1 18-2 29-3 40-2 7 0 12 2 12 6-1 5-8 6-13 4-10-2-23-1-39 0-15 1-27 0-34-2-5 1-10-1-11-5Z" fill={gradient("bone")} stroke="#6b5145" strokeWidth="1" />
                <path d="M17-8c10 4 26 2 37 1 16-2 31-3 42-2M3 0c9 3 21 6 35 6s45-3 57 0" fill="none" stroke="#fff3d1" strokeWidth=".9" opacity=".72" />
                <path d="M8 10c17 5 34 4 52-1m-47 4c17 4 35 2 51-3" fill="none" stroke="#e79c81" strokeWidth=".7" opacity=".58" />
                <path d="M3-8c4-3 8-3 14-3 2-1 4-1 6-1" stroke={gradient("tendon")} strokeWidth="2.8" fill="none" />
                <path d="M101-9c3-5 10-9 17-7 6 2 9 5 14 5 5 1 9 5 7 10 2 4-1 8-5 8-1 4-6 5-9 3-5 2-10 0-13-1l-10 1c-6-5-6-13-1-19Z" fill={gradient("shadow-muscle")} stroke="#77494d" strokeWidth=".9" />
                <path d="M106-7l8-4 10 3m-18 4 13-1 13 2m-24 3 12 1 12 3m-24 0 11 2 6 2" fill="none" stroke="#654a40" strokeWidth="3.8" />
                <path d="M106-7l8-4 10 3m-18 4 13-1 13 2m-24 3 12 1 12 3m-24 0 11 2 6 2" fill="none" stroke={gradient("bone")} strokeWidth="2.35" />
                <path d="M103-5l4-1 3 2-1 4-4 1-3-2zm-.5 7 4-1 2 3-3 3-4-2z" fill={gradient("bone")} stroke="#977055" strokeWidth=".65" />
              </g>

              <circle r="8.1" fill="#273e3b" fillOpacity=".55" stroke="#f4c68f" strokeOpacity=".67" />
              <circle r="3.2" fill="#f6d7ab" stroke="#2a3735" strokeWidth="1" />
            </g>
          </g>
        </g>
      </svg>
      <span className="anatomy-readout">
        <span key={text} className="anatomy-pose-name">{text}</span>
        <span className="anatomy-pose-angle">{pose.angle}°</span>
      </span>
    </span>
  );
}
