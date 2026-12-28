#!/usr/bin/env node

import {
  existsSync,
  readFileSync,
  mkdtempSync,
  writeFileSync,
  rmSync,
  statSync,
  readdirSync
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];

// Export inlines assets as base64; budget raised from 4MiB after audit export measured 5.71MB.
const MAX_INDEX_BYTES = 6 * 1024 * 1024;
const MAX_REPOSITORY_BYTES = 8 * 1024 * 1024;

const requiredFiles = [
  "AGENTS.md",
  "README.md",
  "index.html",
  "RELEASE.json",
  "RELEASE.schema.json",
  "THIRD_PARTY_NOTICES.md"
];

const approvedOrigins = new Set([
  "fonts.googleapis.com",
  "fonts.gstatic.com",
  "broker.emqx.io",
  "broker.hivemq.com",
  "test.mosquitto.org"
]);

const secretPatterns = [
  {
    name: "private key",
    pattern: /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/i
  },
  {
    name: "AWS access key",
    pattern: /\bAKIA[0-9A-Z]{16}\b/
  },
  {
    name: "GitHub token",
    pattern: /\bgh[pousr]_[A-Za-z0-9_]{20,}\b/
  },
  {
    name: "generic bearer token",
    pattern: /\bBearer\s+[A-Za-z0-9._~+/=-]{24,}\b/i
  },
  {
    name: "generic API key assignment",
    pattern: /\b(?:api[_-]?key|secret|access[_-]?token)\s*[:=]\s*["'][^"'\n]{16,}["']/i
  }
];

function fail(message) {
  failures.push(message);
}

function readRepoFile(relativePath) {
  const absolutePath = join(root, relativePath);
  if (!existsSync(absolutePath)) {
    fail(`missing required file: ${relativePath}`);
    return "";
  }
  return readFileSync(absolutePath, "utf8");
}

function walkFiles(directory) {
  const result = [];
  const entries = readdirSync(directory, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;

    const absolutePath = join(directory, entry.name);
    if (entry.isDirectory()) {
      result.push(...walkFiles(absolutePath));
    } else {
      result.push(absolutePath);
    }
  }

  return result;
}

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

function parseJson(relativePath, source) {
  try {
    return JSON.parse(source);
  } catch (error) {
    fail(`${relativePath} is not valid JSON: ${error.message}`);
    return null;
  }
}

for (const file of requiredFiles) {
  readRepoFile(file);
}

const htmlPath = join(root, "index.html");
const releasePath = join(root, "RELEASE.json");
const schemaPath = join(root, "RELEASE.schema.json");

let html = "";
let release = null;
let schema = null;

if (existsSync(htmlPath)) {
  html = readFileSync(htmlPath, "utf8");
  const htmlBytes = statSync(htmlPath).size;

  if (!/^<!doctype html>/i.test(html)) {
    fail("index.html must begin with a doctype");
  }

  if (!/<html\b[^>]*>/i.test(html) || !/<\/html>/i.test(html)) {
    fail("index.html is missing html boundaries");
  }

  if (!/<head\b[^>]*>/i.test(html) || !/<body\b[^>]*>/i.test(html)) {
    fail("index.html is missing head/body");
  }

  if (!/<title>[^<]+<\/title>/i.test(html)) {
    fail("index.html is missing a non-empty title");
  }

  for (const id of ["gl", "launchBtn", "hangar"]) {
    if (!new RegExp(`\\bid=["']${id}["']`, "i").test(html)) {
      fail(`index.html is missing required id: ${id}`);
    }
  }

  if (htmlBytes > MAX_INDEX_BYTES) {
    fail(`index.html exceeds ${MAX_INDEX_BYTES} bytes: ${htmlBytes}`);
  }

  const openingScripts = [...html.matchAll(/<script\b[^>]*>/gi)];
  const closingScripts = [...html.matchAll(/<\/script>/gi)];

  if (openingScripts.length !== closingScripts.length) {
    fail(
      `script tag count mismatch: ${openingScripts.length} opening, ${closingScripts.length} closing`
    );
  }

  // Check every inline JavaScript block without executing browser-dependent code.
  const temporaryDirectory = mkdtempSync(join(tmpdir(), "elite-combat-check-"));

  try {
    const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];

    scripts.forEach((match, index) => {
      const scriptPath = join(temporaryDirectory, `inline-${index}.js`);
      writeFileSync(scriptPath, match[1]);

      const result = spawnSync(process.execPath, ["--check", scriptPath], {
        encoding: "utf8"
      });

      if (result.status !== 0) {
        const detail = result.stderr?.trim() || result.stdout?.trim() || "unknown syntax error";
        fail(`inline script ${index} failed node --check: ${detail}`);
      }
    });
  } finally {
    rmSync(temporaryDirectory, { recursive: true, force: true });
  }

  // Reject unapproved remote origins in HTML URLs.
  const urls = [...html.matchAll(/\b(?:https?|wss?):\/\/([a-z0-9-]+(?:\.[a-z0-9-]+)+)/gi)];

  for (const match of urls) {
    const hostname = match[1].toLowerCase().split(":")[0];

    if (!approvedOrigins.has(hostname)) {
      fail(`unapproved external origin in index.html: ${hostname}`);
    }
  }

  // Check requested known origins remain present and HTTPS-only.
  for (const origin of [
    "https://fonts.googleapis.com",
    "wss://broker.emqx.io",
    "wss://broker.hivemq.com",
    "wss://test.mosquitto.org"
  ]) {
    if (!html.includes(origin)) {
      fail(`expected approved origin is missing from index.html: ${origin}`);
    }
  }
}

if (existsSync(releasePath)) {
  release = parseJson("RELEASE.json", readFileSync(releasePath, "utf8"));
}

if (existsSync(schemaPath)) {
  schema = parseJson("RELEASE.schema.json", readFileSync(schemaPath, "utf8"));
}

if (release) {
  if (release.schema_version !== 1) {
    fail("RELEASE.json schema_version must be 1");
  }

  if (release.project !== "Elite Combat") {
    fail("RELEASE.json project must be Elite Combat");
  }

  if (release.canonical_source?.platform !== "Muse Space") {
    fail("RELEASE.json canonical_source.platform must be Muse Space");
  }

  if (release.canonical_source?.slug !== "starcombat-clone") {
    fail("RELEASE.json canonical_source.slug must be starcombat-clone");
  }

  if (release.runtime?.three_js !== "r186") {
    fail("RELEASE.json runtime.three_js must be r186");
  }

  if (release.runtime?.browser_storage_key !== "starcombat-clone:v1:progress") {
    fail("RELEASE.json browser_storage_key changed unexpectedly");
  }

  if (!release.stale_build_warning) {
    fail("RELEASE.json must contain stale_build_warning");
  }

  if (existsSync(htmlPath)) {
    const bytes = readFileSync(htmlPath);
    const actualHash = sha256(bytes);
    const declaredHash = release.artifact?.index_html_sha256;

    if (declaredHash !== actualHash) {
      fail(
        `RELEASE.json index_html_sha256 mismatch: declared ${declaredHash}, actual ${actualHash}`
      );
    }

    if (release.artifact?.index_html_bytes !== bytes.length) {
      fail(
        `RELEASE.json index_html_bytes mismatch: declared ${release.artifact?.index_html_bytes}, actual ${bytes.length}`
      );
    }
  }
}

if (!schema) {
  fail("RELEASE.schema.json could not be parsed");
} else if (schema.$schema !== "https://json-schema.org/draft/2020-12/schema") {
  fail("RELEASE.schema.json must target JSON Schema 2020-12");
}

// Secret-pattern scan across text-like repository files.
for (const absolutePath of walkFiles(root)) {
  const relativePath = absolutePath.slice(root.length + 1);

  if (
    relativePath.endsWith(".png") ||
    relativePath.endsWith(".jpg") ||
    relativePath.endsWith(".jpeg") ||
    relativePath.endsWith(".webp") ||
    relativePath.endsWith(".gif") ||
    relativePath.endsWith(".woff") ||
    relativePath.endsWith(".woff2") ||
    relativePath.endsWith(".mp3") ||
    relativePath.endsWith(".wav")
  ) {
    continue;
  }

  let source;
  try {
    source = readFileSync(absolutePath, "utf8");
  } catch {
    continue;
  }

  for (const secret of secretPatterns) {
    if (secret.pattern.test(source)) {
      fail(`possible ${secret.name} found in ${relativePath}`);
    }
  }
}

// Repository-wide size budget.
const repositoryBytes = walkFiles(root).reduce(
  (total, absolutePath) => total + statSync(absolutePath).size,
  0
);

if (repositoryBytes > MAX_REPOSITORY_BYTES) {
  fail(`repository exceeds ${MAX_REPOSITORY_BYTES} bytes: ${repositoryBytes}`);
}

if (failures.length > 0) {
  console.error("Repository checks failed:");

  for (const failure of failures) {
    console.error(`- ${failure}`);
  }

  process.exit(1);
}

console.log("Static repository checks passed.");
console.log("Browser, WebGL, physical-device, performance, and multiplayer behavior were not tested.");
