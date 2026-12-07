import { reviews } from "../data/content.ts";

export function Reviews() {
  return (
    <section id="otzyvy" className="scroll-mt-6 border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.16em] text-brass uppercase">Образцы текста</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-paper md:text-4xl">Отзывы</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Все три отзыва вымышлены. Их написали для учебной вёрстки, реальных клиентов у этой страницы нет.
          </p>
        </div>
        <ul className="mt-10 grid list-none gap-4 p-0 lg:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.name} className="flex flex-col rounded-lg border border-line bg-panel p-5">
              <p className="text-xs font-medium tracking-wide text-brass uppercase">Вымышленный отзыв</p>
              <blockquote className="mt-3 flex-1">
                <p className="font-serif text-xl leading-snug text-paper">«{review.quote}»</p>
              </blockquote>
              <p className="mt-5 text-sm text-muted">
                <span className="text-paper">{review.name}</span>
                <span aria-hidden="true"> · </span>
                <span>{review.car}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
