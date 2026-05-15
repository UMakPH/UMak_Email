import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "adapters/resend": "src/adapters/resend.ts",
    "adapters/postmark": "src/adapters/postmark.ts",
    "adapters/ses": "src/adapters/ses.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  sourcemap: false,
  treeshake: true,
  splitting: false,
  external: [
    "react",
    "react-dom",
    "@react-email/components",
    "@react-email/render",
    "@umak/design-tokens",
    "resend",
    "postmark",
    "@aws-sdk/client-ses",
  ],
});
