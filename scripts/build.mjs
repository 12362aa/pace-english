import { cpSync, copyFileSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const output = resolve(root, "dist");
if (output !== resolve(root, "dist") || !output.startsWith(root + "/") && !output.startsWith(root + "\\")) {
  throw new Error("Refusing to build outside the project dist directory.");
}
if (output === root) throw new Error("Refusing to replace the project root.");
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
const files = ["index.html", "styles.css", "favicon.svg", "CURRICULUM.md", "SOURCE_NOTES.md"];
for (const file of files) {
  const destination = resolve(output, file);
  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(resolve(root, file), destination);
}
cpSync(resolve(root, "src"), resolve(output, "src"), {
  recursive: true,
  filter: (path) => path.endsWith(".js") || path === resolve(root, "src")
});
const sourceModuleCount = readdirSync(resolve(root, "src"), { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith(".js")).length;
writeFileSync(resolve(output, ".nojekyll"), "", "utf8");
console.log(`Built static site in ${output} (${files.length} root assets, ${sourceModuleCount} local JavaScript modules).`);
