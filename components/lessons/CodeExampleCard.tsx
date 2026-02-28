import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";

type Props = {
  code: string;
};

// Small static syntax highlighter for this lesson example using the approved color palette.
export function CodeExampleCard({ code }: Props) {
  return (
    <section aria-labelledby="code-example" className="edu-card p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="code-example" className="text-lg font-semibold text-text">
            Code Example
          </h2>
          <p className="mt-1 text-sm text-text/70">
            A simple `bool` variable is used to control the LED output.
          </p>
        </div>
        <CopyCodeButton code={code} />
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
        <pre className="text-sm leading-7 text-text">
          <code>
            <span className="text-primary font-semibold">bool</span>{" "}
            <span className="text-text">ledState</span> <span className="text-text">=</span>{" "}
            <span className="text-accent font-semibold">true</span>
            <span className="text-text">;</span>
            {"\n\n"}
            <span className="text-primary font-semibold">void</span>{" "}
            <span className="text-success font-semibold">setup</span>
            <span className="text-text">() {"{"}</span>
            {"\n  "}
            <span className="text-success font-semibold">pinMode</span>
            <span className="text-text">(</span>
            <span className="text-accent">2</span>
            <span className="text-text">, OUTPUT);</span>
            {"\n  "}
            <span className="text-success font-semibold">digitalWrite</span>
            <span className="text-text">(</span>
            <span className="text-accent">2</span>
            <span className="text-text">, ledState);</span>
            {"\n"}
            <span className="text-text">{"}"}</span>
          </code>
        </pre>
      </div>
    </section>
  );
}
