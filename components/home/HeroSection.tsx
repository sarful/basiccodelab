import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";

export function HeroSection() {
  return (
    <section className="edu-card px-6 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
          Beginner-Friendly ESP32 Learning
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-text sm:text-4xl lg:text-5xl">
          ESP32 Interactive Learning Platform
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-text/70 sm:text-lg">
          Learn ESP32 and Arduino concepts step by step with clear lesson pages,
          simulator-ready examples, and a calm interface designed for beginners.
        </p>
        <div className="mt-8 flex justify-center">
          <PrimaryLinkButton href="/lessons">Start Learning</PrimaryLinkButton>
        </div>
      </div>
    </section>
  );
}
