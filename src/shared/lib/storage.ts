export const loadJson = <T>(key: string): T | null => {
	try {
		const raw = localStorage.getItem(key);
		return raw ? (JSON.parse(raw) as T) : null;
	} catch (e) {
		console.error('error saving to localStorage', e);
		return null;
	}
};

export const saveJson = (key: string, value: unknown): void => {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch (e) {
		console.error('error saving to localStorage', e);
	}
};
