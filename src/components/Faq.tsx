import { faqs } from "../data/content.ts";

export function Faq() {
  return (
    <section id="voprosy" className="scroll-mt-6 border-b border-line" aria-labelledby="voprosy-title">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.16em] text-brass uppercase">Коротко</p>
          <h2 id="voprosy-title" className="mt-3 font-serif text-3xl leading-tight text-paper md:text-4xl">
            Вопросы
          </h2>
        </div>
        <div className="mt-8 border-t border-line">
          {faqs.map((item) => (
            <details key={item.question} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 font-serif text-xl text-paper marker:content-none [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden="true" className="mt-1 shrink-0 text-brass group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-5 text-base leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
