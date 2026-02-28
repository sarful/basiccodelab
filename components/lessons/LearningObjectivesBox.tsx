type Props = {
  objectives: string[];
};

export function LearningObjectivesBox({ objectives }: Props) {
  return (
    <section
      aria-labelledby="learning-objectives"
      className="edu-card rounded-2xl border-primary/20 bg-primary/10 p-6"
    >
      <h2 id="learning-objectives" className="text-lg font-semibold text-text">
        Learning Objectives
      </h2>
      <ul className="mt-4 space-y-3">
        {objectives.map((objective) => (
          <li key={objective} className="flex items-start gap-3 text-sm leading-6 text-text/80">
            <span className="mt-2 h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            <span>{objective}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
