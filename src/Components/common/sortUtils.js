// Triage générique des listes : "champ:direction" (ex: "name:asc")
export function sortBy(list, sort, accessors) {
  if (!sort) return list;

  const [field, direction] = sort.split(":");
  const getValue = accessors[field];
  if (!getValue) return list;

  const factor = direction === "desc" ? -1 : 1;
  return [...list].sort((a, b) => {
    const first = getValue(a);
    const second = getValue(b);
    if (typeof first === "number" && typeof second === "number") {
      return (first - second) * factor;
    }
    return String(first ?? "").localeCompare(String(second ?? ""), "fr") * factor;
  });
}
