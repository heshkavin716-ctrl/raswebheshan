'use client';

import { type ReactNode, useState } from 'react';

/** Moves one item of a list to a new place. */
export const move = <T,>(list: T[], from: number, to: number) => {
  if (from === to || to < 0 || to >= list.length) return list;
  const next = [...list];
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next;
};

/** A list the admin can reorder by dragging a row, or with the arrow keys on the handle. */
export function Sortable<T extends { id?: string; key?: string }>({
  items,
  onChange,
  disabled,
  className,
  row,
}: {
  items: T[];
  onChange: (next: T[]) => void;
  disabled?: boolean;
  className?: string;
  row: (item: T, grip: ReactNode, i: number) => ReactNode;
}) {
  const [drag, setDrag] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const idOf = (t: T) => t.id ?? t.key ?? '';
  return (
    <ul className={className ?? 'ad-list'}>
      {items.map((it, i) => (
        <li
          key={idOf(it)}
          className={`ad-li${drag === i ? ' drag' : ''}${over === i && drag !== null && drag !== i ? ' over' : ''}`}
          draggable={!disabled}
          onDragStart={() => setDrag(i)}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(i);
          }}
          onDragEnd={() => {
            setDrag(null);
            setOver(null);
          }}
          onDrop={() => {
            if (drag !== null) onChange(move(items, drag, i));
            setDrag(null);
            setOver(null);
          }}
        >
          {row(
            it,
            <button
              type="button"
              className="ad-grip"
              disabled={disabled}
              aria-label="Move this row. Use the up and down arrow keys."
              onKeyDown={(e) => {
                if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  const to = i + (e.key === 'ArrowUp' ? -1 : 1);
                  onChange(move(items, i, to));
                  requestAnimationFrame(() => (e.currentTarget.closest('ul')?.children[Math.max(0, Math.min(items.length - 1, to))]?.querySelector('.ad-grip') as HTMLElement | null)?.focus());
                }
              }}
            >
              ⋮⋮
            </button>,
            i,
          )}
        </li>
      ))}
    </ul>
  );
}

export function Switch({ on, onChange, label, disabled }: { on: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <span className="ad-sw">
      <input type="checkbox" checked={on} disabled={disabled} onChange={(e) => onChange(e.target.checked)} aria-label={label} />
      <i />
    </span>
  );
}
