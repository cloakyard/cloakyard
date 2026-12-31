import { build } from "vite";
import { readFile, writeFile, mkdir, realpath } from "node:fs/promises";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
// The core registers its built-in preset catalog. Air registers one custom
// generator directly and omits that unused catalog from the portable build.
// A dependency upgrade must review this exact module and its exported interface.
const catalog = resolve(root, "node_modules/shaders/dist/core/shaderRegistry.js");
const catalogSource = await readFile(catalog, "utf8");
if (
  createHash("sha256").update(catalogSource).digest("hex") !==
  "e9b7b4ce9de8d7320bf8d81fd076bf9f61ae4bc06cd3aa3dac3a3478b28d9e9a"
)
  throw new Error("Shaders catalog changed; review the pinned custom-only adapter");
if (
  !catalogSource.endsWith(
    "export { deprecatedShaderNames, getAllShaders, getShaderByName, getShaderCategories, getShadersByCategory, resolveShaderName, shaderRegistry };\n",
  )
)
  throw new Error("Shaders catalog interface changed; review the custom-only build adapter");
const result = await build({
  configFile: false,
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  root,
  logLevel: "warn",
  plugins: [
    {
      name: "air-custom-generator-only",
      load(id) {
        if (id.endsWith("/shaders/dist/core/shaderRegistry.js"))
          return `export const shaderRegistry = {}, deprecatedShaderNames = {};
            export const resolveShaderName = name => name;
            export const getShaderByName = () => undefined;
            export const getAllShaders = () => [], getShaderCategories = () => [], getShadersByCategory = () => [];`;
      },
    },
  ],
  build: {
    write: false,
    minify: true,
    target: "es2022",
    lib: { entry: resolve(root, "design/air/light-renderer.mjs"), formats: ["es"] },
    rolldownOptions: { output: { entryFileNames: "air-light-shader.js", codeSplitting: false } },
  },
});
const output = (Array.isArray(result) ? result[0] : result).output;
if (output.length !== 1 || output[0].type !== "chunk")
  throw new Error("Expected one self-contained shader bundle");
const code =
  "/* Air light / Shaders 5.3.0. Generated; see THIRD_PARTY_LICENSES.txt. */\n" + output[0].code;
const compressed = gzipSync(code).byteLength;
// Measured custom-only engine floor is ~339 kB. This is a lazy design-study
// ceiling, not a waiver of production startup/device-performance validation.
if (compressed > 400_000) throw new Error(`Lazy shader exceeds 400 kB gzip budget: ${compressed}`);
const path = resolve(root, "design/air/assets/air-light-shader.js");
await mkdir(dirname(path), { recursive: true });
if (check) {
  if ((await readFile(path, "utf8")) !== code)
    throw new Error("Shader bundle drift: run node scripts/build-air-light.mjs");
} else await writeFile(path, code);
console.log(
  `${check ? "Verified" : "Built"} Air shader: ${Buffer.byteLength(code)} bytes / ${compressed} gzip; SHA ${createHash("sha256").update(code).digest("hex").slice(0, 12)}`,
);

async function packageFile(name, from) {
  const localRequire = createRequire(from);
  for (const directory of localRequire.resolve.paths(name)) {
    const candidate = resolve(directory, name, "package.json");
    const metadata = await readFile(candidate, "utf8").then(JSON.parse, () => null);
    if (metadata?.name === name) return realpath(candidate);
  }
  throw new Error(`Cannot locate license for ${name}`);
}
const shaderPackage = await packageFile("shaders", import.meta.url);
const typegpuPackage = await packageFile("typegpu", shaderPackage);
const packages = [
  shaderPackage,
  typegpuPackage,
  ...(await Promise.all(
    ["tinyest", "tsover-runtime", "typed-binary"].map((name) => packageFile(name, typegpuPackage)),
  )),
];
let licenses = "Air light study — locally bundled third-party software\n\n";
for (const packagePath of packages) {
  const metadata = JSON.parse(await readFile(packagePath, "utf8"));
  licenses += `${metadata.name} ${metadata.version} (${metadata.license})\n${await readFile(resolve(dirname(packagePath), "LICENSE"), "utf8")}\n\n`;
}
// Shaders embeds Color.js in its published transformations module.
licenses += `colorjs.io 0.7.1 (MIT)\n${await readFile(resolve(root, "design/air/licenses/colorjs.io-0.7.1.txt"), "utf8")}`;
licenses = `${licenses.trimEnd()}\n`;
const licensePath = resolve(root, "design/air/assets/THIRD_PARTY_LICENSES.txt");
if (check) {
  if ((await readFile(licensePath, "utf8")) !== licenses)
    throw new Error("Shader license bundle drift");
} else await writeFile(licensePath, licenses);
