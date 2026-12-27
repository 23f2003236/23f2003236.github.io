"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/data";
import { start, counts, updatedAt } from "@/lib/activity.json";

const dates = counts.map((_, i) => new Date(Date.parse(start) + i * 86400000));
const format = new Intl.DateTimeFormat("en-GB", { day:"numeric", month:"short", year:"numeric", timeZone:"UTC" });
const month = new Intl.DateTimeFormat("en-GB", {month:"short",timeZone:"UTC"});
const syncTime = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata",
}).format(new Date(updatedAt));
const offset = dates[0].getUTCDay();
const weeks = Math.ceil((counts.length + offset) / 7);
const total = counts.reduce((sum, n) => sum+n, 0);
const best = counts.indexOf(Math.max(...counts));
const describe = (i: number) => format.format(dates[i]) + " · " + counts[i] + (counts[i] === 1 ? " contribution" : " contributions");

export function Activity() {
  const [day, setDay] = useState(best);
  return (
    <section className="activity wrap" aria-label="GitHub activity">
      <div className="activity-title">
        <h3>GitHub activity</h3>
        <a className="inline-link" href={site.links.github} target="_blank" rel="noreferrer">@23f2003236 <ArrowUpRight /></a>
      </div>
      <p><strong>{total.toLocaleString("en-US")}</strong> contributions · {format.format(dates[0])} – {format.format(dates[dates.length-1])}</p>
      <div className="calendar-scroll">
        <div className="calendar" style={{gridTemplateColumns: "repeat(" + weeks + ", 1fr)"}}>
          {dates.map((date,i) => date.getUTCDate() === 1 && i < dates.length-14 && (
            <span key={i} style={{gridColumn: Math.floor((i+offset)/7)+1, gridRow:1}}>{month.format(date)}</span>
          ))}
          {counts.map((n, i) => (
            <button key={i} type="button" aria-label={describe(i)} title={describe(i)}
              data-level={n === 0 ? 0 : n < 3 ? 1 : n < 7 ? 2 : n < 13 ? 3 : 4}
              style={{gridColumn: Math.floor((i+offset)/7)+1, gridRow:2+(i+offset)%7}}
              tabIndex={day === i ? 0 : -1} aria-pressed={day === i}
              onFocus={() => setDay(i)} onPointerEnter={() => setDay(i)} onClick={() => setDay(i)}
              onKeyDown={event => {
                const step = new Map([["ArrowLeft",-7],["ArrowRight",7],["ArrowUp",-1],["ArrowDown",1]]).get(event.key);
                if (!step) return;
                event.preventDefault();
                event.currentTarget.parentElement?.querySelectorAll("button")[i+step]?.focus();
              }} />
          ))}
        </div>
      </div>
      <div className="calendar-info">
        <span>{describe(day)}</span>
        <span>Less {[0,1,2,3,4].map(i => <i key={i} data-level={i} />)} More</span>
      </div>
      <time dateTime={updatedAt}>Last synced {syncTime} IST</time>
    </section>
  );
}
