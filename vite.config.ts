import { defineConfig } from "vite-plus";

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
