const SETS = {
  snow: {
    chars: ["❄︎", "•", "✦", "•", "❄︎", "•"],
    count: 26,
    duration: (index) => 14 + (index % 6) * 2.8,
  },
  hearts: {
    chars: ["♥", "❀", "✿", "♥", "✦"],
    count: 16,
    duration: (index) => 15 + (index % 6) * 2.6,
  },
  stars: {
    chars: ["✦", "✧", "•", "★", "✦"],
    count: 22,
    duration: (index) => 16 + (index % 6) * 3,
  },
};

function flakesFor(set) {
  return Array.from({ length: set.count }, (_, index) => ({
    left: `${(index * 3.9 + 2) % 98}%`,
    char: set.chars[index % set.chars.length],
    size: `${0.45 + (index % 5) * 0.22}rem`,
    delay: `${(index * 1.9) % 18}s`,
    duration: `${set.duration(index)}s`,
    drift: `${(index % 2 === 0 ? 1 : -1) * (18 + (index % 4) * 14)}px`,
  }));
}

export default function FloatingDecor({ kind = "snow" }) {
  const set = SETS[kind] || SETS.snow;
  const name = SETS[kind] ? kind : "snow";

  return (
    <div className={`decor-field decor-field--${name}`} aria-hidden="true">
      {flakesFor(set).map((flake, index) => (
        <span
          key={index}
          className="decor-field__item"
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
