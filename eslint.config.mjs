import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts"] },
  ...next,
  ...ts,
  {
    // Los secretos se leen solo desde src/server; los componentes no tocan el entorno.
    files: ["src/components/**", "src/app/**"],
    rules: {
      "no-restricted-properties": [
        "error",
        { object: "process", property: "env", message: "Lee variables de entorno solo desde src/server/env.ts." },
      ],
    },
  },
];

export default config;
