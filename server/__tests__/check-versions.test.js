// Node built-in test (node --test, no extra packages): reads each lock file
// and asserts every fixed package is at or above its safe minimum version.
// Also covers the package.json range bumps and that the dev proxy stays.

const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const assert = require("node:assert/strict");

const ROOT = join(__dirname, "..", "..");

// Minimum safe versions derived from the fixes made
const RULES = {
  "client/package-lock.json": {
    axios: "1.21.2",
    vite: "7.0.0",
    nanoid: "3.3.8",
    postcss: "8.4.47",
    "source-map-js": "1.2.1",
    esbuild: "0.25.0",
    "@vitejs/plugin-react": "5.0.8",
    "react-router": "7.18.3",
  },
  "server/package-lock.json": {
    axios: "1.21.2",
    "proxy-addr": "2.0.8",
    "path-to-regexp": "0.1.13",
  },
};

// package.json dependency ranges that were bumped to the safe minimums
const PKG_RULES = {
  "client/package.json": {
    dependencies: { axios: "1.21.2" },
    devDependencies: {
      vite: "7.0.0",
      "@vitejs/plugin-react": "5.0.8",
    },
  },
  "server/package.json": {
    dependencies: {
      axios: "1.21.2",
      mongoose: "9.0.0",
      mongodb: "7.8.0",
      "proxy-addr": "2.0.8",
      "path-to-regexp": "0.1.13",
    },
  },
};

function parseVersions(lockPath) {
  const lock = JSON.parse(readFileSync(lockPath, "utf8"));
  const versions = {};
  for (const [key, val] of Object.entries(lock.packages ?? {})) {
    const name = key.replace(/^.*node_modules\//, "");
    // keep the lowest version if the package appears multiple times
    if (!versions[name] || semverLt(val.version, versions[name])) {
      versions[name] = val.version;
    }
  }
  return versions;
}

function specMin(spec) {
  return spec.replace(/^[^0-9]*/, "");
}

// Minimal semver comparison (no extra packages needed)
function semverLt(a, b) {
  const pa = a.replace(/[^0-9.]/g, "").split(".").map(Number);
  const pb = b.replace(/[^0-9.]/g, "").split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] ?? 0) < (pb[i] ?? 0)) return true;
    if ((pa[i] ?? 0) > (pb[i] ?? 0)) return false;
  }
  return false;
}

for (const [lockFile, rules] of Object.entries(RULES)) {
  const versions = parseVersions(join(ROOT, lockFile));
  for (const [pkg, minVer] of Object.entries(rules)) {
    test(`${lockFile}: ${pkg} >= ${minVer}`, () => {
      const actual = versions[pkg];
      assert.ok(actual, `${pkg} not found in ${lockFile}`);
      assert.ok(
        !semverLt(actual, minVer),
        `${pkg} is ${actual}, need >= ${minVer}`
      );
    });
  }
}

for (const [pkgFile, sections] of Object.entries(PKG_RULES)) {
  const pkg = JSON.parse(readFileSync(join(ROOT, pkgFile), "utf8"));
  for (const [section, rules] of Object.entries(sections)) {
    for (const [dep, minVer] of Object.entries(rules)) {
      test(`${pkgFile} ${section}.${dep} >= ${minVer}`, () => {
        const spec = pkg[section]?.[dep];
        assert.ok(spec, `${dep} not found in ${pkgFile} ${section}`);
        assert.ok(
          !semverLt(specMin(spec), minVer),
          `${dep} is ${spec}, need >= ${minVer}`
        );
      });
    }
  }
}

// client/vite.config.js: dev proxy block replaced with build.cssTarget
test("client/vite.config.js: keeps the dev proxy to the server", () => {
  const src = readFileSync(join(ROOT, "client/vite.config.js"), "utf8");
  assert.ok(src.includes("'/api'") && src.includes("target: 'http://localhost:5000'"));
});
