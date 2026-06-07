export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function nameFromEmail(email: string) {
  const raw = email.split("@")[0]?.split(/[._-]/)[0] || "Kullanıcı";
  return raw.charAt(0).toLocaleUpperCase("tr-TR") + raw.slice(1);
}

export function tokenTone(tokens: number) {
  if (tokens < 20) return "danger";
  if (tokens < 50) return "warning";
  return "normal";
}
