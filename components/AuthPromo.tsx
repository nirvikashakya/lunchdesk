import Link from "next/link";

export function AuthPromo() {
  return (
    <section className="auth-promo" aria-label="LunchDesk benefits">
      <Link className="auth-brand" href="/login">
        <span className="auth-brand-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M19.5 4.5C11 4.2 5.5 7.4 5.5 13.1c0 3.1 2.2 5.2 5.1 5.2 5.4 0 8.4-5.6 8.9-13.8ZM4.5 20l8-8" />
          </svg>
        </span>
        <strong>LunchDesk</strong>
      </Link>

      <div className="auth-promo-copy">
        <p className="auth-eyebrow">Good food. Better workdays.</p>
        <h2>Your lunch,<br />simplified.</h2>
        <p>Plan your meals, manage your subscription and collect your lunch with a quick scan. All in one place.</p>
      </div>

      <svg className="meal-art" viewBox="0 0 520 300" aria-hidden="true" focusable="false">
        <ellipse cx="264" cy="258" rx="190" ry="22" fill="#dce8d7" />
        <g fill="none" stroke="#205b45" strokeLinecap="round" strokeWidth="6">
          <path d="M38 128v80M29 128v34m18-34v34m-9-34v30" />
          <path d="M482 126v83m0-83c26 25 24 49 0 64" />
        </g>
        <g transform="rotate(-7 260 158)">
          <rect x="88" y="63" width="344" height="188" rx="42" fill="#fff" stroke="#205b45" strokeWidth="10" />
          <rect x="105" y="80" width="125" height="154" rx="28" fill="#f7f4e9" />
          <ellipse cx="167" cy="157" rx="43" ry="61" fill="#fff" />
          <g stroke="#ddd9c8" strokeLinecap="round" strokeWidth="4">
            <path d="m144 123 8 3m20 6 9 3m-44 15 9 3m28 8 9 3m-45 15 9 3m25 10 9 3m-40 10 8 3" />
          </g>
          <rect x="244" y="80" width="171" height="75" rx="25" fill="#eaf2e8" />
          <g fill="#779b65">
            <circle cx="272" cy="111" r="17" /><circle cx="307" cy="127" r="18" /><circle cx="338" cy="105" r="16" /><circle cx="376" cy="124" r="17" />
          </g>
          <g fill="#205b45">
            <path d="M285 92c18 7 18 19 0 31-16-12-16-24 0-31Zm53 21c17 6 16 18 0 29-16-11-16-23 0-29Z" />
          </g>
          <rect x="244" y="165" width="171" height="69" rx="24" fill="#fbf1e3" />
          <g fill="#d5953f">
            <rect x="265" y="181" width="42" height="21" rx="10" transform="rotate(8 286 191)" />
            <rect x="329" y="177" width="43" height="22" rx="10" transform="rotate(-12 350 188)" />
            <rect x="296" y="207" width="49" height="21" rx="10" transform="rotate(-5 320 217)" />
          </g>
        </g>
        <path d="M420 48c20-5 31 3 31 23-20 5-31-3-31-23Zm-308 194c-6 19-18 25-36 16 6-19 18-25 36-16Z" fill="#789c68" />
      </svg>

      <ul className="auth-benefits">
        <li><span aria-hidden="true">✓</span>Easy meal subscription</li>
        <li><span aria-hidden="true">✓</span>Quick QR-based collection</li>
        <li><span aria-hidden="true">✓</span>Convenient lunch management</li>
      </ul>
      <p className="auth-promo-foot">A better lunch break starts here.</p>
    </section>
  );
}
