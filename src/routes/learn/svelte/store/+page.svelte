<script lang="ts">
	import ArrowBack from '$lib/components/arrow-back.svelte';
	import { Button } from '$lib/components/ui/button';
	import { cart } from '$lib/stores/cart';

	// Auto-subscription Svelte 5 tetap jalan
	let isLoading = $derived($cart.loading);
	let error = $derived($cart.error);

	type Product = {
		id: string;
		name: string;
		price: number;
	};

	function handleAdd(item: Product) {
		// Panggil action langsung (tipe aman)
		cart.addItem({ id: item.id, name: item.name, price: item.price });
	}

	function handleRemove(item: Product) {
		// Panggil action langsung (tipe aman)
		cart.removeItem({ id: item.id, name: item.name, price: item.price });
	}
</script>

<div>
	<ArrowBack href="/learn/svelte" />

	<div class="mt-8">
		{#if isLoading}
			<p class="text-muted-foreground">Memuat keranjang...</p>
		{:else if error}
			<p class="rounded bg-red-50 p-2 text-red-500">⚠️ {error}</p>
		{:else}
			<ul class="mb-4 space-y-2">
				{#each $cart.items as item (item.id)}
					<li class="flex items-center justify-between border-b py-2">
						<span>{item.name} × {item.qty}</span>
						<div class="flex items-center gap-1">
							<button
								onclick={() => handleRemove(item)}
								class="bg-muted p-2 text-red-500 hover:text-red-700"
							>
								-
							</button>
							<button
								onclick={() => handleAdd(item)}
								class="bg-muted p-2 text-muted-foreground hover:text-muted-foreground/80"
							>
								+
							</button>
						</div>
					</li>
				{/each}
				{#if $cart.items.length === 0}
					<p class="text-sm text-muted-foreground">Keranjang masih kosong.</p>
				{/if}
			</ul>
			<p class="mb-4 text-lg font-semibold">
				Total: Rp {$cart.total.toLocaleString()}
			</p>
		{/if}

		<div class="flex gap-2">
			{#if $cart.items.length === 0}
				<Button onclick={() => handleAdd({ id: 'p1', name: 'Kopi Susu', price: 15000 })}
					>Tambah Kopi</Button
				>
			{/if}
			<Button variant="outline" onclick={() => cart.clear()}>Kosongkan</Button>
		</div>
	</div>
</div>
