<script lang="ts">
	import { createQuery } from '@tanstack/svelte-query';
	import * as Card from '$lib/components/ui/card';

	const query = createQuery(() => ({
		queryKey: ['todos'],
		queryFn: async () => {
			const res = await fetch('https://jsonplaceholder.typicode.com/todos');
			return res.json();
		}
	}));
</script>

<div class="m-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
	{#if query.status === 'pending'}
		<Card.Root class="mb-2">
			<Card.Header>
				<Card.Title>Loading...</Card.Title>
			</Card.Header>
			<Card.Content>
				<p>Loading...</p>
			</Card.Content>
		</Card.Root>
	{:else if query.status === 'error'}
		<Card.Root class="mb-2">
			<Card.Header>
				<Card.Title>Error</Card.Title>
			</Card.Header>
			<Card.Content>
				<p>{query.error?.message}</p>
			</Card.Content>
		</Card.Root>
	{:else}
		{#each query.data as todo (todo.id)}
			<Card.Root class="mb-2">
				<Card.Header>
					<Card.Title>{todo.title}</Card.Title>
				</Card.Header>
				<Card.Content>
					<p>{todo.completed ? 'Completed' : 'Not Completed'}</p>
				</Card.Content>
			</Card.Root>
		{/each}
	{/if}
</div>
