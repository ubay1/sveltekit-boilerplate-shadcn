<script lang="ts">
  import ArrowBack from "$lib/components/arrow-back.svelte";
  import { Button } from "$lib/components/ui/button/index.js";
  import * as Item from "$lib/components/ui/item/index.js";

  const list = [
    { href: "/learn/svelte/reactivity", label: "Reactivity" },
    { href: "/learn/svelte/store", label: "Store With Redux" },
  ];
</script>

<div>
  <ArrowBack />

  <Item.Root
    class="flex flex-col items-start justify-start gap-2 w-full mt-4 px-2"
  >
    {#each list as item (item.href)}
      <div
        class="flex flex-row items-center justify-between pb-2 gap-2 border-b w-full"
      >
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

<style></style>
