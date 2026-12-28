export const THEME_KEY = "telo-website-theme";

export const THEMES = ["light", "dark", "system"] as const;
export type Theme = (typeof THEMES)[number];

// Runs before first paint: the stored choice, else the system's. `js` marks that scripts run, and is
// taken back if the page's script does not load.
export const THEME_SCRIPT = `(function(){var d=document.documentElement,t=null;d.classList.add("js");addEventListener("error",function(e){if(e.target&&e.target.type==="module")d.classList.remove("js")},true);try{t=localStorage.getItem(${JSON.stringify(THEME_KEY)})}catch(e){}d.dataset.theme=t==="light"||t==="dark"?t:"system"})()`;
