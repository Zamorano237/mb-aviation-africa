const fs = require("fs");
const path = require("path");

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : p.endsWith("page.tsx") ? [p] : [];
  });
}

const root = path.join(__dirname, "../src/app/[locale]");
for (const f of walk(root)) {
  let c = fs.readFileSync(f, "utf8");
  c = c.replace(/import type \{ Locale \} from "@\/i18n\/routing";\n?/g, "");
  c = c.replace(/locale: Locale; slug: string/g, "locale: string; slug: string");
  c = c.replace(/locale: Locale \}/g, "locale: string }");
  fs.writeFileSync(f, c);
}

console.log("Fixed", walk(root).length, "files");
