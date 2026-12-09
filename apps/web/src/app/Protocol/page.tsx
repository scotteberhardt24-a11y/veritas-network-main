import Link from "next/link";
import type { CSSProperties } from "react";

export const metadata = {
  title: "Veritas Identity Protocol (VIP) | Veritas Network",
  description:
    "An open protocol for lifetime, soulbound, truth-only professional identity. Live on Polygon Amoy testnet.",
};

const C = {
  bg: "#0a1224",
  card: "#111c36",
  border: "#1f2f55",
  gold: "#d4af37",
  cyan: "#22d3ee",
  text: "#e6ecf8",
  muted: "#9fb0d0",
};

const CONTRACT = "0xA72B7F1492A2d8FF20d5886f6AD19267afa9b5DB";
const EXPLORER = "https://amoy.polygonscan.com/address/" + CONTRACT + "#code";
const REPO = "https://github.com/scotteberhardt24-a11y/Veritas-Identity-Protocol";

const steps = [
  {
    n: "1",
    title: "Prove you are unique",
    body: "One verified human, one primary passport. Uniqueness comes from multiple independent providers, so no single provider is a point of failure.",
  },
  {
    n: "2",
    title: "Mint a soulbound passport",
    body: "A non-transferable on-chain passport anchors your identity. Personal data stays off-chain; only commitments and attestations are anchored.",
  },
  {
    n: "3",
    title: "Do real, verified work",
    body: "Only dual-attested or oracle-verified acts count: completed escrow jobs, verified skills, resolved disputes.",
  },
  {
    n: "4",
    title: "Grow TruScore",
    body: "A 0 to 1000 score recomputed from your verified event log. Anyone with the log can reproduce it.",
  },
];

const principles = [
  "Append-only history: negative events are never erased.",
  "Mistakes are corrected by later offsetting events, with the original kept on record.",
  "Penalties are permanent and apply at full strength.",
  "Time and steady consistency matter more than bursts of activity.",
  "Repeat jobs with the same client count for less, and monthly gains are capped, to block farming.",
  "Recovery restores control of a lost passport without resetting history or score.",
];

const bands = [
  ["0 to 299", "Restricted"],
  ["300 to 499", "Watch"],
  ["500 to 649", "Emerging"],
  ["650 to 799", "Established"],
  ["800 to 899", "Strong"],
  ["900 to 1000", "Exemplary"],
];

const formula = "Score = clip( 500 + 500 x (1 - e^(-kP/400)) - penalties, 0, 1000 )";

const page: CSSProperties = {
  minHeight: "100vh",
  background: C.bg,
  color: C.text,
  fontFamily:
    "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
};
const wrap: CSSProperties = {
  maxWidth: 1040,
  margin: "0 auto",
  padding: "56px 20px 80px",
};
const grid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
  gap: 16,
};
const card: CSSProperties = {
  background: C.card,
  border: "1px solid " + C.border,
  borderRadius: 14,
  padding: 20,
};
const h2: CSSProperties = {
  fontSize: 26,
  margin: "56px 0 8px",
  color: C.text,
};
const sub: CSSProperties = { color: C.muted, margin: "0 0 20px", lineHeight: 1.6 };
const badge: CSSProperties = {
  display: "inline-block",
  padding: "4px 12px",
  borderRadius: 999,
  border: "1px solid " + C.cyan,
  color: C.cyan,
  fontSize: 13,
  fontWeight: 600,
};
const btn: CSSProperties = {
  display: "inline-block",
  padding: "12px 22px",
  borderRadius: 10,
  fontWeight: 700,
  textDecoration: "none",
};

export default function ProtocolPage() {
  return (
    <main style={page}>
      <div style={wrap}>
        <span style={badge}>Open protocol - v0.9.1 working draft</span>
        <h1
          style={{
            fontSize: "clamp(34px, 6vw, 56px)",
            lineHeight: 1.1,
            margin: "18px 0 12px",
          }}
        >
          Veritas Identity Protocol
        </h1>
        <p
          style={{
            fontSize: 20,
            lineHeight: 1.6,
            color: C.muted,
            maxWidth: 720,
            margin: 0,
          }}
        >
          An open protocol for lifetime, soulbound, truth-only professional
          identity. One badge. Any job. Everywhere.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
          <Link href="/passport" style={{ ...btn, background: C.gold, color: "#111" }}>
            Get your Passport
          </Link>
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...btn, border: "1px solid " + C.cyan, color: C.cyan }}
          >
            Read the specification
          </a>
        </div>

        <h2 style={h2}>Live on testnet</h2>
        <p style={sub}>
          The first implementation is deployed and source-verified on Polygon Amoy
          testnet. It is a testnet deployment of a working draft.
        </p>
        <div style={card}>
          <div style={{ color: C.muted, fontSize: 14 }}>Network</div>
          <div style={{ fontWeight: 600, marginBottom: 14 }}>Polygon Amoy (testnet)</div>
          <div style={{ color: C.muted, fontSize: 14 }}>Contract</div>
          <div
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              wordBreak: "break-all",
              marginBottom: 14,
            }}
          >
            {CONTRACT}
          </div>
          <a
            href={EXPLORER}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: C.gold, fontWeight: 600 }}
          >
            View verified source on Polygonscan
          </a>
        </div>

        <h2 style={h2}>How it works</h2>
        <div style={grid}>
          {steps.map((s) => (
            <div key={s.n} style={card}>
              <div style={{ color: C.gold, fontWeight: 800, fontSize: 22 }}>{s.n}</div>
              <div style={{ fontWeight: 700, margin: "6px 0" }}>{s.title}</div>
              <div style={{ color: C.muted, lineHeight: 1.55, fontSize: 15 }}>
                {s.body}
              </div>
            </div>
          ))}
        </div>

        <h2 style={h2}>TruScore at a glance</h2>
        <p style={sub}>
          Every new passport starts at 500. Gains show diminishing returns, so
          reaching the top takes sustained verified work over years.
        </p>
        <div style={card}>
          <code
            style={{
              display: "block",
              color: C.cyan,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 14,
              wordBreak: "break-word",
              marginBottom: 16,
            }}
          >
            {formula}
          </code>
          <div style={{ ...grid, gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10 }}>
            {bands.map((b) => (
              <div
                key={b[1]}
                style={{
                  border: "1px solid " + C.border,
                  borderRadius: 10,
                  padding: "10px 12px",
                }}
              >
                <div style={{ fontWeight: 700 }}>{b[1]}</div>
                <div style={{ color: C.muted, fontSize: 14 }}>{b[0]}</div>
              </div>
            ))}
          </div>
        </div>

        <h2 style={h2}>Built on principles</h2>
        <div style={card}>
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.9, color: C.muted }}>
            {principles.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>

        <h2 style={h2}>Open standard</h2>
        <p style={sub}>
          The protocol is published under the Apache-2.0 license and designed to
          interoperate with W3C DIDs and Verifiable Credentials. Planned next
          steps include registering the did:vip method, proposing a professional
          soulbound identity ERC, and establishing a Veritas Foundation to steward
          the standard.
        </p>
      </div>
    </main>
  );
}
