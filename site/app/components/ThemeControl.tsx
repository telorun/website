import { SunMoon } from "lucide-react";

import { useMessages } from "../i18n/messages.tsx";

/** Where the theme menu is mounted; hidden without scripts, where the system's theme applies. */
export function ThemeControl() {
  const { t } = useMessages("client");
  return (
    <div className="theme-slot needs-js" data-theme-control>
      <button type="button" className="theme-button" aria-label={t("theme")}>
        <SunMoon size={20} aria-hidden />
      </button>
    </div>
  );
}
