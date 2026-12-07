export function Hero() {
  return (
    <section id="top" className="border-b border-line">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:py-24">
        <div>
          <p className="text-sm font-medium tracking-[0.16em] text-brass uppercase">
            Автосервис на левом берегу
          </p>
          <h1 className="mt-4 max-w-xl font-serif text-4xl leading-[1.12] text-paper sm:text-5xl lg:text-[3.4rem]">
            Ремонт и ТО за один день
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            «Ключ на 10 у Макса» берёт масло, ходовую, шины и климат без очереди на неделю.
            Утром приехали — вечером забрали.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#zapis"
              className="inline-flex h-12 items-center rounded-md bg-brass px-5 text-base font-semibold text-brass-ink hover:bg-brass-bright"
            >
              Записаться
            </a>
            <a href="#uslugi" className="inline-flex h-12 items-center text-base text-paper underline decoration-brass underline-offset-4">
              Смотреть услуги
            </a>
          </div>
        </div>
        <figure className="m-0">
          <div
            role="img"
            aria-label="Заглушка вместо фотографии: машина на подъёмнике в тёмном боксе"
            className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-panel"
          >
            <GarageArt />
            <span className="absolute top-3 left-3 rounded-md bg-ink/80 px-2.5 py-1 text-xs font-medium tracking-wide text-brass uppercase">
              Фото-заглушка
            </span>
          </div>
          <figcaption className="mt-3 text-sm text-muted">
            Снимок мастерской появится здесь. Сейчас нарисован бокс, чтобы блок не был пустым.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function GarageArt() {
  return (
    <svg viewBox="0 0 640 480" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="480" fill="#101512" />
      <rect x="0" y="336" width="640" height="144" fill="#1a221e" />
      <rect x="72" y="56" width="14" height="292" rx="2" fill="#31403a" />
      <rect x="554" y="56" width="14" height="292" rx="2" fill="#31403a" />
      <rect x="72" y="168" width="496" height="8" fill="#4a5c54" />
      <path d="M320 64 L468 168 H172 Z" fill="#e6b325" opacity="0.22" />
      <circle cx="320" cy="64" r="7" fill="#e6b325" />
      <ellipse cx="350" cy="332" rx="176" ry="12" fill="#000" opacity="0.35" />
      <path
        d="M148 292c10-6 28-42 62-50h70l34-46h108l42 46h48c24 6 42 24 50 50v14h-62a36 36 0 0 0-72 0H246a36 36 0 0 0-72 0h-26v-14z"
        fill="#24312c"
        stroke="#f4f1ea"
        strokeWidth="3"
      />
      <path d="M286 242h112l-24-36H310z" fill="#9fd4ff" opacity="0.45" />
      <circle cx="210" cy="306" r="26" fill="#0c0f0d" stroke="#e6b325" strokeWidth="7" />
      <circle cx="452" cy="306" r="26" fill="#0c0f0d" stroke="#e6b325" strokeWidth="7" />
      <circle cx="210" cy="306" r="7" fill="#e6b325" />
      <circle cx="452" cy="306" r="7" fill="#e6b325" />
      <text x="48" y="424" fill="#e6b325" fontFamily="Palatino, Georgia, serif" fontSize="36">
        ключ на 10
      </text>
    </svg>
  );
}
