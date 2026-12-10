import fs from "node:fs";
import path from "node:path";

const readmePath = path.join(process.cwd(), "README.md");
const height = process.argv[2] ?? "40";

let md = fs.readFileSync(readmePath, "utf8");

const badgeRe = /\[!\[(size-limit|bundlejs)\]\(([^)]+)\)\]\(([^)]+)\)/g;
md = md.replace(
  badgeRe,
  (_, alt, src, href) =>
    `<a href="${href}"><img src="${src}" alt="${alt}" height="${height}"></a>`,
);

fs.writeFileSync(readmePath, md);
const count = (md.match(new RegExp(`height="${height}"`, "g")) ?? []).length;
console.log(`Scaled ${count} badges to height=${height}px`);
