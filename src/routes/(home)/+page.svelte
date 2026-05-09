<script lang="ts">
	import { type Infer, type SuperValidated, superForm } from 'sveltekit-superforms';
	import { zod4Client } from 'sveltekit-superforms/adapters';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Form from '$lib/components/ui/form/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import * as Item from '$lib/components/ui/item/index.js';
	import { type FormSchema, formSchema } from './schema';

	let { data }: { data: { form: SuperValidated<Infer<FormSchema>> } } = $props();

	// svelte-ignore state_referenced_locally
	const form = superForm(data.form, {
		validators: zod4Client(formSchema)
	});

	const { form: formData, enhance } = form;

	const list = [
		{ href: '/tanstack-query', label: 'Tanstack Query' },
		{ href: '/learn/svelte', label: 'Learn Svelte' }
	];
</script>

<div>
	<Card.Root class="mx-auto w-full max-w-sm">
		<Card.Header>
			<Card.Title class="text-2xl">Test Form</Card.Title>
			<Card.Description>Test form with sveltekit-superform & formsnap</Card.Description>
		</Card.Header>
		<Card.Content>
			<form method="POST" use:enhance>
				<Form.Field {form} name="username">
					<Form.Control>
						{#snippet children({ props })}
							<Form.Label>Username</Form.Label>
							<Input {...props} bind:value={$formData.username} placeholder="username" />
						{/snippet}
					</Form.Control>
					<Form.Description>This is your public display name.</Form.Description>
					<Form.FieldErrors />
				</Form.Field>
				<Form.Button>Submit</Form.Button>
			</form>
		</Card.Content>
	</Card.Root>

	<Item.Root class="mt-4 flex w-full max-w-sm flex-col items-start justify-start gap-2 px-2">
		{#each list as item (item.href)}
			<div class="flex w-full flex-row items-center justify-between gap-2 border-b pb-2">
				<Item.Content>
					<Item.Title>{item.label}</Item.Title>
				</Item.Content>
				<Item.Actions>
					<Button href={item.href} variant="outline" size="sm">Open</Button>
				</Item.Actions>
			</div>
		{/each}
	</Item.Root>
</div>
