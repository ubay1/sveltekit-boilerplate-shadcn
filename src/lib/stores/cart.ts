import { createDevtoolsStore } from "@ubay182/sveltekit-redux-devtools";

export interface Product {
	id: string;
	name: string;
	price: number;
	qty: number;
}

export interface CartState {
	items: Product[];
	total: number;
	loading: boolean;
	error: string | null;
}

const initialState: CartState = {
	items: [],
	total: 0,
	loading: false,
	error: null,
};

export type CartActions = {
	addItem: (product: Omit<Product, "qty">) => void;
	removeItem: (product: Omit<Product, "qty">) => void;
	clear: () => void;
	fetchCart: () => Promise<void>;
};

// 🚀 Export store yang sudah + actions + DevTools
export const cart = createDevtoolsStore<CartState, CartActions>(
	"🛒 Cart Store",
	initialState,
	({ set, update }) => ({
		addItem: (product: Omit<Product, "qty">) =>
			update((state: { items: any[]; total: number }) => {
				const existing = state.items.find((i) => i.id === product.id);
				const newTotal = state.total + product.price;

				return {
					...state,
					total: newTotal,
					items: existing
						? state.items.map((i) =>
								i.id === product.id ? { ...i, qty: i.qty + 1 } : i,
							)
						: [...state.items, { ...product, qty: 1 }],
				};
			}),

		removeItem: (product: Omit<Product, "qty">) =>
			update((state: { items: any[]; total: number }) => {
				const existing = state.items.find((i) => i.id === product.id);
				const newTotal = state.total - product.price;

				return {
					...state,
					total: newTotal,
					items: existing
						? state.items.map((i) =>
								i.id === product.id ? { ...i, qty: i.qty - 1 } : i,
							)
						: [...state.items, { ...product, qty: 1 }],
				};
			}),

		clear: () => set(initialState),

		fetchCart: async () => {
			update((s: any) => ({ ...s, loading: true, error: null }));
			try {
				const res = await fetch("/api/cart");
				if (!res.ok) throw new Error("Gagal memuat keranjang");
				const data = await res.json();
				update((s: any) => ({
					...s,
					items: data.items,
					total: data.total,
					loading: false,
				}));
			} catch (err: any) {
				update((s: any) => ({ ...s, loading: false, error: err.message }));
			}
		},
	}),
);
