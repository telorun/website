// Turns the panels a page wrote one under another into tabs. Their content is the page's own.
import { Tabs } from "radix-ui";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";

export function mount(element: HTMLElement): void {
  // Valued by position: Radix builds element ids from the value, and a title holds spaces.
  const panels = [...element.querySelectorAll<HTMLElement>(":scope > [data-tab]")].map((panel, index) => ({
    value: String(index),
    title: panel.dataset.tab!,
    html: panel.innerHTML,
  }));
  const orientation = element.dataset.tabs === "vertical" ? "vertical" : "horizontal";
  const root = createRoot(element);
  // Rendered at once, and only then classed: a frame in between would show every panel.
  flushSync(() =>
    root.render(
      <Tabs.Root defaultValue={panels[0].value} orientation={orientation} className="tabs">
        <Tabs.List className="tab-list" aria-label={element.dataset.tabsLabel}>
          {panels.map((panel) => (
            <Tabs.Trigger key={panel.value} value={panel.value} className="tab">
              {panel.title}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {panels.map((panel) => (
          <Tabs.Content key={panel.value} value={panel.value} className="tab-panel">
            <div dangerouslySetInnerHTML={{ __html: panel.html }} />
          </Tabs.Content>
        ))}
      </Tabs.Root>,
    ),
  );
  element.classList.add("tabbed");
}
