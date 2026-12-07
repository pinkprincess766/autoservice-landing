import { services } from "../data/content.ts";
import { ServiceGlyph } from "./Icons.tsx";

export function Services() {
  return (
    <section id="uslugi" className="scroll-mt-6 border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.16em] text-brass uppercase">Прайс</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-paper md:text-4xl">Услуги</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Цены указаны «от». Точную сумму называем после осмотра и до начала работы.
          </p>
        </div>
        <ul className="mt-10 grid list-none gap-4 p-0 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <li key={service.id} className="rounded-lg border border-line bg-panel p-5">
              <span className="grid size-11 place-items-center rounded-md border border-brass/40 text-brass">
                <ServiceGlyph name={service.icon} className="size-6" />
              </span>
              <h3 className="mt-4 font-serif text-2xl text-paper">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.text}</p>
              <p className="mt-5 font-serif text-xl text-brass">
                от {service.price}{"\u00A0"}₽
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
