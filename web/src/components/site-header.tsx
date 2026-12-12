import Link from "next/link";
import { SITE_NAME } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${SITE_NAME} トップへ`}>
          {/* 独自ロゴ（大山と参道を模した簡易マーク）。チームみらいのロゴは使わない */}
          <svg
            width="36"
            height="36"
            viewBox="0 0 48 48"
            role="img"
            aria-label="大山のマーク"
            className="brand-mark"
          >
            <path d="M4 38 L24 10 L44 38 Z" fill="var(--primary)" />
            <path d="M18 38 L24 26 L30 38 Z" fill="#ffffff" />
            <rect x="21.5" y="34" width="5" height="8" fill="var(--accent)" />
          </svg>
          <span>{SITE_NAME}</span>
        </Link>
        <nav aria-label="サイト内案内">
          <ul className="nav-list">
            <li>
              <Link href="/#sessions">会期ごとの議案・質問</Link>
            </li>
            <li>
              <Link href="/#members">議員名簿</Link>
            </li>
            <li>
              <Link href="/about">このサイトについて</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
