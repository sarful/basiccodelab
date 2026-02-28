type Props = {
  points: string[];
};

export function CodeExplanationPanel({ points }: Props) {
  return (
    <section
      aria-labelledby="code-explanation"
      className="edu-card rounded-2xl border-accent bg-accent/10 p-6"
    >
      <h2 id="code-explanation" className="text-lg font-semibold text-text">
        Code Explanation (Step-by-Step)
      </h2>
      <ul className="mt-4 space-y-3">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-3 text-sm leading-6 text-text/85">
            <span className="mt-2 h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
