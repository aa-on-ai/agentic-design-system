"use client";

import { Check, Copy, ExternalLink, Terminal } from "lucide-react";
import { useState } from "react";
import sharedStyles from "../DesignPractice.module.css";
import styles from "./InstallSteps.module.css";

export const INSTALL_GUIDE_URL = "https://github.com/aa-on-ai/agentic-design-system/blob/main/docs/INSTALL.md#quick-start";

const AGENTS = [
  { id: "claude-code", label: "Claude Code", root: ".claude/skills", restart: "Claude Code" },
  { id: "codex", label: "Codex", root: ".agents/skills", restart: "Codex" },
  { id: "cursor", label: "Cursor", root: ".agents/skills", restart: "Cursor" },
] as const;
type AgentId = (typeof AGENTS)[number]["id"];
type CopyTarget = "install" | "setup" | null;

export function InstallSteps() {
  const [agent, setAgent] = useState<AgentId>("claude-code");
  const [copied, setCopied] = useState<CopyTarget>(null);
  const [message, setMessage] = useState("");
  const selected = AGENTS.find(item => item.id === agent) ?? AGENTS[0];
  const install = `npx skills add aa-on-ai/agentic-design-system --agent ${agent} --copy --yes`;
  const setup = `node ${selected.root}/design-review/scripts/setup-capture.mjs`;

  const copy = async (target: Exclude<CopyTarget, null>, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(target);
      setMessage(`${target === "install" ? "Install" : "Screenshot setup"} command copied for ${selected.label}.`);
    } catch {
      setCopied(null);
      setMessage("Copy was blocked. Select the command and copy it manually.");
    }
  };

  return (
    <div className={styles.install}>
      <section className={styles.step} aria-labelledby="choose-agent">
        <div className={styles.stepNumber}>1</div>
        <fieldset className={styles.picker}>
          <legend id="choose-agent"><strong>Choose your coding agent</strong><span>The commands below stay matched to this choice.</span></legend>
          <div className={styles.options}>
            {AGENTS.map(item => (
              <label key={item.id}>
                <input type="radio" name="ads-agent" value={item.id} checked={agent === item.id} onChange={() => { setAgent(item.id); setCopied(null); setMessage(""); }} />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </section>

      <section className={styles.step} aria-labelledby="install-title">
        <div className={styles.stepNumber}>2</div>
        <div className={styles.stepBody}>
          <h3 id="install-title">Install the skills</h3>
          <p>Run this from your project folder. Requires Node 22.20 or newer.</p>
          <Command value={install} label={`Copy ${selected.label} install command`} copied={copied === "install"} onCopy={() => copy("install", install)} />
        </div>
      </section>

      <section className={styles.step} aria-labelledby="capture-title">
        <div className={styles.stepNumber}>3</div>
        <div className={styles.stepBody}>
          <h3 id="capture-title">Set up screenshots once</h3>
          <p>This adds Playwright and Chromium (about 700 MB), so your agent can check the real page.</p>
          <Command value={setup} label={`Copy ${selected.label} screenshot setup command`} copied={copied === "setup"} onCopy={() => copy("setup", setup)} />
        </div>
      </section>

      <section className={`${styles.step} ${styles.lastStep}`} aria-labelledby="request-title">
        <div className={styles.stepNumber}>4</div>
        <div className={styles.stepBody}>
          <h3 id="request-title">Start a new {selected.restart} session</h3>
          <p>Then ask for one real change. The example request beside this guide is ready to copy.</p>
          <a className={styles.guide} href={INSTALL_GUIDE_URL}>Full install guide and checks <ExternalLink size={15} aria-hidden="true" /></a>
        </div>
      </section>
      <p className={styles.status} role="status" aria-live="polite">{message}</p>
    </div>
  );
}

function Command({ value, label, copied, onCopy }: { value: string; label: string; copied: boolean; onCopy: () => void }) {
  return (
    <div className={styles.command}>
      <Terminal size={17} aria-hidden="true" />
      <code>{value}</code>
      <button className={`${sharedStyles.copy} ${styles.copyButton}`} type="button" onClick={onCopy} aria-label={label} title={label}>
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        <span>{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
