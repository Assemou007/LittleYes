const BOKEH = [
  {
    left: "6%",
    top: "16%",
    size: "260px",
    color: "rgba(232, 141, 144, 0.18)",
    delay: "0s",
    duration: "13s",
  },
  {
    left: "78%",
    top: "8%",
    size: "300px",
    color: "rgba(230, 194, 131, 0.14)",
    delay: "2s",
    duration: "16s",
  },
  {
    left: "70%",
    top: "58%",
    size: "240px",
    color: "rgba(217, 107, 115, 0.16)",
    delay: "4s",
    duration: "15s",
  },
  {
    left: "12%",
    top: "64%",
    size: "280px",
    color: "rgba(230, 194, 131, 0.10)",
    delay: "1s",
    duration: "18s",
  },
  {
    left: "42%",
    top: "34%",
    size: "180px",
    color: "rgba(255, 214, 196, 0.08)",
    delay: "3s",
    duration: "12s",
  },
  {
    left: "88%",
    top: "82%",
    size: "200px",
    color: "rgba(232, 141, 144, 0.12)",
    delay: "5s",
    duration: "17s",
  },
];

export default function Background() {
  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient__glow ambient__glow--a" />
      <div className="ambient__glow ambient__glow--b" />
      <div className="ambient__glow ambient__glow--c" />
      <div className="ambient__bokeh">
        {BOKEH.map((dot, index) => (
          <span
            key={index}
            className="ambient__dot"
            style={{
              left: dot.left,
              top: dot.top,
              width: dot.size,
              height: dot.size,
              background: dot.color,
              animationDelay: dot.delay,
              animationDuration: dot.duration,
            }}
          />
        ))}
      </div>
      <div className="ambient__grain" />
    </div>
  );
}
