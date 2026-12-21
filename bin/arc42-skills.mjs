#!/usr/bin/env node
// Install arc42-skills into a project (or user config) for one or more agents.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));

const ALL_AGENTS = ["claude", "codex", "pi", "openclaw", "cursor", "copilot", "windsurf", "gemini", "generic"];

const PROJECT_INSTALLS = {
  claude: {
    skills: ".claude/skills",
    adapters: [
      ["agents/claude/CLAUDE.md", "CLAUDE.md"],
      ["agents/claude/.claude-plugin", ".claude-plugin"],
    ],
  },
  codex: { skills: ".agents/skills", adapters: [["agents/codex/AGENTS.md", "AGENTS.md"]] },
  pi: { skills: ".pi/skills", adapters: [["agents/pi/AGENTS.md", "AGENTS.md"]] },
  openclaw: { skills: ".agents/skills", adapters: [["agents/openclaw/AGENTS.md", "AGENTS.md"]] },
  cursor: { skills: ".cursor/skills", adapters: [["agents/cursor/.cursor/rules/arc42-skills.mdc", ".cursor/rules/arc42-skills.mdc"]] },
  copilot: { skills: ".github/skills", adapters: [["agents/copilot/.github/copilot-instructions.md", ".github/copilot-instructions.md"]] },
  windsurf: { skills: ".windsurf/skills", adapters: [["agents/windsurf/.windsurf/rules/arc42-skills.md", ".windsurf/rules/arc42-skills.md"]] },
  gemini: { skills: ".gemini/skills", adapters: [["agents/gemini/GEMINI.md", "GEMINI.md"]] },
  generic: { skills: ".agents/skills", adapters: [["agents/generic/AGENTS.md", "AGENTS.md"]] },
};

const USER_SKILLS = {
  claude: ".claude/skills",
  codex: ".agents/skills",
  openclaw: ".agents/skills",
  generic: ".agents/skills",
  pi: ".pi/agent/skills",
  gemini: ".gemini/skills",
  cursor: ".cursor/skills",
};

const USAGE = `Usage: npx arc42-skills [--scope project|user] [--target <dir>] [--agent <id|all>] [--force]

Options:
  --target <dir>        Project directory (required with --scope project).
  --agent <id|all>      Agent adapter(s) to install (default: all).
  --scope project|user  Install into the project (default) or the user config.
  --force               Overwrite existing files (default: skip them).
  -v, --version         Show the version.
  -h, --help            Show this help.
`;

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(2);
}

function expandHome(value) {
  if (value === "~") return os.homedir();
  if (value.startsWith(`~${path.sep}`) || value.startsWith("~/")) return path.join(os.homedir(), value.slice(2));
  return value;
}

function parseArgs(argv) {
  const options = { target: "", agent: "all", scope: "project", force: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--force") {
      options.force = true;
      continue;
    }
    if (arg === "-h" || arg === "--help") {
      process.stdout.write(USAGE);
      process.exit(0);
    }
    if (arg === "-v" || arg === "--version") {
      process.stdout.write(`${pkg.version}\n`);
      process.exit(0);
    }
    if (arg === "--target" || arg === "--agent" || arg === "--scope") {
      const value = argv[i + 1];
      if (value === undefined || value === "" || value.startsWith("--")) fail(`${arg} requires a value`);
      options[arg.slice(2)] = value;
      i += 1;
      continue;
    }
    fail(`Unknown argument: ${arg}\n\n${USAGE}`);
  }
  if (options.scope !== "project" && options.scope !== "user") fail("--scope must be 'project' or 'user'");
  return options;
}

const options = parseArgs(process.argv.slice(2));
const agents = options.agent === "all" ? ALL_AGENTS : [options.agent];
for (const agent of agents) {
  if (!Object.prototype.hasOwnProperty.call(PROJECT_INSTALLS, agent)) fail(`Unknown agent: ${agent}`);
}

let target = "";
if (options.scope === "project") {
  if (!options.target) fail("--target is required with --scope project");
  target = path.resolve(expandHome(options.target));
  fs.mkdirSync(target, { recursive: true });
}

let wrote = 0;
let skipped = 0;

function copyEntry(src, dest) {
  if (fs.existsSync(dest) && !options.force) {
    skipped += 1;
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (fs.existsSync(dest)) fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(src, dest, { recursive: true });
  wrote += 1;
}

function copySkills(destDir) {
  const skillsDir = path.join(ROOT, "skills");
  for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (!entry.isDirectory()) continue;
    copyEntry(path.join(skillsDir, entry.name), path.join(destDir, entry.name));
  }
}

if (options.scope === "project") {
  for (const agent of agents) {
    const install = PROJECT_INSTALLS[agent];
    copySkills(path.join(target, install.skills));
    for (const [src, dest] of install.adapters) {
      copyEntry(path.join(ROOT, src), path.join(target, dest));
    }
  }
} else {
  for (const agent of agents) {
    const skills = USER_SKILLS[agent];
    if (!skills) {
      console.error(`Agent ${agent} has no standard user-level skills folder; use --scope project`);
      continue;
    }
    copySkills(path.join(os.homedir(), skills));
  }
}

console.log(`arc42-skills installed: ${wrote} written, ${skipped} skipped (existing).`);
if (skipped > 0 && !options.force) console.log("Use --force to overwrite skipped files.");
console.log("Next: read Section 1 and fill docs/arc42/01_introduction_and_goals.md");
