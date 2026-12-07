/** Keep at most 10 national digits and paint them as +7 (999) 999-99-99. */
export function maskPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 0) return "";

  let national = digits;
  if (national.startsWith("7") || national.startsWith("8")) {
    national = national.slice(1);
  }
  national = national.slice(0, 10);

  const area = national.slice(0, 3);
  const mid = national.slice(3, 6);
  const pair = national.slice(6, 8);
  const last = national.slice(8, 10);

  let out = "+7";
  if (national.length === 0) return "+7";
  out += ` (${area}`;
  if (area.length === 3) out += ")";
  if (mid) out += ` ${mid}`;
  if (pair) out += `-${pair}`;
  if (last) out += `-${last}`;
  return out;
}

/** Drop a digit when the user deletes only a mask character, such as ")" or "-". */
export function nextPhoneValue(previous: string, incoming: string): string {
  const deleting = incoming.length < previous.length;
  if (deleting) {
    const prevDigits = previous.replace(/\D/g, "");
    const nextDigits = incoming.replace(/\D/g, "");
    if (prevDigits === nextDigits && prevDigits.length > 0) {
      return maskPhone(prevDigits.slice(0, -1));
    }
  }
  return maskPhone(incoming);
}

export function isCompletePhone(masked: string): boolean {
  const digits = masked.replace(/\D/g, "");
  return /^7\d{10}$/.test(digits);
}
