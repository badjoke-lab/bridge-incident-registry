import type { IncidentCase } from "./types";

export interface StatGroup {
  value: string;
  incidents: IncidentCase[];
}

export const byIncidentDate = (a: IncidentCase, b: IncidentCase) =>
  a.incident_date.localeCompare(b.incident_date) || a.slug.localeCompare(b.slug);

// Group incidents by one canonical field, in the same order the count tables
// have always used (largest first, then the raw value), so a table row and
// the list of records behind it are derived from one grouping and cannot
// disagree about either the count or the order.
export function groupIncidents(
  incidents: IncidentCase[],
  key: (incident: IncidentCase) => string | null | undefined
): StatGroup[] {
  const groups = new Map<string, IncidentCase[]>();
  for (const incident of incidents) {
    const value = key(incident) || "unknown";
    const group = groups.get(value) ?? [];
    group.push(incident);
    groups.set(value, group);
  }
  return [...groups.entries()]
    .map(([value, grouped]) => ({ value, incidents: [...grouped].sort(byIncidentDate) }))
    .sort((a, b) => b.incidents.length - a.incidents.length || a.value.localeCompare(b.value));
}

// A link into the incident registry's own filter, but only when that filter
// can actually represent the value. Callers pass the options the toolbar
// really offers (src/lib/filter-options.ts, derived from the records), so
// every recorded value qualifies today; the guard stays because handing the
// filter a value its <select> does not contain would silently clear the
// control and show the whole registry instead of this set.
export function incidentFilterHref(
  parameter: string,
  value: string,
  offeredValues: readonly string[]
): string | undefined {
  return offeredValues.includes(value)
    ? `/incidents/?${parameter}=${encodeURIComponent(value)}`
    : undefined;
}
