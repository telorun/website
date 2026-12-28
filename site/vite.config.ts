import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

// The pages are not hydrated, so nothing swaps a changed module in place: a save reloads.
const reloadOnSave: Plugin = {
  name: "reload-on-save",
  apply: "serve",
  configureServer(server) {
    server.watcher.on("change", (file) => {
      if (!/[\\/](node_modules|\.react-router)[\\/]/.test(file)) server.ws.send({ type: "full-reload" });
    });
  },
};

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), reloadOnSave],
  // A build's own pages are not sources: `build` beside `dev` reloads nothing.
  server: { watch: { ignored: ["**/build/**"] } },
});
