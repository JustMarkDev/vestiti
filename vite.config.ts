import { defineConfig } from "vite-plus";

// Questo progetto è un'app Next.js: Vite+ serve solo per controlli e formattazione (`bun check`).
export default defineConfig({
  lint: {
    options: { typeAware: true, typeCheck: true },
    ignorePatterns: [".next/**", "data/**", "next-env.d.ts"],
  },
  fmt: {
    printWidth: 120,
    ignorePatterns: [".next/**", "data/**", "next-env.d.ts", "bun.lock"],
  },
});
