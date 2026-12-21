import fs from "node:fs";
import path from "node:path";

// Every value a registry row carries must be selectable in the filter above
// it, and every filter link elsewhere on the site must name a value that
// control offers. A <select> handed a value it does not contain clears
// itself silently, so the reader gets the whole registry while the link or
// the row promised a specific set. The options are derived from the records
// (src/lib/filter-options.ts); this check reads the built HTML so a future
// change that narrows them again fails the build instead of shipping.
const FIELDS = [
  { parameter: "type", selectId: "incident-type", rowAttribute: "data-type" },
  { parameter: "attack", selectId: "incident-attack", rowAttribute: "data-attack" },
  { parameter: "recovery", selectId: "incident-recovery", rowAttribute: "data-recovery" },
  { parameter: "reimbursement", selectId: "incident-reimbursement", rowAttribute: "data-reimbursement" },
  { parameter: "restart", selectId: "incident-restart", rowAttribute: "data-restart" },
  { parameter: "outcome", selectId: "incident-outcome", rowAttribute: "data-outcome" }
];

function readIfPresent(file) {
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
}

function htmlFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...htmlFiles(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

export function checkFilterCoverage(distDir = path.join(process.cwd(), "dist")) {
  const errors = [];
  const registry = readIfPresent(path.join(distDir, "incidents", "index.html"));
  if (!registry) return { errors: ["filter coverage: dist/incidents/index.html is missing"], summary: {} };

  const offered = new Map();
  for (const field of FIELDS) {
    const select = registry.match(new RegExp(`<select[^>]*id="${field.selectId}"[^>]*>([\\s\\S]*?)</select>`));
    if (!select) {
      errors.push(`filter coverage: #${field.selectId} not found in the incident registry`);
      continue;
    }
    const options = new Set([...select[1].matchAll(/<option[^>]*value="([^"]*)"/g)].map((m) => m[1]).filter(Boolean));
    offered.set(field.parameter, options);

    const rowValues = new Map();
    for (const match of registry.matchAll(new RegExp(`${field.rowAttribute}="([^"]*)"`, "g"))) {
      rowValues.set(match[1], (rowValues.get(match[1]) ?? 0) + 1);
    }
    if (rowValues.size === 0) errors.push(`filter coverage: no ${field.rowAttribute} rows in the incident registry`);
    for (const [value, count] of rowValues) {
      if (!options.has(value)) {
        errors.push(`filter coverage: ${count} incident row(s) carry ${field.rowAttribute}="${value}", which #${field.selectId} does not offer`);
      }
    }
  }

  let filterLinks = 0;
  for (const file of htmlFiles(distDir)) {
    const html = fs.readFileSync(file, "utf8");
    for (const match of html.matchAll(/href="\/incidents\/\?([^"#]*)"/g)) {
      const params = new URLSearchParams(match[1].replaceAll("&amp;", "&"));
      for (const [parameter, value] of params) {
        if (!offered.has(parameter)) continue;
        filterLinks += 1;
        if (!offered.get(parameter).has(value)) {
          errors.push(`filter coverage: ${path.relative(distDir, file)} links to ?${parameter}=${value}, which the incident filter does not offer`);
        }
      }
    }
  }

  return {
    errors,
    summary: {
      fields: offered.size,
      options: [...offered.values()].reduce((sum, set) => sum + set.size, 0),
      filterLinks
    }
  };
}
