"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { Check, RotateCcw, WifiOff } from "lucide-react";
import styles from "./EmberIntroduction.module.css";

type Version = "buggy" | "fixed";
type SyncState = "offline" | "reconnecting" | "synced";

export function EmberIntroduction({ asset }: { asset: (path: string) => string }) {
  const [version, setVersion] = useState<Version>("buggy");
  const [sync, setSync] = useState<SyncState>("offline");
  const [falseSuccess, setFalseSuccess] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const reset = (next: Version = version) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setVersion(next);
    setSync("offline");
    setFalseSuccess(false);
  };

  const reconnect = () => {
    if (timer.current) clearTimeout(timer.current);
    setFalseSuccess(false);
    setSync("reconnecting");
    timer.current = setTimeout(() => {
      setSync("synced");
      timer.current = null;
    }, 900);
  };

  const retry = (source: "header" | "inline") => {
    if (sync === "reconnecting") return;
    if (version === "buggy" && source === "header") {
      setFalseSuccess(true);
      setSync("offline");
      return;
    }
    reconnect();
  };

  const status = sync === "reconnecting" ? "Reconnecting" : sync === "synced" || falseSuccess ? "Up to date" : "Offline";
  const corrected = sync === "synced";

  return (
    <section className={styles.introduction} id="ember" aria-labelledby="ember-title">
      <div className={styles.heading}>
        <img src={asset("/characters/ember-graphite-rose.webp")} alt="" width="512" height="512" loading="lazy" />
        <div>
          <p className={styles.eyebrow}>Ember’s evidence check</p>
          <h3 id="ember-title">Can you catch the sync mistake?</h3>
          <p>Try both retry buttons in Pawprint. Ember checks whether the interface and the actual schedule agree.</p>
        </div>
      </div>

      <div className={styles.versionPicker} aria-label="Simulation version">
        <button type="button" aria-pressed={version === "buggy"} onClick={() => reset("buggy")}>Buggy version</button>
        <button type="button" aria-pressed={version === "fixed"} onClick={() => reset("fixed")}>Fixed version</button>
      </div>

      <div className={styles.workbench}>
        <div className={styles.phone} aria-label={`${version} Pawprint sync simulation`}>
          <header className={styles.appHeader}>
            <div><strong>Pawprint</strong><span>Pip’s visits</span></div>
            <button type="button" onClick={() => retry("header")} disabled={sync === "reconnecting"}>
              Retry sync
            </button>
          </header>
          <div className={styles.syncBar} data-state={status.toLowerCase().replaceAll(" ", "-")}>
            {status === "Offline" ? <WifiOff aria-hidden="true" /> : status === "Up to date" ? <Check aria-hidden="true" /> : <span className={styles.spinner} aria-hidden="true" />}
            <span>{status}</span>
          </div>
          <div className={styles.schedule} aria-busy={sync === "reconnecting"}>
            <p className={styles.day}>Today</p>
            <div className={styles.visit}>
              <div><strong>Afternoon walk</strong><span>4:00 PM with Pip</span></div>
              <span className={corrected ? styles.cancelled : styles.confirmed}>{corrected ? "Canceled" : "Confirmed"}</span>
            </div>
            {!corrected && (
              <div className={styles.offlineNotice}>
                <p>Showing the last known schedule.</p>
                <button type="button" onClick={() => retry("inline")} disabled={sync === "reconnecting"}>
                  {sync === "reconnecting" ? "Reconnecting…" : "Retry"}
                </button>
              </div>
            )}
            {corrected && <p className={styles.update}><Check aria-hidden="true" />Pip’s canceled visit is now shown.</p>}
          </div>
        </div>

        <aside className={styles.review} aria-live="polite" aria-atomic="true">
          <p className={styles.reviewLabel}>Ember notices</p>
          {falseSuccess ? (
            <><strong>The header says “Up to date,” but Pip is still confirmed.</strong><p>That is the bug. The control claimed success before the schedule was checked.</p></>
          ) : sync === "reconnecting" ? (
            <><strong>Pawprint is checking the actual schedule.</strong><p>Both the status and action now agree that the result is still pending.</p></>
          ) : corrected ? (
            <><strong>The evidence matches.</strong><p>The status waits for the check, then Pip’s cancellation appears.</p></>
          ) : (
            <><strong>{version === "buggy" ? "Start with the header Retry sync button." : "In the fix, either retry button follows the same path."}</strong><p>The real question is not whether a button responds. It is whether every nearby signal tells the truth.</p></>
          )}
          <button className={styles.reset} type="button" onClick={() => reset()}><RotateCcw aria-hidden="true" />Reset simulation</button>
        </aside>
      </div>
      <p className={styles.disclaimer}>Illustrative local simulation. No live agent review or Pawprint data is used.</p>
    </section>
  );
}
