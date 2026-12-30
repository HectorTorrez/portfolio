import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useState,
} from "react";

import {
	applyTheme,
	getStoredThemePreference,
	type ResolvedTheme,
	THEME_STORAGE_KEY,
	type ThemePreference,
} from "#/lib/theme";

type ThemeContextValue = {
	preference: ThemePreference;
	resolved: ResolvedTheme;
	setPreference: (preference: ThemePreference) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
	// Start from the theme the server renders; reading the stored one here
	// would make hydration fail for returning dark-theme visitors.
	const [preference, setPreferenceState] = useState<ThemePreference>("light");
	const [resolved, setResolved] = useState<ResolvedTheme>("light");

	// themeInitScript already painted the stored theme, so only sync state to it
	useEffect(() => {
		setPreferenceState(getStoredThemePreference());
		setResolved(
			document.documentElement.dataset.theme === "dark" ? "dark" : "light",
		);
	}, []);

	useEffect(() => {
		if (preference !== "system") {
			return;
		}

		const media = window.matchMedia("(prefers-color-scheme: dark)");

		const handleChange = () => {
			setResolved(applyTheme("system"));
		};

		media.addEventListener("change", handleChange);
		return () => media.removeEventListener("change", handleChange);
	}, [preference]);

	const setPreference = (next: ThemePreference) => {
		setPreferenceState(next);
		setResolved(applyTheme(next));
		localStorage.setItem(THEME_STORAGE_KEY, next);
	};

	return (
		<ThemeContext.Provider value={{ preference, resolved, setPreference }}>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme() {
	const context = useContext(ThemeContext);

	if (!context) {
		throw new Error("useTheme must be used within ThemeProvider");
	}

	return context;
}
