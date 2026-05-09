import { writable } from "svelte/store";
import { reduxify } from "svelte-reduxify";

const env = import.meta.env;

// Helper function to add store name in Redux DevTools
function namedReduxify<T>(store: T, name: string): T {
	if (
		typeof window !== "undefined" &&
		(window as any).__REDUX_DEVTOOLS_EXTENSION__
	) {
		const ext = (window as any).__REDUX_DEVTOOLS_EXTENSION__;
		const originalConnect = ext.connect;
		// Monkey-patch connect to pass the name
		ext.connect = (options: any) =>
			originalConnect.call(ext, { ...options, name });
		const reduxifiedStore = reduxify(store);
		// Restore original connect
		ext.connect = originalConnect;
		return reduxifiedStore;
	}
	return reduxify(store);
}

function createMenu() {
	const { subscribe, set, update } = writable({
		name: "jhon doe",
		age: 20,
		isIndonesian: true,
	});

	const dataStore = {
		update,
		subscribe,
		setName: (value: string) => {
			update((items) => {
				return {
					...items,
					name: value,
				};
			});
		},
		setAge: (value: number) => {
			update((items) => {
				return {
					...items,
					age: value,
				};
			});
		},
		setIsIndonesian: (value: boolean) => {
			update((items) => {
				return {
					...items,
					isIndonesian: value,
				};
			});
		},
		reset: () =>
			set({
				name: "jhon doe",
				age: 20,
				isIndonesian: true,
			}),
	};

	if (env.DEV) {
		return namedReduxify(dataStore, "Example");
	} else {
		return dataStore;
	}
}
export const menu = createMenu();
