/** Junta classes do NativeWind, ignorando vazios. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
