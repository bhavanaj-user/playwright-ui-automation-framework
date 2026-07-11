/**
 * Generates a timestamp-suffixed value to guarantee uniqueness
 * when creating test data against a shared/persistent environment.
 */
export function makeUnique(base: string): string {
    return `${base}${Date.now()}`;
}