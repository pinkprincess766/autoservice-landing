import { services, type ServiceId } from "../data/content.ts";
import { isCompletePhone } from "./phone.ts";

export type BookingValues = {
  name: string;
  phone: string;
  car: string;
  service: string;
  date: string;
};

export type BookingErrors = Partial<Record<keyof BookingValues, string>>;

export const fieldOrder = ["name", "phone", "car", "service", "date"] as const;

const namePattern = /^[\p{L}][\p{L}\s'-]{1,59}$/u;
const carPattern = /^[\p{L}\d][\p{L}\d\s'-]{1,40}$/u;

export function todayIso(now = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isKnownService(value: string): value is ServiceId {
  return services.some((service) => service.id === value);
}

export function validateBooking(values: BookingValues, now = new Date()): BookingErrors {
  const errors: BookingErrors = {};
  const name = values.name.trim();
  const car = values.car.trim();

  if (!namePattern.test(name)) {
    errors.name = "Введите имя: от 2 букв, можно пробел и дефис.";
  }
  if (!isCompletePhone(values.phone)) {
    errors.phone = "Введите телефон целиком: +7 и 10 цифр.";
  }
  if (!carPattern.test(car)) {
    errors.car = "Укажите марку или модель, хотя бы 2 символа.";
  }
  if (!isKnownService(values.service)) {
    errors.service = "Выберите услугу из списка.";
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date) || values.date < todayIso(now)) {
    errors.date = "Выберите сегодняшнюю дату или позже.";
  }

  return errors;
}
