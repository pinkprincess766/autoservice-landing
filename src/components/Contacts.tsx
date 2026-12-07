import { useEffect, useRef, useState } from "react";
import { contacts } from "../data/content.ts";

export function Contacts() {
  const slotRef = useRef<HTMLDivElement>(null);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setShowMap(true);
        observer.disconnect();
      },
      { rootMargin: "240px" },
    );
    observer.observe(slot);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="kontakty" className="scroll-mt-6 border-b border-line pb-24 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:py-20 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="text-sm font-medium tracking-[0.16em] text-brass uppercase">Левый берег</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-paper md:text-4xl">Контакты</h2>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="text-sm text-muted">Адрес</dt>
              <dd className="mt-1 text-lg text-paper">{contacts.address}</dd>
              <dd className="mt-1 text-sm text-muted">{contacts.addressNote}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Часы работы</dt>
              <dd className="mt-1 text-lg text-paper">{contacts.hours}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Телефон</dt>
              <dd className="mt-1 text-lg">
                <a href={contacts.phoneHref} className="text-paper underline decoration-brass underline-offset-4">
                  {contacts.phoneDisplay}
                </a>
              </dd>
              <dd className="mt-1 text-sm text-muted">{contacts.phoneNote}</dd>
            </div>
          </dl>
        </div>
        <div>
          <div ref={slotRef} className="h-72 overflow-hidden rounded-lg border border-line bg-panel">
            {showMap ? (
              <iframe
                title="Яндекс Карта: левый берег Новосибирска, учебный адрес на ул. Ватутина"
                src={contacts.mapEmbed}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="flex h-full flex-col justify-end p-5">
                <p className="font-serif text-2xl text-paper">Яндекс Карта</p>
                <p className="mt-2 max-w-sm text-sm text-muted">
                  Карта левого берега подгрузится, когда блок попадёт на экран. Метка стоит на учебном адресе.
                </p>
              </div>
            )}
          </div>
          <p className="mt-3 text-sm">
            <a
              href={contacts.mapLink}
              className="text-paper underline decoration-brass underline-offset-4"
              target="_blank"
              rel="noreferrer"
            >
              Открыть этот район в Яндекс Картах
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
