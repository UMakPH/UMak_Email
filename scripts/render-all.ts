/**
 * Smoke helper — renders every template to HTML + text and asserts:
 *  - non-empty HTML and text
 *  - no brand hex authored outside the resolved token values is acceptable;
 *    here we just confirm the brand navy resolved into the output.
 *
 * Run (after `npm run build`) with: node scripts/render-all.ts
 */
import { render, templates, type TemplateName } from "../dist/index.js";

const names = Object.keys(templates) as TemplateName[];

let failures = 0;
for (const name of names) {
  try {
    const { html, text } = await render(name);
    const okHtml = html.includes("<html") && html.length > 500;
    const okText = text.trim().length > 50;
    const hasBrandNavy = html.toLowerCase().includes("#111c4e");
    const status = okHtml && okText && hasBrandNavy ? "PASS" : "FAIL";
    if (status === "FAIL") failures++;
    console.log(
      `${status}  ${name.padEnd(26)} html=${html.length}b text=${text.length}b navy=${hasBrandNavy}`,
    );
  } catch (err) {
    failures++;
    console.log(`FAIL  ${name.padEnd(26)} ${(err as Error).message}`);
  }
}

console.log(`\n${names.length - failures}/${names.length} templates OK`);
process.exit(failures === 0 ? 0 : 1);
