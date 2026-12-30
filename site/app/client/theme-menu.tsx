import { Check, Monitor, Moon, Sun } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import { useState } from "react";
import { createRoot } from "react-dom/client";

import { message } from "./messages.ts";
import { THEME_KEY, THEMES, type Theme } from "../theme.ts";

const CHOICES: Record<Theme, { label: string; Icon: typeof Sun }> = {
  light: { label: message("theme.light"), Icon: Sun },
  dark: { label: message("theme.dark"), Icon: Moon },
  system: { label: message("theme.system"), Icon: Monitor },
};

function ThemeMenu() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme as Theme);

  function choose(value: string): void {
    const next = value as Theme;
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      if (next === "system") localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, next);
    } catch (error) {
      console.warn("The theme choice cannot be stored in this browser.", error);
    }
  }

  const { Icon } = CHOICES[theme];
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger className="theme-button" aria-label={message("theme.current", { theme: CHOICES[theme].label })}>
        <Icon size={20} aria-hidden />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className="menu" align="end" sideOffset={6}>
          <DropdownMenu.RadioGroup value={theme} onValueChange={choose}>
            {THEMES.map((value) => {
              const choice = CHOICES[value];
              return (
                <DropdownMenu.RadioItem key={value} value={value} className="menu-item">
                  <choice.Icon size={16} aria-hidden />
                  {choice.label}
                  <DropdownMenu.ItemIndicator className="menu-check">
                    <Check size={16} aria-hidden />
                  </DropdownMenu.ItemIndicator>
                </DropdownMenu.RadioItem>
              );
            })}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

export function mount(slot: HTMLElement): void {
  // A keyboard reader may already stand on the placeholder.
  const focused = slot.contains(document.activeElement);
  createRoot(slot).render(<ThemeMenu />);
  if (focused) requestAnimationFrame(() => slot.querySelector("button")?.focus());
}
