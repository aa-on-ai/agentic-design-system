"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { Check, RefreshCw, RotateCcw, WifiOff } from "lucide-react";
import sharedStyles from "../DesignPractice.module.css";
import styles from "./EmberIntroduction.module.css";

type Version = "buggy" | "fixed";
type SyncState = "offline" | "false-current" | "reconnecting" | "current";

export function EmberIntroduction({ asset }: { asset: (path: string) => string }) {
  const [version, setVersion] = useState<Version>("buggy");
  const [sync, setSync] = useState<SyncState>("offline");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reset = (nextVersion = version) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setVersion(nextVersion);
    setSync("offline");
  };

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const retry = (source: "header" | "inline") => {
    if (timer.current) clearTimeout(timer.current);
    if (version === "buggy" && source === "header") {
      setSync("false-current");
      return;
    }
    setSync("reconnecting");
    timer.current = setTimeout(() => {
      setSync("current");
      timer.current = null;
    }, 1100);
  };

  const synced = sync === "current";
  const falseCurrent = sync === "false-current";
  const reconnecting = sync === "reconnecting";
  const status = reconnecting ? "Reconnecting…" : synced || falseCurrent ? "Up to date" : "Offline, last known visits";

  return (
    <section className={styles.introduction} id="ember" aria-labelledby="ember-title">
      <div className={styles.heading}>
        <img src={asset("/characters/ember-graphite-rose.webp")} alt="" width="512" height="512" loading="lazy" />
        <div>
          <p className={styles.eyebrow}>Try Ember’s catch</p>
          <h3 id="ember-title">Two retries. One dangerous shortcut.</h3>
          <p>Use Pawprint while it is offline. Pip’s visit was canceled elsewhere, but this screen only has yesterday’s schedule.</p>
        </div>
      </div>

      <div className={styles.versionPicker} role="group" aria-label="Simulation version">
        <button type="button" aria-pressed={version === "buggy"} onClick={() => reset("buggy")}>Buggy version</button>
        <button type="button" aria-pressed={version === "fixed"} onClick={() => reset("fixed")}>Fixed version</button>
      </div>

      <div className={styles.workbench}>
        <div className={styles.phone} data-state={sync}>
          <header className={styles.appHeader}>
            <div>
              <strong>Pawprint</strong>
              <span className={styles.syncStatus}><WifiOff size={13} aria-hidden="true" />{status}</span>
            </div>
            <button type="button" onClick={() => retry("header")} disabled={reconnecting}>
              <RefreshCw size={15} className={reconnecting ? styles.spinning : undefined} aria-hidden="true" />
              Retry sync
            </button>
          </header>
          <main className={styles.appBody}>
            <div className={styles.day}><span>Today</span><span>2 visits</span></div>
            <article className={styles.visit}>
              <span className={styles.avatar}>M</span>
              <div><strong>Mochi</strong><span>10:00 AM, 30 min walk</span></div>
              <span className={styles.confirmed}>Confirmed</span>
            </article>
            <article className={`${styles.visit} ${synced ? styles.cancelled : ""}`}>
              <span className={styles.avatar}>P</span>
              <div><strong>Pip</strong><span>2:30 PM, 30 min walk</span></div>
              <span className={synced ? styles.cancelledLabel : styles.confirmed}>{synced ? "Canceled" : "Confirmed"}</span>
            </article>
            {!synced && (
              <div className={styles.offlineNotice}>
                <div><WifiOff size={16} aria-hidden="true" /><span><strong>Showing saved visits</strong><small>Reconnect to check for changes.</small></span></div>
                <button type="button" onClick={() => retry("inline")} disabled={reconnecting}>
                  {reconnecting ? "Reconnecting…" : "Retry"}
                </button>
              </div>
            )}
            {synced && <div className={styles.updated}><Check size={16} aria-hidden="true" />Schedule updated. Pip’s canceled visit is no longer confirmed.</div>}
          </main>
        </div>

        <div className={styles.readout} aria-live="polite" aria-atomic="true">
          <p className={styles.readoutLabel}>What the evidence says</p>
          {sync === "offline" && <><strong>Try either Retry control.</strong><p>Both look like they promise the same thing.</p></>}
          {falseCurrent && <><strong>The header claimed success too soon.</strong><p>“Up to date” appeared without reconnecting, and Pip still looks confirmed. That is the mistake Ember catches.</p></>}
          {reconnecting && <><strong>Now the interface is honest.</strong><p>It keeps the uncertain schedule visible while it reconnects.</p></>}
          {synced && <><strong>The actual schedule arrived.</strong><p>Pip is canceled. In the fix, both Retry controls follow this same path.</p></>}
          {sync !== "offline" && <button className={`${sharedStyles.copy} ${styles.reset}`} type="button" onClick={() => reset()}><RotateCcw size={15} aria-hidden="true" />Reset simulation</button>}
        </div>
      </div>
      <p className={styles.disclaimer}>Illustrative local simulation. No live agent review or account data.</p>
    </section>
  );
}
