import { useMemo } from "react";

function generatePattern(seed, size) {
  const cells = [];
  const data = seed.replace(/-/g, "").split("").map((c) => c.charCodeAt(0));
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const idx = row * size + col;
      const val = data[idx % data.length] || row + col;
      cells.push(val % 2 === 0);
    }
  }
  return cells;
}

export default function QrCode({ id, type }) {
  const size = 11;
  const cells = useMemo(() => generatePattern(id, size), [id]);
  const cellSize = 100 / size;
  const color = type === "vip" ? "#c084fc" : "#34d399";

  return (
    <svg viewBox={`0 0 100 100`} width="70" height="70">
      <rect width="100" height="100" fill="white" rx="4" />
      {cells.map((filled, i) => {
        if (!filled) return null;
        const row = Math.floor(i / size);
        const col = i % size;
        return (
          <rect
            key={i}
            x={col * cellSize}
            y={row * cellSize}
            width={cellSize}
            height={cellSize}
            fill={color}
          />
        );
      })}
    </svg>
  );
}
