import nextConfig from "eslint-config-next";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

/** @type {import("eslint").Linter.Config[]} */
const config = [
  ...nextConfig,
  ...nextCoreWebVitals,
  {
    rules: {
      // Next.js 16 + React 19 — JSX transform is automatic, no React import needed
      "react/react-in-jsx-scope": "off",
      // "// text" is an intentional IDE-aesthetic design token throughout the site
      "react/jsx-no-comment-textnodes": "off",
    },
  },
];

export default config;
