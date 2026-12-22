const CHARS = ["❄︎", "•", "✦", "•", "❄︎", "•"];

const FLAKES = Array.from({ length: 26 }, (_, index) => ({
  left: `${(index * 3.9 + 2) % 98}%`,
  char: CHARS[index % CHARS.length],
  size: `${0.45 + (index % 5) * 0.22}rem`,
  delay: `${(index * 1.9) % 18}s`,
  duration: `${14 + (index % 6) * 2.8}s`,
  drift: `${(index % 2 === 0 ? 1 : -1) * (18 + (index % 4) * 14)}px`,
}));

export default function Snowfall() {
  return (
    <div className="snow-field" aria-hidden="true">
      {FLAKES.map((flake, index) => (
        <span
          key={index}
          className="snow-field__item"
          style={{
            left: flake.left,
            fontSize: flake.size,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            "--drift": flake.drift,
          }}
        >
          {flake.char}
        </span>
      ))}
    </div>
  );
}
