import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Veritas Protocol | Veritas Network",
  description:
    "How the Trust Passport and TruScore turn verified work into a reputation you own and carry to any platform.",
};

const css = `
.vp{--navy:#0A1128;--panel:#111B3A;--line:#24335F;--gold:#E6B84A;--cyan:#3DD6E8;--text:#E8ECF6;--muted:#9AA6C8;
background:var(--navy);color:var(--text);min-height:100vh;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;line-height:1.65}
.vp *{box-sizing:border-box}
.vp a{color:var(--cyan)}
.vp a:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
.vp-wrap{max-width:1040px;margin:0 auto;padding:0 24px}
.vp-nav{padding:22px 0;border-bottom:1px solid var(--line)}
.vp-nav a{color:var(--gold);text-decoration:none;font-weight:600}
.vp h1,.vp h2,.vp h3{font-family:"Iowan Old Style",Georgia,serif;font-weight:700;line-height:1.15;margin:0}
.vp-hero{display:grid;grid-template-columns:1.2fr 1fr;gap:48px;align-items:center;padding:72px 0 64px}
.vp-hero h1{font-size:clamp(2.2rem,5vw,3.4rem);letter-spacing:-0.01em}
.vp-hero p{color:var(--muted);font-size:1.1rem;max-width:52ch;margin:20px 0 28px}
.vp-btn{display:inline-block;background:var(--gold);color:#1A1405!important;padding:12px 22px;border-radius:8px;font-weight:700;text-decoration:none}
.vp-dial{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:28px 24px 22px;text-align:center}
.vp-dial svg{width:100%;max-width:300px}
.vp-arc{stroke-dasharray:0 282.74;animation:vp-fill 1.6s .2s cubic-bezier(.2,.7,.2,1) forwards}
@keyframes vp-fill{to{stroke-dasharray:209.8 282.74}}
@media (prefers-reduced-motion:reduce){.vp-arc{animation:none;stroke-dasharray:209.8 282.74}}
.vp-dial small{color:var(--muted);display:block;margin-top:6px}
.vp section{padding:56px 0;border-top:1px solid var(--line)}
.vp h2{font-size:clamp(1.6rem,3vw,2.1rem);margin-bottom:14px}
.vp-lead{color:var(--muted);max-width:62ch;margin:0 0 32px}
.vp-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:20px;counter-reset:s}
.vp-steps li{counter-increment:s;border-left:2px solid var(--gold);padding-left:16px}
.vp-steps li::before{content:counter(s);display:block;color:var(--gold);font-family:Georgia,serif;font-size:1.8rem;font-weight:700}
.vp-steps b{display:block;margin-bottom:4px}
.vp-steps span{color:var(--muted);font-size:.95rem}
.vp-two{display:grid;grid-template-columns:1fr 1fr;gap:40px}
.vp-two h3{font-size:1.25rem;margin-bottom:8px;color:var(--gold)}
.vp-two p{color:var(--muted);margin:0 0 14px}
.vp dl{margin:0;display:grid;grid-template-columns:minmax(150px,220px) 1fr;gap:0}
.vp dt,.vp dd{margin:0;padding:14px 0;border-bottom:1px solid var(--line)}
.vp dt{font-weight:600}
.vp dd{color:var(--muted)}
.vp-status{display:inline-block;border:1px solid var(--cyan);color:var(--cyan);border-radius:999px;padding:3px 12px;font-size:.85rem;margin-bottom:16px}
.vp-foot{padding:36px 0 56px;color:var(--muted);border-top:1px solid var(--line);font-size:.9rem}
@media (max-width:820px){.vp-hero,.vp-two{grid-template-columns:1fr}.vp-steps{grid-template-columns:1fr 1fr}.vp dl{grid-template-columns:1fr}.vp dt{border-bottom:0;padding-bottom:0}}
@media (max-width:520px){.vp-steps{grid-template-columns:1fr}}
`;

export default function ProtocolPage() {
  return (
    <main className="vp">
      <style>{css}</style>
      <div className="vp-wrap">
        <nav className="vp-nav">
          <a href="/">← Veritas Network</a>
        </nav>

        <header className="vp-hero">
          <div>
            <h1>A professional reputation you own and carry to every job.</h1>
            <p>
              The Veritas Protocol records verified work as a TruScore and stores it in a Trust
              Passport that belongs to the worker, not to any one platform.
            </p>
            <a className="vp-btn" href="/">Back to Veritas Network</a>
          </div>
          <div className="vp-dial" aria-label="Sample TruScore of 742 out of 1000">
            <svg viewBox="0 0 220 130" role="img" aria-hidden="true">
              <path d="M20 110 A90 90 0 0 1 200 110" fill="none" stroke="#24335F" strokeWidth="14" strokeLinecap="round" />
              <path className="vp-arc" d="M20 110 A90 90 0 0 1 200 110" fill="none" stroke="#E6B84A" strokeWidth="14" strokeLinecap="round" />
              <text x="110" y="100" textAnchor="middle" fontSize="44" fontFamily="Georgia,serif" fontWeight="700" fill="#E8ECF6">742</text>
              <text x="20" y="128" fontSize="11" fill="#9AA6C8" textAnchor="middle">0</text>
              <text x="200" y="128" fontSize="11" fill="#9AA6C8" textAnchor="middle">1000</text>
            </svg>
            <small>Sample TruScore. Scores run from 0 to 1000.</small>
          </div>
        </header>

        <section>
          <h2>How the protocol works</h2>
          <p className="vp-lead">Every score comes from recorded outcomes, not self-reported claims.</p>
          <ol className="vp-steps">
            <li><b>Work happens</b><span>A client hires a worker and funds escrow before the job starts.</span></li>
            <li><b>Outcomes are recorded</b><span>Delivery, payment and any dispute results are logged.</span></li>
            <li><b>TruScore updates</b><span>The score changes with each verified outcome.</span></li>
            <li><b>The Passport carries it</b><span>The worker shows the same score on any platform that accepts it.</span></li>
          </ol>
        </section>

        <section>
          <h2>The Trust Passport</h2>
          <div className="vp-two">
            <div>
              <h3>Soulbound by design</h3>
              <p>
                The Passport is a soulbound NFT on Polygon. It is tied to one worker and cannot be
                sold or transferred, so a reputation can only be earned.
              </p>
              <h3>Verifiable in seconds</h3>
              <p>
                Anyone can check a Passport through its QR code and the on-chain attestation behind
                it, with no account needed.
              </p>
            </div>
            <div>
              <h3>Three-key identity</h3>
              <p>
                Identity uses a three-key cryptographic architecture modeled on Bitcoin wallet
                design, so control of the Passport stays with the worker.
              </p>
              <h3>A history, not a snapshot</h3>
              <p>
                The contract keeps a score history and tracks skills, so clients can see how a
                reputation was built over time.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2>What moves a TruScore</h2>
          <p className="vp-lead">Four kinds of signal feed the score.</p>
          <dl>
            <dt>Verified completed work</dt><dd>Jobs finished through escrow count toward the score.</dd>
            <dt>Payment and dispute outcomes</dt><dd>Disputes are reviewed with AI analysis and panel voting, and the result is recorded.</dd>
            <dt>Response reliability</dt><dd>Workers must respond within 24 hours, and missed responses lower the score.</dd>
            <dt>Attested skills</dt><dd>Skills are tracked in the contract and tied to the work that proved them.</dd>
          </dl>
        </section>

        <section>
          <h2>Smart contract</h2>
          <span className="vp-status">Running on Polygon Amoy testnet</span>
          <p className="vp-lead">
            Version 2 of the contract uses role-based access control, reentrancy protection, a
            pause switch, score history and skills tracking. A mainnet launch follows the testnet
            phase.
          </p>
        </section>

        <section>
          <h2>Where the protocol is going</h2>
          <dl>
            <dt>Partner integrations</dt><dd>An API so other platforms can verify a Passport and honor its TruScore.</dd>
            <dt>Token economy</dt><dd>Planned incentives for verification and fair dispute review.</dd>
            <dt>Institutional partners</dt><dd>Planned work with government and industry bodies on a shared identity standard.</dd>
            <dt>Decentralized governance</dt><dd>Protocol rules move to community control over time.</dd>
          </dl>
        </section>

        <footer className="vp-foot">Veritas Network. Truth Becomes Trust.</footer>
      </div>
    </main>
  );
}
