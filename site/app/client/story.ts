import { message } from "./messages.ts";

// With room to spare and motion allowed, the whole manifest stands beside the steps and follows the
// one the reader is at.
export function startStory(): void {
  const story = document.querySelector<HTMLElement>("[data-story]");
  if (!story) return;
  const stage = story.querySelector<HTMLElement>("[data-stage]")!;
  const holder = stage.querySelector<HTMLElement>("[data-stage-code]")!;
  const count = stage.querySelector<HTMLElement>("[data-stage-count]")!;
  const links = [...stage.querySelectorAll<HTMLAnchorElement>("[data-stage-link]")];
  const steps = [...story.querySelectorAll<HTMLElement>("[data-step]")];
  const files = steps.map((step) => {
    const file = step.querySelector<HTMLElement>("[data-full] pre")!.cloneNode(true) as HTMLElement;
    file.setAttribute("aria-label", message("story.file"));
    return file;
  });
  let current = -1;

  function show(step: number): void {
    if (step === current) return;
    current = step;
    const file = files[step];
    holder.replaceChildren(file);
    count.textContent = message("story.lines", { count: steps[step].dataset.total! });
    links.forEach((link, index) => {
      if (index === step) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
    // To the first stretch of new lines long enough to be worth reading, else to the first new one.
    const added = [...file.querySelectorAll<HTMLElement>(".line.added")];
    const block = added.find((line, index) => {
      const eighth = added[index + 7];
      return eighth !== undefined && eighth.offsetTop - line.offsetTop < 200;
    });
    const first = block ?? added[0];
    file.scrollTop = first ? first.offsetTop - file.offsetTop - 60 : 0;
  }

  // The query under which styles.css makes room for the stage.
  const room = matchMedia("(min-width: 1000px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)");
  function arrange(): void {
    stage.hidden = !room.matches;
  }
  room.addEventListener("change", arrange);
  arrange();
  show(0);

  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) show(Number((entry.target as HTMLElement).dataset.step));
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  for (const step of steps) spy.observe(step);
}
