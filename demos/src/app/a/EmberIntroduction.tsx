"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { Check, RefreshCw, WifiOff } from "lucide-react";
import sharedStyles from "../DesignPractice.module.css";
import styles from "./EmberIntroduction.module.css";

type Version = "buggy" | "fixed";
type SyncState = "offline" | "reconnecting" | "false-success" | "synced";

export function EmberIntroduction({ asset }: { asset: (path: string) => string }) {
  const [version, setVersion] = useState<Version>("buggy");
  const [sync, setSync] = useState<SyncState>("offline");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const reset = (next: Version) => {
    if (timer.current) clearTimeout(timer.current);
    setVersion(next);
    setSync("offline");
  };

  const retry = (source: "header" | "inline") => {
    if (timer.current) clearTimeout(timer.current);
    if (version === "buggy" && source === "header") {
      setSync("false-success");
      return;
    }
    setSync("reconnecting");
    timer.current = setTimeout(() => setSync("synced"), 850);
  };

  const canceled = sync === "synced";
  const status = sync === "offline" ? "Offline, last updated 9:18 AM"
    : sync === "reconnecting" ? "Reconnecting…"
    : sync === "false-success" ? "Up to date"
    : "Updated just now";

  return (
    <section className={styles.introduction} id="ember" aria-labelledby="ember-title">
      <div className={styles.heading}>
        <img src={asset("/characters/ember-graphite-rose.webp")} alt="" width="512" height="512" loading="lazy" />
        <div>
          <p className={styles.kicker}>A tiny review you can try</p>
          <h2 id="ember-title">Can you catch what Ember caught?</h2>
          <p>Pawprint is offline. Pip’s visit was canceled elsewhere, but this phone still shows the last known schedule.</p>
        </div>
      </div>

      <div className={styles.lab}>
        <div className={styles.switcher} role="group" aria-label="Version to try">
          <button type="button" aria-pressed={version === "buggy"} onClick={() => reset("buggy")}>Buggy version</button>
          <button type="button" aria-pressed={version === "fixed"} onClick={() => reset("fixed")}>Ember’s fix</button>
        </div>

        <div className={styles.phone} data-state={sync}>
          <div className={styles.appHeader}>
            <div><strong>Pawprint</strong><span>Today’s walks</span></div>
            <button type="button" onClick={() => retry("header")} disabled={sync === "reconnecting" || sync === "synced"}>
              <RefreshCw aria-hidden="true" /> Retry sync
            </button>
          </div>
          <div className={styles.syncStatus} role="status" aria-live="polite">
            {sync === "offline" ? <WifiOff aria-hidden="true" /> : sync === "synced" || sync === "false-success" ? <Check aria-hidden="true" /> : <RefreshCw className={styles.spin} aria-hidden="true" />}
            {status}
          </div>
          <div className={styles.visit}>
            <div className={styles.avatar}>P</div>
            <div><strong>Pip</strong><span>12:30 PM, 30 minute walk</span></div>
            <span className={canceled ? styles.canceled : styles.confirmed}>{canceled ? "Canceled" : "Confirmed"}</span>
          </div>
          <div className={styles.offlineNote}>
            <span>{canceled ? "Schedule updated from Pawprint." : "Showing the last known schedule."}</span>
            {!canceled && <button type="button" onClick={() => retry("inline")} disabled={sync === "reconnecting"}>Retry</button>}
          </div>
        </div>

        <aside className={styles.finding} aria-live="polite">
          <span className={styles.findingLabel}>Ember’s read</span>
          {version === "buggy" ? (
            sync === "false-success"
              ? <p><strong>There it is.</strong> The header claims everything is current, but Pip is still confirmed. Try the inline Retry, then compare the fix.</p>
              : <p>Try both Retry controls. Do they tell the same truth about Pip’s visit?</p>
          ) : (
            canceled ? <p><strong>Fixed.</strong> Both Retry controls wait for the schedule, then show Pip’s cancellation.</p>
              : <p>Now either Retry waits for a real response before claiming the schedule is current.</p>
          )}
        </aside>
      </div>
      <p className={`${styles.disclosure} ${sharedStyles.scope ?? ""}`}>Illustrative local simulation. No live app or agent review is running.</p>
    </section>
  );
}
