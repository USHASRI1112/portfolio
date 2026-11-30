import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import type { Lab } from "./src/types/portfolio";

const labDataPath = path.resolve(__dirname, "src/data/lab.json");

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, "SHOW_INDEPENDENT_WORK");

  return {
    define: {
      __SHOW_INDEPENDENT_WORK__: env.SHOW_INDEPENDENT_WORK === "true",
    },
    server: {
      host: "::",
      port: 8080,
      allowedHosts: ["b1151733dd2f.ngrok-free.app"],
    },
    plugins: [
      react(),
      {
        name: "exclude-lab-drafts",
        apply: "build",
        enforce: "pre",
        transform(source, id) {
          if (id !== labDataPath) return;
          const lab: Lab = JSON.parse(source);
          return JSON.stringify({
            challenges: lab.challenges.filter(({ draft }) => !draft),
            dsa: { ...lab.dsa, problems: lab.dsa.problems.filter(({ draft }) => !draft) },
            ai: lab.ai.filter(({ draft }) => !draft),
          });
        },
      },
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
