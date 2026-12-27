"use client";

/* Native images support the standalone homepage export. */
/* eslint-disable @next/next/no-img-element */
import { useRef, useState, useSyncExternalStore } from "react";
import { Sun, Moon, Copy, Github, MessageSquareText, Plug, ArrowRight } from "lucide-react";
import { EmberIntroduction } from "./EmberIntroduction";
import { InstallSteps } from "./InstallSteps";
import styles from "./DesignPractice.module.css";

function subscribeTheme(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const readTheme = () => document.documentElement.dataset.theme === "dark" ? "dark" : "light";
const serverTheme = () => "light";
const localAsset = (path: string) => path;

export function DesignPractice({ asset = localAsset }: { asset?: (path: string) => string }) {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, serverTheme);
  const [copyStatus, setCopyStatus] = useState("");
  const requestRef = useRef<HTMLQuoteElement>(null);
  const toggleTheme = () => {
    const next = readTheme() === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    document.cookie = `ads-theme=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
  };
  const copyRequest = async () => {
    const request = requestRef.current;
    if (!request) return;
    // Permission prompts may leave writeText pending. Manual copying stays available.
    const range = document.createRange();
    range.selectNodeContents(request);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    setCopyStatus("Request selected. Use your device’s Copy action.");
    try {
      await navigator.clipboard.writeText(request.textContent || "");
      setCopyStatus("Copied. Paste this into your coding agent.");
    } catch {
      // The selected request and manual-copy feedback remain usable.
    }
  };
  return <div className={styles.homepage} data-ads-homepage>
<a className={styles["skip"]} href="#main">Skip to content</a>
<header className={styles["header"] + " " + styles["wrap"]}><a className={styles["brand"]} href="#top"><img className={styles["brand-mark-light"]} src={asset("/brand/peek.svg")} width="44" height="44" alt="" /><img className={styles["brand-mark-dark"]} src={asset("/brand/peek-dark.svg")} width="44" height="44" alt="" /><span>Agentic Design System</span></a><nav aria-label="Main navigation"><a href="#practice">The practice</a><a href="#start">Get started</a><button className={styles["theme"]} type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>{theme === "light" ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}</button></nav></header>
<main id="main" tabIndex={-1}>
<section className={styles["hero"] + " " + styles["wrap"]} id="top" aria-labelledby="hero-title">
<div className={styles["hero-spread"]}><div className={styles["hero-copy"]}>
<h1 id="hero-title">Your agent.<br />Your product.<br /><span>A design practice.</span></h1>
<p className={styles["deck"]}>Make the next screen feel like it belongs.</p>
<p className={styles["about"]}>ADS gives your coding agent a way to work with your components, refine the details, and bring back a working interface. In your own repository.</p>
<a className={styles["primary"]} href="#start">Add ADS to your project <svg className={styles["arrow"]} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></a>
<p className={styles["helper"]}>A skill pack for the coding agent you already use.</p>
<a className={styles["mcp-link"]} href="https://github.com/aa-on-ai/agentic-design-system/blob/main/packages/ads-mcp/README.md#client-configuration">Connect via MCP <Plug size={18} strokeWidth={1.75} aria-hidden="true" /></a>
</div><figure className={styles["art"]}><img src={asset("/hero/graphite-rose-atelier.webp")} width="1536" height="864" alt="Three rose-hooded Ember companions measure, arrange and review interface components at a graphite workbench." /><figcaption>Your project is the starting point. Not a blank canvas.</figcaption></figure></div>
</section>
<section className={styles["why"] + " " + styles["wrap"]} id="practice" aria-labelledby="practice-title">
<div className={styles["practice-copy"]}><div><h2 id="practice-title">Good work deserves<br />a second look.</h2></div><p className={styles["practice-intro"]}>Your agent builds. Ember is an evidence-reading companion who helps you read what came back, without making the taste call for you. You decide what’s worth keeping.</p></div>
<ol className={styles["principles"]}><li><strong>Start with who it’s for.</strong><span>Name the user’s job first, then build from your existing product, not a new template.</span></li><li><strong>Work through the details.</strong><span>Check the real interaction, not just the screenshot.</span></li><li><strong>Be clear about the gaps.</strong><span>Separate what was checked from what still needs your judgment.</span></li></ol>
<EmberIntroduction asset={asset} />
</section>
<section className={styles["tested"] + " " + styles["wrap"]} id="tested" aria-labelledby="tested-title">
<div className={styles["tested-lead"]}><h2 id="tested-title">Models got better.<br />So I changed how I use this.</h2><p>In early 2026, coding agents skipped the basics, like empty and error states. I wrote ADS to fix that, and in my first small test it scored higher on all three briefs.</p><p>I kept updating it as new models came out. In December I tested it again, blind, with a current model. This time it was about even.</p><p>So I stopped keeping it on by default. I call it when I want it, like for a design review.</p></div>
<div className={styles["tested-side"]}><p className={styles["tested-figure"]}><strong>54%</strong><span>of blind votes went to the ADS version, across 288 builds. That’s too close to call, and each ADS build cost about 36% more.</span></p><p className={styles["tested-note"]}>The judges were AI models. No person has judged these pages yet.</p><h3>Other design skills worth a look</h3><ul><li><a href="https://github.com/emilkowalski/skills">Emil Kowalski’s skills</a><span>Motion and interaction</span></li><li><a href="https://github.com/anthropics/skills/tree/main/skills/frontend-design">Anthropic’s frontend-design</a><span>A distinct look</span></li><li><a href="https://github.com/jakubkrehel/make-interfaces-feel-better">make-interfaces-feel-better</a><span>Small details</span></li><li><a href="https://github.com/vercel-labs/web-interface-guidelines">Vercel’s interface guidelines</a><span>Forms, focus and touch</span></li></ul></div>
</section>
<section className={styles["start"] + " " + styles["wrap"]} id="start" aria-labelledby="start-title"><div className={styles["start-panel"]}><div className={styles["start-copy"]}><h2 id="start-title">Bring one screen.<br />Start there.</h2><p className={styles["intro"]}>Pick your agent, run one command, then ask for a change you can actually use.</p><InstallSteps /><div className={styles["mcp-setup"]}><h3>Connect via MCP</h3><p>Give your agent tools to render interfaces, evaluate results, and trace design evidence.</p><a className={styles["mcp-link"]} href="https://github.com/aa-on-ai/agentic-design-system/blob/main/packages/ads-mcp/README.md#client-configuration">Set up the MCP server <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" /></a></div></div><div><div className={styles["request"]}><p className={styles["request-label"]}><MessageSquareText aria-hidden="true" />An example request</p><blockquote ref={requestRef} id="example-request">Use the agentic-design-system skill. Our account settings page is for small-business owners who need to update billing and add teammates without calling support. Make saving and validation clear for them. Keep our components and visual identity, and show me the working result on desktop and mobile.</blockquote><div className={styles["request-actions"]}><button className={styles["copy"]} type="button" onClick={copyRequest}><Copy aria-hidden="true" />Copy example request</button><p className={styles["copy-state"]} role="status" aria-live="polite">{copyStatus}</p></div></div><p className={styles["scope"]}>The skills guide the work. Your agent runs it. You keep the final say.</p></div></div></section>
</main><footer className={styles["footer"] + " " + styles["wrap"]}><p className={styles["footer-copyright"]}>© ADS 2026</p><div className={styles["footer-links"]}><a className={styles["github-link"]} href="https://github.com/aa-on-ai/agentic-design-system" aria-label="Agentic Design System source on GitHub"><Github aria-hidden="true" /></a></div><p className={styles["footer-credit"]}>made with 🖤 by <a href="https://www.aarontho.com/">Aaron Thomas</a></p></footer>
  </div>;
}
