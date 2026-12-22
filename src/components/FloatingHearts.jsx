const CHARS = ["♥", "❀", "✿", "♥", "✦"];

const PETALS = Array.from({ length: 16 }, (_, index) => ({
  left: `${(index * 6.3 + 3) % 98}%`,
  char: CHARS[index % CHARS.length],
  size: `${0.7 + (index % 5) * 0.24}rem`,
  delay: `${(index * 1.7) % 16}s`,
  duration: `${15 + (index % 6) * 2.6}s`,
  drift: `${(index % 2 === 0 ? 1 : -1) * (20 + (index % 4) * 14)}px`,
  opacity: 0.16 + (index % 4) * 0.07,
}));

export default function FloatingHearts() {
  return (
    <div className="hearts-field" aria-hidden="true">
      {PETALS.map((petal, index) => (
        <span
          key={index}
          className="hearts-field__item"
          style={{
            left: petal.left,
            fontSize: petal.size,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            opacity: petal.opacity,
            "--drift": petal.drift,
          }}
        >
          {petal.char}
        </span>
      ))}
    </div>
  );
}
