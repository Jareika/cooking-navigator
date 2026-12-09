export function isDisplayOnlyUnit(
  unit: string | undefined,
  displayOnlyUnits: Iterable<string>,
): boolean {
  if (!unit?.trim()) {
    return false;
  }

  const normalizedUnit = normalizeUnit(unit);

  for (const configuredUnit of displayOnlyUnits) {
    if (normalizeUnit(configuredUnit) === normalizedUnit) {
      return true;
    }
  }

  return false;
}

function normalizeUnit(unit: string): string {
  return unit.trim().toLocaleLowerCase();
}