"use client";

import { Check, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";
import sharedStyles from "../DesignPractice.module.css";
import styles from "./InstallSteps.module.css";

export const INSTALL_GUIDE_URL = "https://github.com/aa-on-ai/agentic-design-system/blob/main/docs/INSTALL.md#quick-start";
const AGENTS = [
  { id: "claude-code", label: "Claude Code", root: ".claude/skills" },
  { id: "codex", label: "Codex", root: ".agents/skills" },
  { id: "cursor", label: "Cursor", root: ".agents/skills" },
] as const;
type AgentId = (typeof AGENTS)[number]["id"];

export function InstallSteps() {
  const [agent, setAgent] = useState<AgentId>("claude-code");
  const [copied, setCopied] = useState<"install" | "setup" | "error" | "">("");
  const selected = AGENTS.find(item => item.id === agent)!;
  const install = `npx skills add aa-on-ai/agentic-design-system --agent ${agent} --copy --yes`;
  const setup = `node ${selected.root}/design-review/scripts/setup-capture.mjs`;

  const copy = async (value: string, kind: "install" | "setup") => {
    try { await navigator.clipboard.writeText(value); setCopied(kind); }
    catch { setCopied("error"); }
  };

  return (
    <div className={styles.install}>
      <fieldset className={styles.picker}>
        <legend><span>1</span> Choose your coding agent</legend>
        <div className={styles.options}>
          {AGENTS.map(item => <label key={item.id}>
            <input type="radio" name="ads-agent" value={item.id} checked={agent === item.id}
              onChange={() => { setAgent(item.id); setCopied(""); }} />
            <span>{item.label}</span>
          </label>)}
        </div>
      </fieldset>

      <section className={styles.step} aria-labelledby="install-step-title">
        <h3 id="install-step-title"><span>2</span> Install for {selected.label}</h3>
        <p>From your project folder, Node 22.20+</p>
        <div className={styles.command}><code>{install}</code>
          <button type="button" className={sharedStyles.copy} onClick={() => copy(install, "install")}>
            {copied === "install" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {copied === "install" ? "Copied for " + selected.label : "Copy install command"}
          </button>
        </div>
      </section>

      <section className={styles.step} aria-labelledby="setup-step-title">
        <h3 id="setup-step-title"><span>3</span> Set up screenshots once</h3>
        <p>This adds Playwright and Chromium (about 700 MB).</p>
        <div className={styles.command}><code>{setup}</code>
          <button type="button" className={sharedStyles.copy} onClick={() => copy(setup, "setup")}>
            {copied === "setup" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {copied === "setup" ? "Setup command copied" : "Copy setup command"}
          </button>
        </div>
      </section>

      <div className={styles.finish}>
        <strong>Then start a new {selected.label} session.</strong>
        <span>Ask for one real change. The example request is beside this guide on desktop and just below it on phone.</span>
        <a href="#example-request">Go to the example request</a>
      </div>
      <p className={styles.status} role="status" aria-live="polite">{copied === "error" ? "Copy was blocked. Select the command text and copy it manually." : copied ? `The ${copied} command for ${selected.label} is on your clipboard.` : ""}</p>
      <a className={styles.guide} href={INSTALL_GUIDE_URL}>Full install guide and checks <ExternalLink aria-hidden="true" /></a>
    </div>
  );
}
