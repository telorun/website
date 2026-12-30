// The language menu opens and leads on without scripts. This keeps the reader's place on the page,
// and closes the menu the way the theme menu closes.
export function startLanguageMenu(): void {
  const menu = document.querySelector<HTMLDetailsElement>("[data-language-menu]");
  if (!menu) return;
  menu.addEventListener("click", (event) => {
    const link = (event.target as Element).closest("a");
    // The anchors of a page are the same in every language.
    if (link) link.hash = location.hash;
  });
  menu.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.open) return;
    menu.open = false;
    menu.querySelector("summary")!.focus();
  });
  menu.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget as Node)) menu.open = false;
  });
  document.addEventListener("pointerdown", (event) => {
    if (!menu.contains(event.target as Node)) menu.open = false;
  });
}
