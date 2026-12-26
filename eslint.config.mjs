import next from "@next/eslint-plugin-next";
import hooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: [".next/**", "mockups/**", "next-env.d.ts", "lib/art.js"] },
  ...tseslint.configs.recommended,
  { plugins: { "@next/next": next, "react-hooks": hooks }, rules: { ...next.configs.recommended.rules, ...next.configs["core-web-vitals"].rules, ...hooks.configs.recommended.rules } },
  { rules: { "@typescript-eslint/no-explicit-any": "off" } },
);
