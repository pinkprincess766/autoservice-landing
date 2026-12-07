import { reasons } from "../data/content.ts";
import { BoxIcon, ListIcon, ShieldIcon, SofaIcon } from "./Icons.tsx";

const icons = {
  shield: ShieldIcon,
  box: BoxIcon,
  sofa: SofaIcon,
  list: ListIcon,
} as const;

export function WhyUs() {
  return (
    <section id="pochemu" className="scroll-mt-6 border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.16em] text-brass uppercase">Мастерская</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-paper md:text-4xl">Почему мы</h2>
        </div>
        <ul className="mt-10 grid list-none gap-4 p-0 md:grid-cols-2">
          {reasons.map((reason) => {
            const Icon = icons[reason.icon];
            return (
              <li key={reason.title} className="flex gap-4 rounded-lg border border-line bg-panel p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-md bg-panel-2 text-brass">
                  <Icon className="size-6" />
                </span>
                <span>
                  <h3 className="font-serif text-2xl text-paper">{reason.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{reason.text}</p>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
