<script lang="ts">
import { QueryClient, QueryClientProvider } from "@tanstack/svelte-query";
import { SvelteQueryDevtools } from "@tanstack/svelte-query-devtools";
import { browser } from "$app/environment";
import favicon from "$lib/assets/favicon.svg";
import "../app.css";

let { children } = $props();

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			enabled: browser,
			staleTime: 1000 * 60 * 1, // 5 menit
		},
	},
});
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<QueryClientProvider client={queryClient}>
  <SvelteQueryDevtools />
  <main
    class="w-full max-w-sm mx-auto border shadow-md min-h-screen flex flex-col gap-4 p-4"
  >
    {@render children()}
  </main>
</QueryClientProvider>
