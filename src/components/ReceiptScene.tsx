import { useId } from "react";
import { receipts } from "../data/receipts";
import "../styles/receipt-scene.css";

function MerchantMark({ page }: { page: string }) {
  return (
    <g transform="translate(60 10)" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {page === "006" ? (
        <g stroke="#1377a8">
          <path d="M3 10h22v8a10 10 0 0 1-10 10h-2A10 10 0 0 1 3 18zM25 12h2a5 5 0 0 1 0 10h-3M2 30h26M10 6c2-2-2-3 0-5m5 5c2-2-2-3 0-5m5 5c2-2-2-3 0-5" />
        </g>
      ) : page === "037" ? (
        <path stroke="#845b31" d="M5 11h22l3 19H2zM10 14V8a6 6 0 0 1 12 0v6M14 17v7h4v-7z" />
      ) : (
        <g stroke="#b84934">
          <ellipse cx="16" cy="20" rx="10" ry="7" />
          <path d="M8 16Q-2 13 2 3l4 5 3-5q3 4-2 10m17 3q10-3 6-13l-4 5-3-5q-3 4 2 10M6 19H3l-2 4m25-4h3l2 4M7 23l-4 5m22-5 4 5m-18-2-2 4m12-4 2 4M13 18v1m6-1v1" />
        </g>
      )}
    </g>
  );
}

function KyotoStamp() {
  return (
    <g className="receipt-stamp" transform="translate(120 159) rotate(18)" fill="none" stroke="#c13e2e">
      <circle r="27" strokeWidth="1.7" strokeDasharray="52 1 110 1 6" />
      <circle r="24.5" strokeWidth=".7" />
      <path d="M0-12v6M-9-4Q-3-5 0-9q3 4 9 5zM-11 2Q-4 0 0-4q4 4 11 6zM-13 8Q-5 6 0 2q5 4 13 6zM-7 8v4M7 8v4M-12 12h24" strokeWidth="1.35" />
      <g fill="#c13e2e" stroke="none" fontSize="7" letterSpacing="1.4" textAnchor="middle">
        <text y="-13">KYOTO</text>
        <text y="20">JAPAN</text>
        <circle cx="-18" r="1.7" /><circle cx="18" r="1.7" />
      </g>
    </g>
  );
}

export function ReceiptScene({ index }: { index: number }) {
  const wave = useId();
  return (
    <span className="receipt-scene" aria-hidden="true">
      <svg className="receipt-waves" viewBox="0 0 390 270">
        <pattern id={wave} width="60" height="30" patternUnits="userSpaceOnUse">
          {["30 30", "0 15", "60 15", "0 45", "60 45"].map(offset => (
            <path key={offset} transform={`translate(${offset})`} fill="none" stroke="#ffdec0"
              d="M-26.1-14.7a30 30 0 0 1 52.2 0 M-21-13.6a25 25 0 0 1 42 0 M-16.2-11.7a20 20 0 0 1 32.4 0 M-12-9a15 15 0 0 1 24 0 M-8.2-5.7a10 10 0 0 1 16.4 0 M-4.8-1.3a5 5 0 0 1 9.6 0" />
          ))}
        </pattern>
        <path fill={`url(#${wave})`} d="M0 0h390v270H0z" />
      </svg>
      <span className="receipt-deck">
        {receipts.map(({ page, name, date, time, price }, position) => (
          <span className="receipt-sheet" key={page} data-slot={(position - index + receipts.length) % receipts.length}>
            <span className="receipt-paper">
              <svg viewBox="0 0 152 196" fill="#39332d" fontFamily="'DM Mono', monospace">
                <MerchantMark page={page} />
                <text x="76" y="58" textAnchor="middle" fontFamily="var(--body)" fontWeight="700" fontSize="13" letterSpacing="-.35">{name}</text>
                <text x="76" y="71" textAnchor="middle" fontSize="8" letterSpacing="1.5">KYOTO · JAPAN</text>
                <path d="M12 80h128M12 103h128M12 132h128" stroke="#655b50" strokeDasharray="3 2" />
                <text x="12" y="95" fontSize="11">{date}</text>
                <text x="140" y="95" fontSize="11" textAnchor="end">{time}</text>
                <text x="12" y="122" fontSize="11">TOTAL</text>
                <text x="140" y="124" fontSize="20" textAnchor="end">{price}</text>
                <path d="M13 156h74" stroke="#453d32" strokeWidth="21" strokeDasharray="1 2 1 1 3 2 1 2 2 1 2 2 4 1 1 2 1 1 2 2 1 2 3 2" />
                <text x="13" y="180" fontSize="9" letterSpacing="1.5">NO {page} / 101</text>
                <KyotoStamp />
              </svg>
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
