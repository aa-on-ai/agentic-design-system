"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./CaseHeader.module.css";

const CASES: Record<string, string> = {
  pawprint: "Pawprint dispatch",
  canopy: "Canopy weather",
  "notion-ai-settings": "Notion AI settings",
};

/**
 * Homepage-style header for the before/after example pages. The examples always render light,
 * so this bar uses the homepage's light palette in both themes.
 */
export function CaseHeader() {
  const pathname = usePathname() ?? "";
  const [, side, slug] = pathname.split("/");
  const caseName = slug ? CASES[slug] : undefined;
  const sides = [
    { id: "before", label: "Before" },
    { id: "after", label: "After" },
  ] as const;

  return (
    <header className={styles.header} data-ads-case-header>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/">
          <img src="/brand/peek.svg" width="40" height="40" alt="" />
          <span>Agentic Design System</span>
        </Link>
        <nav className={styles.nav} aria-label="Example">
          {caseName ? <span className={styles.case}>{caseName}</span> : null}
          {slug ? (
            <div className={styles.switch}>
              {sides.map((item) => (
                <Link
                  key={item.id}
                  href={`/${item.id}/${slug}`}
                  aria-current={side === item.id ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          ) : null}
          <Link className={styles.start} href="/#start">Get started</Link>
        </nav>
      </div>
    </header>
  );
}
