// Everything a page does with scripts. A page is complete without them.
import { startDemos } from "./demos.ts";
import { startLanguageMenu } from "./language.ts";
import { message } from "./messages.ts";
import { startStory } from "./story.ts";

const resets = new WeakMap<Element, number>();

function copy(button: Element): void {
  const block = button.closest("[data-copy-scope]")!.querySelector("pre")!;
  const say = (text: string) => {
    button.querySelector("span")!.textContent = text;
    clearTimeout(resets.get(button));
    resets.set(button, window.setTimeout(() => (button.querySelector("span")!.textContent = message("copy")), 1600));
  };
  navigator.clipboard.writeText((block.textContent ?? "").replace(/\n$/, "")).then(
    () => say(message("copied")),
    (error) => {
      console.warn("Copying to the clipboard failed.", error);
      say(message("copy.failed"));
    },
  );
}

document.addEventListener("click", (event) => {
  const button = (event.target as Element).closest("[data-copy]");
  if (button) copy(button);
});

startLanguageMenu();
startStory();
startDemos();

// What needs React is loaded after the page is there to read: the tabs as they come near the
// screen, the theme menu once the browser is idle.
const reportFailure = (what: string) => (error: unknown) => console.error(`${what} could not start.`, error);

const near = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      near.unobserve(entry.target);
      import("./tabs.tsx")
        .then((tabs) => tabs.mount(entry.target as HTMLElement))
        .catch((error: unknown) => {
          // Every panel is shown again, one under another.
          entry.target.classList.add("untabbed");
          reportFailure("The tabs")(error);
        });
    }
  },
  { rootMargin: "600px" },
);
for (const element of document.querySelectorAll("[data-tabs]")) near.observe(element);

function startThemeMenu(): void {
  const slot = document.querySelector<HTMLElement>("[data-theme-control]");
  if (!slot) return;
  import("./theme-menu.tsx").then((menu) => menu.mount(slot)).catch(reportFailure("The theme menu"));
}

const whenIdle = () => ("requestIdleCallback" in window ? requestIdleCallback(startThemeMenu) : setTimeout(startThemeMenu, 200));
if (document.readyState === "complete") whenIdle();
else addEventListener("load", whenIdle, { once: true });
