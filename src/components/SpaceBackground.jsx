import { useMemo } from "react";

function generateConstellationSVG() {
  const points = [
    [15, 20], [25, 35], [40, 25], [30, 15],
    [70, 60], [80, 70], [85, 55], [75, 50],
    [50, 10], [55, 22], [65, 18], [60, 8],
    [10, 75], [20, 85], [30, 80], [25, 70],
    [60, 40], [68, 48], [76, 38], [68, 32],
  ];
  const links = [
    [0,1],[1,2],[2,3],[3,0],
    [4,5],[5,6],[6,7],[7,4],
    [8,9],[9,10],[10,11],[11,8],
    [12,13],[13,14],[14,15],[15,12],
    [16,17],[17,18],[18,19],[19,16],
  ];
  return links.map(([a, b]) => ({
    x1: `${points[a][0]}%`, y1: `${points[a][1]}%`,
    x2: `${points[b][0]}%`, y2: `${points[b][1]}%`,
  }));
}

export default function SpaceBackground() {
  const stars = useMemo(
    () =>
      Array.from({ length: 100 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 2.5 + 1,
        delay: `${Math.random() * 6}s`,
        duration: `${Math.random() * 3 + 2}s`,
      })),
    []
  );

  const comets = useMemo(
    () =>
      Array.from({ length: 2 }, (_, i) => ({
        id: i,
        top: `${15 + i * 35}%`,
        delay: `${i * 10 + Math.random() * 3}s`,
        duration: `${2 + Math.random()}s`,
      })),
    []
  );

  const constLines = useMemo(() => generateConstellationSVG(), []);

  return (
    <div className="space-bg">
      <div className="stars-layer">
        {stars.map((s) => (
          <div
            key={s.id}
            className="star"
            style={{
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: s.delay,
              animationDuration: s.duration,
            }}
          />
        ))}
      </div>
      <svg className="constellation-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
        {constLines.map((line, i) => (
          <line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            className="constellation-line"
          />
        ))}
      </svg>
      {comets.map((c) => (
        <div
          key={c.id}
          className="comet"
          style={{
            top: c.top,
            animationDelay: c.delay,
            animationDuration: c.duration,
          }}
        />
      ))}
    </div>
  );
}
