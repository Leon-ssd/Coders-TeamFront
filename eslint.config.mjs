import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: ["out/**", ".next/**", "node_modules/**"],
  },
  {
    // output: 'export' usa images: { unoptimized: true } y <img> con fallback controlado
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
];

export default eslintConfig;
