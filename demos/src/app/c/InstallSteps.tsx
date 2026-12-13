"use client";

import { Fragment, useState } from "react";
import { Check, ChevronRight, Copy, ExternalLink } from "lucide-react";
import shared from "../DesignPractice.module.css";
import styles from "./InstallSteps.module.css";

export const INSTALL_GUIDE_URL = "https://github.com/aa-on-ai/agentic-design-system/blob/main/docs/INSTALL.md#quick-start";

const AGENTS = [
  { id: "claude-code", label: "Claude Code" },
  { id: "codex", label: "Codex" },
  { id: "cursor", label: "Cursor" },
] as const;
type AgentId = (typeof AGENTS)[number]["id"];
const commandFor = (agent: AgentId) => `npx skills add aa-on-ai/agentic-design-system --agent ${agent} --copy --yes`;
const skillsRoot = (agent: AgentId) => agent === "claude-code" ? ".claude/skills" : ".agents/skills";
const setupCommandFor = (agent: AgentId) => `node ${skillsRoot(agent)}/design-review/scripts/setup-capture.mjs`;

function Command({ value }: { value: string }) {
  return <code>{value.split("/").map((part, index) => <Fragment key={`${part}-${index}`}>{index ? <><span>/</span><wbr /></> : null}<span className={styles.token}>{part}</span></Fragment>)}</code>;
}

export function InstallSteps() {
  const [agent, setAgent] = useState<AgentId>("claude-code");
  const [copied, setCopied] = useState<"install" | "request" | "">("");
  const [message, setMessage] = useState("");
  const agentLabel = AGENTS.find(item => item.id === agent)!.label;

  const copy = async (kind: "install" | "request") => {
    const value = kind === "install" ? commandFor(agent) : document.getElementById("example-request")?.textContent?.trim();
    if (!value) { setMessage("The example request is unavailable on this page."); return; }
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      setMessage(kind === "install" ? `${agentLabel} command copied. Run it from your project folder.` : "Example request copied. Paste it into your new session.");
    } catch {
      setCopied("");
      setMessage("Copy was blocked. Select the text and use your device’s Copy action.");
    }
  };

  return (
    <div className={`${shared.install} ${styles.install}`}>
      <div className={styles.progress} aria-label="Three steps to a first request">
        <span><b>1</b> Choose</span><ChevronRight aria-hidden="true" /><span><b>2</b> Install</span><ChevronRight aria-hidden="true" /><span><b>3</b> Ask</span>
      </div>

      <fieldset className={styles.picker}>
        <legend><span>1</span>Choose your coding agent</legend>
        <div className={styles.options}>
          {AGENTS.map(item => <label key={item.id}><input type="radio" name="ads-agent" value={item.id} checked={agent === item.id} onChange={() => { setAgent(item.id); setCopied(""); setMessage(""); }} /><span>{item.label}</span></label>)}
        </div>
      </fieldset>

      <section className={styles.step} aria-labelledby="install-step-title">
        <h3 id="install-step-title"><span>2</span>Copy the command for {agentLabel}</h3>
        <div className={styles.command}><Command value={commandFor(agent)} /><button type="button" onClick={() => copy("install")}><>{copied === "install" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}</>{copied === "install" ? "Copied" : "Copy install command"}</button></div>
        <p>Run it from your project folder with Node 22.20 or newer. Then start a new {agentLabel} session.</p>
      </section>

      <section className={styles.step} aria-labelledby="ask-step-title">
        <h3 id="ask-step-title"><span>3</span>Send your first request</h3>
        <p>The example request is already on this page. Copy it here without hunting for it.</p>
        <button className={styles.requestButton} type="button" onClick={() => copy("request")}>{copied === "request" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}{copied === "request" ? "Request copied" : "Copy example request"}</button>
      </section>

      <p className={styles.status} role="status" aria-live="polite">{message}</p>

      <details className={styles.setup}>
        <summary>Set up browser checks before your first visual review</summary>
        <p>Run this once. It adds Playwright and a Chromium browser, about 700 MB.</p>
        <Command value={setupCommandFor(agent)} />
      </details>
      <a className={styles.guide} href={INSTALL_GUIDE_URL}>Full install guide and checks <ExternalLink aria-hidden="true" /></a>
    </div>
  );
}
