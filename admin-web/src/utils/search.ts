/**
 * Utility: Search
 * Search and list helpers.
 */

/** Checks whether any field contains the search text. */
export function matches(query: string, ...fields: string[]): boolean {
  const text = fields.join(" ").toLowerCase();
  return text.includes(query.trim().toLowerCase());
}


/** Removes duplicate values from a list. */
export function unique(list: string[]): string[] {
  return [...new Set(list)];
}


/** Converts a list of strings into dropdown items. */
export function toItems(list: string[]): string[][] {
  return list.map((option) => [option, option]);
}
