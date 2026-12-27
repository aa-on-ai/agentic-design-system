"use client";
import { useEffect, useRef, useState } from "react";
import { DesignPractice } from "../DesignPractice";
import { EmberIntroduction as EA } from "../a/EmberIntroduction";
import { EmberIntroduction as EB } from "../b/EmberIntroduction";
import { EmberIntroduction as EC } from "../c/EmberIntroduction";
import { InstallSteps as IA } from "../a/InstallSteps";
import { InstallSteps as IB } from "../b/InstallSteps";
import { InstallSteps as IC } from "../c/InstallSteps";
import css from "./trial.module.css";

const versions = {
  A: { Companion: EA, Setup: IA },
  B: { Companion: EB, Setup: IB },
  C: { Companion: EC, Setup: IC },
  Current: {},
};
type Version = keyof typeof versions;

export function Trial({ initial, section }: { initial: string; section: string }) {
  const [version, select] = useState<Version>(Object.hasOwn(versions, initial) ? initial as Version : "A");
  const [task, choose] = useState(section === "start" ? "start" : "ember");

  const [open, reveal] = useState(false);
  const [reset, restart] = useState(0);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {

    const url = new URL(location.href);
    url.searchParams.set("v",version);
    url.searchParams.set("task",task);
    url.hash = "";
    history.replaceState(null,"",url);
    let cancelled = false;
    document.fonts.ready.then(() => requestAnimationFrame(() => {
      if (cancelled) return;
      const anchor = task === "ember"
        ? document.querySelector("#practice > :last-child")
        : document.querySelector("#start h2");
      if (anchor && bar.current) {
        window.scrollTo({top: scrollY + anchor.getBoundingClientRect().top - bar.current.offsetHeight - 20, behavior:"instant"});
      }
    }));
    return () => { cancelled = true; };
  }, [version,task,reset,open]);

  return <>
    <nav ref={bar} className={css.bar} aria-label="Compare designs">
      <div className={css.row}>
        <div className={css.group}>
          {(["ember","start"] as const).map(t => <button key={t} aria-pressed={task===t} onClick={()=>{choose(t); restart(n=>n+1)}}>{t==="ember"?"Ember":"Setup"}</button>)}
        </div>
        <div className={css.group}>
          {(Object.keys(versions) as Version[]).map(v=><button key={v} aria-pressed={version===v} onClick={()=>{select(v); restart(n=>n+1)}}>{v}</button>)}
        </div>
        <button className={css.key} aria-expanded={open} onClick={()=>reveal(!open)}>{open?"Hide key":"Reveal"}</button>
      </div>
      {open && <p>A: Lean ADS &nbsp; B: No design skill &nbsp; C: Previous ADS</p>}
    </nav>
    <DesignPractice key={version+reset} {...versions[version]} />
  </>;
}
