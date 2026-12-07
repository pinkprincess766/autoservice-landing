import { steps } from "../data/content.ts";

export function HowItWorks() {
  return (
    <section id="kak" className="scroll-mt-6 border-b border-line" aria-labelledby="kak-title">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.16em] text-brass uppercase">Три шага</p>
          <h2 id="kak-title" className="mt-3 font-serif text-3xl leading-tight text-paper md:text-4xl">
            Как проходит запись
          </h2>
        </div>
        <ol className="mt-10 grid list-none gap-4 p-0 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.n} className="rounded-lg border border-line bg-panel p-5">
              <p className="font-serif text-3xl text-brass">{step.n}</p>
              <h3 className="mt-3 font-serif text-2xl text-paper">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
