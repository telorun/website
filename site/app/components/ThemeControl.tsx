import { SunMoon } from "lucide-react";

/** Where the theme menu is mounted; hidden without scripts, where the system's theme applies. */
export function ThemeControl() {
  return (
    <div className="theme-slot needs-js" data-theme-control>
      <button type="button" className="theme-button" aria-label="Theme">
        <SunMoon size={20} aria-hidden />
      </button>
    </div>
  );
}
