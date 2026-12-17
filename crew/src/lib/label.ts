/** A section's mono label: "(02) — About" when the page gives it a number, otherwise just "About". */
export const tag = (num: string | undefined, label: string) => (num ? `(${num}) — ${label}` : label);
