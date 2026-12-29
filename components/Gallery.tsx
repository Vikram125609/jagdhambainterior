"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/projects";

const ratio = (p: Photo) => p.width / p.height;

/** Groups photos into full-width rows, keeping their order and never cropping. */
function toRows(photos: Photo[]) {
  const rows: number[][] = [];
  let row: number[] = [];
  let sum = 0;
  photos.forEach((p, i) => {
    // The first landscape photo gets a row of its own.
    if (i === 0 && ratio(p) >= 1.2) return void rows.push([0]);
    row.push(i);
    sum += ratio(p);
    if (sum >= 2) {
      rows.push(row);
      row = [];
      sum = 0;
    }
  });
  if (row.length) {
    if (sum < 1.2 && rows.length > 1) rows[rows.length - 1].push(...row);
    else rows.push(row);
  }
  return rows;
}

export default function Gallery({ photos, title }: { photos: Photo[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  const step = useCallback(
    (by: number) => setOpen((i) => (i === null ? i : (i + by + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (open !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  const current = open === null ? null : photos[open];

  return (
    <>
      <div className="gallery">
        {toRows(photos).map((row) => {
          const total = row.reduce((s, i) => s + ratio(photos[i]), 0);
          return (
            <div className="row" key={row[0]} style={total < 1.2 ? { maxWidth: 640 } : undefined}>
              {row.map((i) => {
                const p = photos[i];
                return (
                  <button
                    key={p.src}
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label={`Open photo ${i + 1} of ${photos.length}`}
                    style={{ flex: `${ratio(p)} 1 0`, aspectRatio: `${p.width} / ${p.height}` }}
                  >
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes={`(max-width: 640px) 100vw, ${Math.ceil((ratio(p) / total) * 100)}vw`}
                    />
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>

      <dialog
        ref={dialog}
        className="viewer"
        aria-label={`${title} photos`}
        onClose={() => setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const moved = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
        }}
      >
        {current && (
          <>
            <div className="viewer-photo">
              <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" />
            </div>
            <div className="viewer-bar">
              <span aria-live="polite">{open! + 1} of {photos.length}</span>
              {photos.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)}>Previous</button>
                  <button type="button" onClick={() => step(1)}>Next</button>
                </>
              )}
              <button type="button" onClick={() => dialog.current?.close()}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
