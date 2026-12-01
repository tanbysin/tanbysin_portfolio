"use client";

import { useState } from "react";

// ---------- recycle bin ----------
const TRASH = [
  { f: "final_final_v7_REAL.psd", d: "there is always a v8" },
  { f: "merge_conflict.diff", d: "resolved (emotionally)" },
  { f: "comic_sans.ttf", d: "…kept a backup just in case" },
];

export function BinApp() {
  const [items, setItems] = useState(TRASH);
  return (
    <div className="bin">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Why it&apos;s here</th>
          </tr>
        </thead>
        <tbody>
          {items.map((x) => (
            <tr key={x.f}>
              <td>🗋 {x.f}</td>
              <td>{x.d}</td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td colSpan={2} className="empty">
                ✨ squeaky clean ✨
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="bin-actions">
        <button className="btn98" onClick={() => setItems([])} disabled={!items.length}>
          Empty Recycle Bin
        </button>
        <button className="btn98" onClick={() => setItems(TRASH)}>
          Restore all
        </button>
      </div>
    </div>
  );
}
