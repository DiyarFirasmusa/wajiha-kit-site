import { useLayoutEffect, useState, type RefObject } from 'react';

export interface FoundationLine {
  n: number;
  d: string;
}

const PARTS = [1, 2, 3, 4] as const;

/**
 * The dashed lines from each card of the foundation to its place in the project tree: one elbow per card, from
 * the card's edge that faces the tree to the tree's nearest edge at the height of the marked row. Measured from
 * the DOM (`.fd-card.is-N` and `.ft-row[data-n=N]`) and drawn in an SVG over the hub, so they follow any width,
 * language direction and font. No lines on a narrow screen: the cards stack under the tree and the numbers on
 * its rows name them.
 */
export function useFoundationLines(hub: RefObject<HTMLElement | null>): {
  lines: readonly FoundationLine[];
  size: { width: number; height: number };
} {
  const [lines, setLines] = useState<readonly FoundationLine[]>([]);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const root = hub.current;
    if (root === null) {
      return;
    }
    const measure = () => {
      const base = root.getBoundingClientRect();
      const tree = root.querySelector('.ft-tree');
      if (tree === null || window.matchMedia('(max-width: 56.25rem)').matches) {
        setLines([]);
        return;
      }
      const treeBox = tree.getBoundingClientRect();
      const next: FoundationLine[] = [];
      for (const n of PARTS) {
        const card = root.querySelector(`.fd-card.is-${String(n)}`);
        const row = root.querySelector(`.ft-row[data-n="${String(n)}"]`);
        if (card === null || row === null) {
          continue;
        }
        const cardBox = card.getBoundingClientRect();
        const rowBox = row.getBoundingClientRect();
        const cardIsStart = cardBox.left + cardBox.width / 2 < treeBox.left + treeBox.width / 2;
        const fromX = (cardIsStart ? cardBox.right : cardBox.left) - base.left;
        const fromY = cardBox.top + cardBox.height / 2 - base.top;
        const toX = (cardIsStart ? treeBox.left : treeBox.right) - base.left;
        const toY = rowBox.top + rowBox.height / 2 - base.top;
        const midX = (fromX + toX) / 2;
        next.push({
          n,
          d: `M${String(fromX)} ${String(fromY)}H${String(midX)}V${String(toY)}H${String(toX)}`,
        });
      }
      setSize({ width: base.width, height: base.height });
      setLines(next);
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(root);
    if ('fonts' in document) {
      void document.fonts.ready.then(measure);
    }
    return () => watch.disconnect();
  }, [hub]);

  return { lines, size };
}
