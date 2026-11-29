import { Moon, Sun } from "lucide-react";

import { getNextThemePreference } from "#/lib/theme";

import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
	const { ui } = useLocaleContent();
	const { resolved, setPreference } = useTheme();

	const next = getNextThemePreference(resolved);
	const currentLabel = resolved === "dark" ? ui.theme.dark : ui.theme.light;
	const nextLabel = next === "dark" ? ui.theme.dark : ui.theme.light;
	const Icon = resolved === "dark" ? Sun : Moon;

	return (
		<button
			type="button"
			onClick={() => setPreference(next)}
			aria-label={ui.theme.switchLabel(currentLabel, nextLabel)}
			title={ui.theme.switchTitle(currentLabel, nextLabel)}
			className={`pressable pressable-fade inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center text-text-muted hover:text-text-primary ${focusRing}`}
		>
			<Icon key={resolved} aria-hidden className="icon-swap-in size-4" />
		</button>
	);
}
