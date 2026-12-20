type Child = Node | string | false | null | undefined;
type Options = string | ({ class?: string } & Record<string, string>);

/** Builds an element: a class name (or attributes) and children. Strings become text, never HTML. */
export function h<Tag extends keyof HTMLElementTagNameMap>(
  tag: Tag,
  options: Options = {},
  ...children: Child[]
): HTMLElementTagNameMap[Tag] {
  const element = document.createElement(tag);
  const attributes = typeof options === 'string' ? { class: options } : options;
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, value);
  }
  for (const child of children) {
    if (child) {
      element.append(child);
    }
  }
  return element;
}

const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function inBanglaDigits(value: number): string {
  return String(value).replace(/\d/g, (digit) => banglaDigits[Number(digit)] ?? digit);
}
