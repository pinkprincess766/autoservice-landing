import { useId, useState, type FormEvent, type ReactNode } from "react";
import { services } from "../data/content.ts";
import { nextPhoneValue } from "../lib/phone.ts";
import { fieldOrder, todayIso, validateBooking, type BookingValues } from "../lib/validation.ts";

const emptyValues: BookingValues = {
  name: "",
  phone: "",
  car: "",
  service: "",
  date: "",
};

export function BookingForm() {
  const formId = useId();
  const [values, setValues] = useState<BookingValues>(emptyValues);
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const minDate = todayIso();
  const errors = tried ? validateBooking(values) : {};

  function setField(key: keyof BookingValues, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateBooking(values);
    setTried(true);
    const firstInvalid = fieldOrder.find((field) => nextErrors[field]);
    if (firstInvalid) {
      document.getElementById(`${formId}-${firstInvalid}`)?.focus();
      return;
    }
    setDone(true);
  }

  function reset() {
    setValues(emptyValues);
    setTried(false);
    setDone(false);
  }

  return (
    <section id="zapis" className="scroll-mt-6" aria-labelledby="zapis-title">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="mx-auto max-w-xl">
          <p className="text-sm font-medium tracking-[0.16em] text-brass uppercase">Без очереди</p>
          <h2 id="zapis-title" className="mt-3 font-serif text-3xl leading-tight text-paper md:text-4xl">
            Запись
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Все поля обязательны. Форма учебная: после проверки она остаётся в браузере и никуда не отправляется.
          </p>

          {done ? (
            <div role="status" className="mt-8 rounded-lg border border-brass/50 bg-panel p-6">
              <h3 className="font-serif text-3xl text-paper">Спасибо, перезвоним</h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                В настоящей мастерской здесь позвонил бы мастер. В этом проекте заявка никуда не ушла.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 inline-flex h-12 items-center rounded-md border border-line px-5 text-base text-paper hover:border-brass"
              >
                Заполнить ещё раз
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="mt-8 space-y-5">
              <Field
                id={`${formId}-name`}
                label="Имя"
                error={errors.name}
              >
                <input
                  id={`${formId}-name`}
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={(event) => setField("name", event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `${formId}-name-error` : undefined}
                  className={inputClass}
                />
              </Field>

              <Field
                id={`${formId}-phone`}
                label="Телефон"
                hint="Маска +7 (999) 999-99-99"
                error={errors.phone}
              >
                <input
                  id={`${formId}-phone`}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+7 (___) ___-__-__"
                  value={values.phone}
                  onChange={(event) => {
                    const incoming = event.target.value;
                    setValues((current) => ({
                      ...current,
                      phone: nextPhoneValue(current.phone, incoming),
                    }));
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? `${formId}-phone-hint ${formId}-phone-error` : `${formId}-phone-hint`
                  }
                  className={inputClass}
                />
              </Field>

              <Field id={`${formId}-car`} label="Марка авто" error={errors.car}>
                <input
                  id={`${formId}-car`}
                  name="car"
                  autoComplete="off"
                  value={values.car}
                  onChange={(event) => setField("car", event.target.value)}
                  aria-invalid={Boolean(errors.car)}
                  aria-describedby={errors.car ? `${formId}-car-error` : undefined}
                  className={inputClass}
                />
              </Field>

              <Field id={`${formId}-service`} label="Услуга" error={errors.service}>
                <select
                  id={`${formId}-service`}
                  name="service"
                  value={values.service}
                  onChange={(event) => setField("service", event.target.value)}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? `${formId}-service-error` : undefined}
                  className={inputClass}
                >
                  <option value="">Выберите услугу</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id={`${formId}-date`} label="Дата" error={errors.date}>
                <input
                  id={`${formId}-date`}
                  name="date"
                  type="date"
                  min={minDate}
                  value={values.date}
                  onChange={(event) => setField("date", event.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? `${formId}-date-error` : undefined}
                  className={inputClass}
                />
              </Field>

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center rounded-md bg-brass px-5 text-base font-semibold text-brass-ink hover:bg-brass-bright sm:w-auto"
              >
                Записаться
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "mt-2 h-12 w-full rounded-md border border-line bg-panel-2 px-3 text-base text-paper placeholder:text-muted";

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-paper">
        {label}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
