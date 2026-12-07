export function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <a href="#top" className="group flex min-w-0 items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-md border border-brass/50 text-brass">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
              <path
                d="M7 4.5h6.2a2.6 2.6 0 0 1 0 5.2H9.2V20"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path d="M5.5 8.2h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-lg leading-tight text-paper">
              Ключ на 10 <span className="text-brass">у Макса</span>
            </span>
            <span className="block truncate text-sm text-muted">Новосибирск, левый берег</span>
          </span>
        </a>
        <nav aria-label="Разделы страницы" className="hidden items-center gap-5 text-sm text-muted md:flex">
          <a href="#uslugi" className="inline-flex h-11 items-center hover:text-paper">
            Услуги
          </a>
          <a href="#pochemu" className="inline-flex h-11 items-center hover:text-paper">
            Почему мы
          </a>
          <a href="#otzyvy" className="inline-flex h-11 items-center hover:text-paper">
            Отзывы
          </a>
          <a href="#kontakty" className="inline-flex h-11 items-center hover:text-paper">
            Контакты
          </a>
        </nav>
        <a
          href="#zapis"
          className="hidden h-11 shrink-0 items-center rounded-md bg-brass px-4 text-sm font-semibold text-brass-ink hover:bg-brass-bright md:inline-flex"
        >
          Записаться
        </a>
      </div>
    </header>
  );
}
