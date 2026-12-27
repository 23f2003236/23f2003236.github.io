// Keep the last complete calendar if GitHub is unreachable or returns partial data.
import { writeFile } from "node:fs/promises";

try {
  const response = await fetch("https://github.com/users/23f2003236/contributions", {
    headers: { "User-Agent": "RohanPortfolio" },
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw new Error(String(response.status));
  const html = await response.text();
  const days = [...html.matchAll(/data-date="([0-9-]+)" id="([^"]+)" data-level="[0-4]"/g)]
    .sort((a, b) => a[1].localeCompare(b[1]));
  const tips = new Map([...html.matchAll(/for="(contribution-day-component-[0-9-]+)"[^>]*>([\d,]+|No) contributions? on/g)]
    .map(([,id,count]) => [id, count === "No" ? 0 : Number(count.replaceAll(",", ""))]));
  if (days.length < 360) throw new Error("Incomplete calendar");
  const start = days[0][1];
  const counts = days.map(([, date, id], i) => {
    const n = tips.get(id);
    if (!Number.isInteger(n) || Date.parse(date) !== Date.parse(start) + i * 86400000)
      throw new Error("Missing date or contribution count");
    return n;
  });
  await writeFile("src/lib/activity.json", JSON.stringify({ start, counts, updatedAt: new Date().toISOString() }) + "\n");
} catch (err) {
  if (process.argv.includes("--strict")) throw err;
  console.warn("Keeping last verified GitHub activity snapshot.", err.message);
}
