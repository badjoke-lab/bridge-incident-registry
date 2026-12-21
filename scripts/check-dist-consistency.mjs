import process from "node:process";
import { checkDistConsistency } from "./lib/dist-consistency.mjs";
import { checkSeriesDistConsistency } from "./lib/series-dist-consistency.mjs";
import { checkFilterCoverage } from "./lib/filter-coverage.mjs";

const result = checkDistConsistency();
const seriesResult = checkSeriesDistConsistency();
const filterResult = checkFilterCoverage();
const errors = [...result.errors, ...seriesResult.errors, ...filterResult.errors];
if (errors.length > 0) {
  console.error("Post-build consistency check failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("Post-build consistency check passed.");
console.log(`Records: ${result.summary.bridges} bridges, ${result.summary.incidents} incidents, ${result.summary.events} events, ${result.summary.evidence} evidence sources.`);
console.log(`Published: ${result.summary.routes} canonical HTML routes across ${result.summary.files} files.`);
console.log(`Series dist equality: ${seriesResult.files} files.`);
console.log(`Filter coverage: ${filterResult.summary.fields} incident filter fields, ${filterResult.summary.options} offered values, ${filterResult.summary.filterLinks} filter links, all representable.`);
