import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Vite config: the React plugin compiles JSX, the Tailwind plugin builds our CSS.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
