import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(async () => {
  const plugins = [react(), tailwindcss()];
  try {
    // @ts-ignore
    const m = await import("./.vite-source-tags.js");
    plugins.push(m.sourceTags());
  } catch {}

  return {
    plugins,
    base: "/zad-project/", // <--- السطر ده هو السر اللي هيشغل الصور والـ CSS على جيت هاب مية في المية
  };
});
