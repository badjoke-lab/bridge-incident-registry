import { registryData } from "./data";
import {
  attackVectorCategories,
  currentOutcomes,
  incidentTypes,
  recoveryStatuses,
  reimbursementStatuses,
  restartStatuses
} from "./enums";
import type { IncidentCase } from "./types";

// The values a filter control must offer: every value the canonical records
// actually carry, with the declared target vocabulary keeping its declared
// order first and the rest sorted after it. Declared values that no record
// uses are left out, since an option that can only ever return an empty
// registry tells the reader nothing and the registry page is the largest
// page on the site.
//
// The schema validator treats those extra values as migration values rather
// than errors (scripts/validate-schema-enums.mjs), and the record pages and
// statistics already display them as recorded. Offering only the declared
// list left them unreachable through the filter: no option could select
// them, and a link that handed the filter such a value would have the
// <select> silently clear itself and show the whole registry instead of the
// set the link promised. Deriving the options from the records keeps the
// control able to represent whatever the registry contains, without
// changing the target vocabulary, the schema, or any record.
function offeredValues(
  declared: readonly string[],
  key: (incident: IncidentCase) => string | null | undefined
): string[] {
  const recorded = new Set<string>();
  for (const incident of registryData.incidents) {
    recorded.add(key(incident) ?? "unknown");
  }
  const extras = [...recorded].filter((value) => !declared.includes(value)).sort();
  return [...declared.filter((value) => recorded.has(value)), ...extras];
}

export const incidentFilterOptions = {
  type: offeredValues(incidentTypes, (incident) => incident.incident_type),
  attack: offeredValues(attackVectorCategories, (incident) => incident.attack_vector_category),
  recovery: offeredValues(recoveryStatuses, (incident) => incident.recovery_status),
  reimbursement: offeredValues(reimbursementStatuses, (incident) => incident.reimbursement_status),
  restart: offeredValues(restartStatuses, (incident) => incident.restart_status),
  outcome: offeredValues(currentOutcomes, (incident) => incident.current_outcome)
};
