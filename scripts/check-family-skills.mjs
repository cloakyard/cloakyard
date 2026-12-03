import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile, readlink } from "node:fs/promises";
import { resolve } from "node:path";

const family = resolve(process.argv[2] ?? resolve(import.meta.dirname, "../.."));
const common = [
  "animate",
  "find-animation-opportunities",
  "hallmark",
  "modern-web-guidance",
  "review-animations",
  "web-design-guidelines",
];
const react = ["vercel-react-best-practices", "vercel-react-view-transitions"];
const required = {
  cloakyard: react,
  cloakpdf: react,
  cloakresume: react,
  cloakimg: [...react, "explain"],
  cloakdrop: [],
  cloakroll: [],
  cloaktools: [],
};

const pins = new Map();
for (const [repo, extra] of Object.entries(required)) {
  const cwd = resolve(family, repo);
  const lock = JSON.parse(await readFile(resolve(cwd, "skills-lock.json"), "utf8"));
  const installed = JSON.parse(
    execFileSync("npx", ["--yes", "skills@1.10.0", "list", "--json"], {
      cwd,
      encoding: "utf8",
      env: { ...process.env, DISABLE_TELEMETRY: "1" },
    }),
  );
  const skills = new Map(installed.filter((s) => s.scope === "project").map((s) => [s.name, s]));
  for (const name of [...common, ...extra]) {
    assert.ok(lock.skills[name], `${repo}/${name} is missing from the lockfile`);
  }
  if (repo === "cloakdrop") {
    assert.ok(skills.has("verify"), "cloakdrop/verify is missing");
  }
  for (const name of new Set([...Object.keys(lock.skills), ...skills.keys()])) {
    const label = `${repo}/${name}`;
    const skill = skills.get(name);
    assert.ok(skill && skill.status !== "missing", `${label} is missing`);
    assert.equal(
      await readlink(resolve(cwd, ".claude/skills", name)),
      `../../.agents/skills/${name}`,
      `${label} has an incorrect Claude Code link`,
    );
    const pin = lock.skills[name];
    if (!pin) {
      // Repository-authored skills have no upstream lock entry.
      assert.equal(skill.status, "untracked", label);
      continue;
    }
    assert.equal(skill.status, "tracked", `${label} differs from its lockfile`);
    assert.match(pin.commit, /^[a-f0-9]{40}$/, `${label} needs an upstream revision`);
    assert.match(pin.computedHash, /^[a-f0-9]{64}$/, `${label} needs a content hash`);
    if (pins.has(name)) {
      assert.deepEqual(pin, pins.get(name), `${label} differs from the other repositories`);
    } else {
      pins.set(name, pin);
    }
  }
  console.log(`${repo}: verified ${skills.size} skills`);
}
