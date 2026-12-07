import { useEffect, useState } from "react";

const links = [
  { href: "#uslugi", label: "Услуги" },
  { href: "#pochemu", label: "Почему мы" },
  { href: "#voprosy", label: "Вопросы" },
  { href: "#otzyvy", label: "Отзывы" },
  { href: "#kontakty", label: "Контакты" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <a href="#top" className="flex min-w-0 items-center gap-3">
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
        <nav aria-label="Разделы страницы" className="hidden items-center gap-5 text-sm text-muted lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="inline-flex h-11 items-center hover:text-paper">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#zapis"
          className="hidden h-11 shrink-0 items-center rounded-md bg-brass px-4 text-sm font-semibold text-brass-ink hover:bg-brass-bright lg:inline-flex"
        >
          Записаться
        </a>
        <button
          type="button"
          className="inline-flex h-11 shrink-0 items-center rounded-md border border-line px-3 text-sm text-paper lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Закрыть" : "Меню"}
        </button>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Разделы страницы"
        hidden={!open}
        className="border-t border-line px-4 py-2 lg:hidden"
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="flex h-12 items-center text-base text-paper"
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#zapis"
          className="mb-2 flex h-12 items-center justify-center rounded-md bg-brass font-semibold text-brass-ink"
          onClick={() => setOpen(false)}
        >
          Записаться
        </a>
      </nav>
    </header>
  );
}
