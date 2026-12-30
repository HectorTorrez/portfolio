export const sectionIds = ["projects", "experience", "stack"] as const;

export type SectionId = (typeof sectionIds)[number];

export function isSectionId(value: string | null): value is SectionId {
	return value !== null && (sectionIds as readonly string[]).includes(value);
}
