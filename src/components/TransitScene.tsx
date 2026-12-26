import { useId } from "react";
import "../styles/transit-scene.css";

const stations = [
  { code: "CEN", han: "中環", name: "Central" },
  { code: "ADM", han: "金鐘", name: "Admiralty" },
  { code: "WAC", han: "灣仔", name: "Wan Chai" },
];

// Project each panel onto the same two vanishing lines as the roof and sill.
function CarriageSide({ id }: { id: string }) {
  const y = (x: number, height: number) => 118 - x * .16 + (51 + x * .304) * height;
  const panel = (left: number, right: number, top: number, bottom: number) =>
    `M${left} ${y(left, top)}L${right} ${y(right, top)}V${y(right, bottom)}L${left} ${y(left, bottom)}Z`;
  const glass = `url(#${id}-side-glass)`;
  return (
    <g>
      <path d={panel(-50, 257, .65, 1.11)} fill="#0b111a" />
      <path d={panel(-50, 257, 0, 1)} fill={`url(#${id}-steel)`} />
      <path d={panel(-50, 257, .032, .067)} fill="#fcfffc" opacity=".8" />
      <path d={panel(-50, 257, .085, .107)} fill="#46525a" />
      <path d={panel(-50, 257, .11, .127)} fill="#eff8f8" opacity=".86" />
      <path d={panel(-50, 257, .912, .94)} fill="#c5d1d0" opacity=".63" />
      <path d={panel(-50, 257, .954, 1)} fill="#333f4c" />
      {[[0, 15], [41, 64], [99, 130], [177, 212]].map(([left, right]) => {
        const mid = (left + right) / 2;
        const gap = (right - left) * .09;
        return (
          <g key={left} strokeLinejoin="round">
            <path d={panel(left, right, .114, .951)} fill={`url(#${id}-door)`} stroke="#354049" strokeWidth="1.3" />
            <path d={panel(left + .7, right - .7, .12, .15)} fill="#f2f6f5" />
            <path d={panel(mid - gap, mid + gap, .125, .145)} fill="#ff8746" />
            <path d={panel(mid - .6, mid + .6, .15, .95)} fill="#242d33" />
            {[left, mid].map(edge => (
              <g key={edge}>
                <path d={panel(edge + gap, edge + mid - left - gap, .204, .63)} fill={glass} stroke="#1c2730" strokeWidth="1.6" />
                <path d={panel(edge + gap, edge + mid - left - gap, .234, .255)} fill="#eafdee" opacity=".75" />
              </g>
            ))}
            <path d={panel(left, right, .947, .96)} fill="#e4e8e5" />
          </g>
        );
      })}
      {[[-30, -4], [19, 37], [69, 93], [138, 170], [218, 236]].map(([left, right]) => (
        <g key={left}>
          <path d={panel(left, right, .214, .579)} fill={glass} stroke="#25323b" strokeWidth="2.4" strokeLinejoin="round" />
          <path d={panel(left, right, .236, .258)} fill="#ebfff3" opacity=".79" />
          <path d={panel(left + 4, left + 5, .26, .56)} fill="#c3cece" opacity=".52" />
          <path d={panel(right - 5, right - 4, .26, .56)} fill="#c3cece" opacity=".35" />
          <path d={`M${left} ${y(left, .48)}L${right} ${y(right, .33)}`} stroke="#dfecf1" opacity=".25" strokeWidth="2" />
          <path d={panel(left, right, .634, .652)} fill="#fff" opacity=".36" />
        </g>
      ))}
      <path d={panel(147, 162, .14, .192)} fill="#172028" />
      <path d="M149 111l11-1.1" stroke="#ffb24a" strokeWidth="1.25" strokeDasharray="1.4 .7" />
      <path d={panel(-50, 232, .72, .733)} fill="#c6d6dd" opacity=".32" />
      <path d={panel(-50, 232, .787, .796)} fill="#283342" opacity=".25" />
    </g>
  );
}

function TrainCab({ id }: { id: string }) {
  const paint = (name: string) => `url(#${id}-${name})`;
  return (
    <g transform="translate(286 76) skewX(1.5)">
      <path d="M-68 126l1-94q0-21 22-26Q0-5 44 6q21 5 22 26l2 94-6 13h-30l-7-15h-51l-5 15h-29Z" fill={paint("steel")} stroke="#101720" strokeWidth="1.3" />
      <path d="M-64 41q-1-27 25-32Q-3 1 36 8q28 5 27 33L62 78q-4 29-41 31h-42q-37-2-41-31Z" fill={paint("screen")} />
      <path d="M-61 28Q-55 13-33 10Q18 3 49 15L-8 30Z" fill="#f0fbff" opacity=".13" />
      <path d="M-22 106V25q0-5 5-5h34q5 0 5 5v81" fill="#10171f" stroke="#050a10" strokeWidth="1.2" />
      <path d="M-21 104V26q0-5 5-5h32q5 0 5 5v78" fill={paint("screen")} opacity=".76" />
      <rect x="-15" y="34" width="30" height="45" rx="2.6" fill="#080f15" stroke="#69727c" strokeWidth=".62" />
      <rect x="-13" y="36" width="26" height="39" rx="1.5" fill={paint("windshield")} />
      <path d="M-12 39h23v1h-23zM-12 44h23v.75h-23zM-7 40h.7v32H-7z" fill="#eefcff" opacity=".23" />
      {[-1, 1].map(side => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M25 28h28q6 0 6 9v36l-3 5H25Z" fill={paint("windshield")} stroke="#070f18" strokeWidth="1.1" />
          <path d="M27 33h28m-28 4h28m-25 4v32m21-32v32" stroke="#bcd2d9" strokeWidth="1" opacity=".25" />
          <path d="M27 28h18L28 68h-1zM50 28h6L36 78h-6z" fill="#e1f7ff" opacity=".13" />
          <path d="M48 84 28 56m17 29L30 61m-2-6 11 17" stroke="#060e18" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M27 56l11 17" stroke="#98abb5" strokeWidth=".65" />
          <path d="M27 100q2-9 8-10l17-5q-1 7-10 11Z" fill="#090e17" stroke="#80909d" strokeWidth=".7" />
          <path d="M30 97q2-5 6-6l13-4q-3 5-10 7Z" fill="#fffadf" />
          <path d="M30 97q2-5 6-6l13-4q-3 5-10 7Z" fill="#fff" filter={paint("halo")} opacity=".74" />
          <path d="M0 107h19q39-3 41-31l2-47q1-5-2-9c6 6 5 18 5 26l-1 33q-2 31-44 34H0Z" fill={paint("trim")} />
          <path d="M23 109q32-4 38-26" fill="none" stroke="#ffded0" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M24 112q31-4 38-24" fill="none" stroke="#ffffff" strokeWidth=".8" opacity=".78" />
          <path d="M22 104v15h43M66 57l-1 37q-2 16-27 22" fill="none" stroke="#15212d" strokeWidth=".75" opacity=".77" />
          <path d="M37 119h16v7H37z" fill="#24303a" />
          <path d="M38 120h14m-14 2h14m-14 2h14" stroke="#929da3" strokeWidth=".65" />
          <path d="M31 139h29l5-11H27Z" fill="#1d2732" opacity=".92" />
        </g>
      ))}
      <rect x="-24" y="10" width="48" height="9" rx="2" fill="#101317" stroke="#758093" strokeWidth=".55" />
      <text x="0" y="17.2" fontFamily="monospace" fontSize="7.3" letterSpacing=".55" textAnchor="middle" fontWeight="bold" fill="#ffc46c">CHAI WAN</text>
      <use href={`#${id}-mark`} transform="translate(0 94) scale(.35)" />
      <path d="M-33 139l7-16h52l7 16-11 5h-44Z" fill="#080f17" />
      <path d="M-12 125h24l4 6-6 6h-20l-6-6z" fill="#344450" stroke="#111822" />
      <path d="M-10 126h20v3h-20zm-3 5H9v1h-22z" fill="#869193" />
      <path d="M-4 133h8v5h-8z" fill="#151b25" />
      <path d="M-3 137l3-4 3 4Z" fill="#e9b858" />
      <path d="M-22 128q4 16 14 9m24-10q7 23 12 6" fill="none" stroke="#3b434b" strokeWidth="1.5" />
    </g>
  );
}

export function TransitScene({ index, text }: { index: number; text: string }) {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  const station = stations[index];
  const chineseLabel = /\p{Script=Han}/u.test(text);

  return (
    <span className="transit-scene" data-station={station.code} aria-hidden="true">
      <svg className="transit-illustration" viewBox="0 0 390 270" width="100%" height="100%" focusable="false">
        <defs>
          {/* One scalable MTR roundel, shared by the station sign and the moving cab. */}
          <g id={`${id}-mark`}>
            <ellipse rx="27" ry="22.8" fill="#b42342" />
            <path d="M0-15.3v30.6M-11.5-14.4a11.5 11.5 0 0 0 23 0M-11.5 14.4a11.5 11.5 0 0 1 23 0" stroke="white" strokeWidth="4.8" fill="none" />
          </g>
          <filter id={`${id}-halo`} x="-60%" y="-140%" width="220%" height="380%">
            <feGaussianBlur stdDeviation="1.9" />
          </filter>
          <linearGradient id={`${id}-wall`} x2="0" y2="1">
            <stop stopColor="var(--station-light)" />
            <stop offset="1" stopColor="var(--station-dark)" />
          </linearGradient>
          <linearGradient id={`${id}-steel`} x2="0" y2="1">
            <stop stopColor="#76818e" />
            <stop offset=".06" stopColor="#edf4f2" />
            <stop offset=".19" stopColor="#93a0ac" />
            <stop offset=".48" stopColor="#dbe3e8" />
            <stop offset=".72" stopColor="#83909d" />
            <stop offset=".79" stopColor="#cbd4dc" />
            <stop offset=".93" stopColor="#4c5c6a" />
            <stop offset="1" stopColor="#23303d" />
          </linearGradient>
          <linearGradient id={`${id}-door`} x2="1" y2=".1">
            <stop stopColor="#56606c" /><stop offset=".16" stopColor="#b6c3c8" />
            <stop offset=".48" stopColor="#85919e" /><stop offset=".53" stopColor="#c7ced3" />
            <stop offset=".9" stopColor="#96a3a7" /><stop offset="1" stopColor="#616872" />
          </linearGradient>
          <linearGradient id={`${id}-side-glass`} x2=".1" y2="1">
            <stop stopColor="#091623" /><stop offset=".26" stopColor="#769198" />
            <stop offset=".63" stopColor="#425865" /><stop offset="1" stopColor="#1d303e" />
          </linearGradient>
          <linearGradient id={`${id}-screen`} x2=".17" y2="1">
            <stop stopColor="#647487" /><stop offset=".26" stopColor="#1a2433" />
            <stop offset=".78" stopColor="#090e18" /><stop offset="1" stopColor="#1a202b" />
          </linearGradient>
          <linearGradient id={`${id}-windshield`} x2=".41" y2="1">
            <stop stopColor="#506979" /><stop offset=".51" stopColor="#2c4150" />
            <stop offset="1" stopColor="#111e29" />
          </linearGradient>
          <linearGradient id={`${id}-trim`} x2="0" y2="1">
            <stop stopColor="#a0182b" /><stop offset=".6" stopColor="#de1c2e" />
            <stop offset=".89" stopColor="#fc4937" /><stop offset="1" stopColor="#c41e32" />
          </linearGradient>
          <linearGradient id={`${id}-platform`} x2=".2" y2="1">
            <stop stopColor="#73838e" /><stop offset="1" stopColor="#1a2531" />
          </linearGradient>
          <pattern id={`${id}-tiles`} width="21" height="21" patternUnits="userSpaceOnUse">
            <path d="M0 0h21M0 7h21M0 14h21M0 0v21M7 0v21M14 0v21" stroke="#190f19" strokeWidth=".65" opacity=".32" />
            <path d="M0 1h21M0 8h21M0 15h21" stroke="#fff" strokeWidth=".45" opacity=".15" />
            <path d="M0 0h7v7H0zM14 7h7v7h-7z" fill="white" opacity=".048" />
            <path d="M7 14h7v7H7z" opacity=".055" />
          </pattern>
        </defs>

        <path fill={paint("wall")} d="M0 0h390v81H0z" />
        <g className="transit-wall">
          <path fill={paint("tiles")} d="M-32-6h454v92H-32z" />
          <path d="M-30 70h450v132H-30z" fill="#151c26" />
          <path d="M-20 71h440M-20 92h238" stroke="#485664" strokeWidth="2" />
          <path d="M-20 75h435" stroke="#060c12" strokeWidth="3" />
          <path d="M-30 82h459" stroke="#c3ebff" strokeWidth="6" opacity=".5" filter={paint("halo")} />
          <path d="M-30 82h55m6 0h97m6 0h97m6 0h97m6 0h79" stroke="#e6f8fc" strokeWidth="2.9" />
          <path d="M32 90v45m76-45v45m77-45v45m185-45v119" stroke="#465262" strokeWidth="11" />
          <path d="M29 90v45m76-45v45m77-45v45m185-45v119" stroke="#8eacb4" />
          <path d="M-20 95h237v7H-20zm385 0h54v7h-54z" fill="#0972a9" />
        </g>

        <path d="M0 162l390 44v40H0z" fill="#070f17" />
        <path d="M0 166l390 54M0 178l390 55" stroke="#7d919c" strokeWidth="1.6" opacity=".6" />
        <path d="M0 184l390 56v30H0z" fill={paint("platform")} />
        <path d="M0 184l390 56" stroke="#b8c2c3" strokeWidth="4" />
        <path d="M0 191l390 56" stroke="#f8ba36" strokeWidth="3.4" />
        <path d="M0 196l390 56" stroke="#c7c690" strokeWidth="3.4" strokeDasharray="1.8 2" />
        <path d="M0 202l390 58M38 203l-47 13m128-1-68 16m148-5-75 21m147-10-84 24m148-15-58 23" stroke="#bfd3dc" opacity=".23" />

        <g className="transit-train">
          <g className="transit-arrival" key={station.code}>
            <path d="M-26 166l273 25 113 14-8 17-80 6L-26 181z" fill="#02070c" opacity=".9" />
            <CarriageSide id={id} />
            <TrainCab id={id} />
          </g>
        </g>
        <g className="transit-sign">
          <rect x="17" y="14.5" width="50" height="44" rx="4" fill="#051223" opacity=".28" />
          <rect x="17" y="13" width="50" height="44" rx="4" fill="#fff" />
          <use href={`#${id}-mark`} transform="translate(42 35) scale(.78)" />
        </g>
      </svg>

      <span className="transit-station" key={station.code}>
        <strong lang="zh-HK">{station.han}</strong>
        <span lang={chineseLabel ? "en" : undefined}>{chineseLabel ? station.name : text}</span>
      </span>
      <span className="transit-route">
        {stations.map(({ code }) => (
          <span key={code} className="transit-stop" data-current={station.code === code}>{code}</span>
        ))}
      </span>
    </span>
  );
}
