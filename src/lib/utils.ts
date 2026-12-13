export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function imageUrl(src: string, width = 1800) {
  return `${src}${src.includes("?") ? "&" : "?"}auto=format&fit=crop&w=${width}&q=85`;
}
