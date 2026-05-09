<script lang="ts">
import ArrowBack from "$lib/components/arrow-back.svelte";
import * as Item from "$lib/components/ui/item/index.js";

let state = $state("hello world");
</script>

<div>
  <ArrowBack href="/learn/svelte" />

  <div class="flex flex-col gap-4 mt-8">
    Reactivity svelte 5 sangat sangat mirip seperti vue 3. berikut perbedaannya.

    <Item.Root variant="outline" class="bg-accent">
      <Item.Content>
        <Item.Title>1. $state vs ref()</Item.Title>
        <Item.Description>
          Tempat nyimpen data reaktif. Bedanya: Svelte nggak butuh .value.
          Langsung count++ atau user.name = 'Budi'.
        </Item.Description>
      </Item.Content>

      <Item.Content class="w-full overflow-auto">
        <Item.Title>1a. $state.raw vs shallowRef()</Item.Title>
        <Item.Description class="line-clamp-none!">
          Kapan Harus Pakai $state.raw() ? <br />
          1. Dataset gede (ribuan item di tabel/chart) = Proxy bisa bikin UI lag.
          raw lebih cepet. <br />
          2. Integrasi library eksternal yang conflict sama Proxy (misal: beberapa
          library 3D, canvas, atau state manager lama).
        </Item.Description>
      </Item.Content>
    </Item.Root>

    <Item.Root variant="outline" class="bg-accent">
      <Item.Content>
        <Item.Title>2. $derived vs computed()</Item.Title>
        <Item.Description>
          Hampir 1:1. Dua-duanya otomatis track dependency, cache hasil, dan
          cuma jalan ulang kalau dependency berubah. Harus pure (no side
          effect).
        </Item.Description>
      </Item.Content>
    </Item.Root>

    <Item.Root variant="outline" class="bg-accent">
      <Item.Content>
        <Item.Title>3. $effect vs watchEffect()</Item.Title>
        <Item.Description>
          Lebih mirip watchEffect daripada watch biasa. Langsung jalan saat
          mount, auto-track dependency, dipakai buat side effect (DOM, storage,
          analytics).
        </Item.Description>
      </Item.Content>
    </Item.Root>

    <div class="text-sm">
      <div>Contoh side by side (Svelte 5 & Vue 3)</div>
      <div class="mt-4">
        Svelte
        <pre
          class="bg-accent whitespace-pre-wrap p-4 border rounded-md text-xs text-muted-foreground">{`let count = $state(0)
  let double = $derived(count * 2)
  
  $effect(() => {
      console.log('Count: ' + count)
      localStorage.setItem('count', count)
  })  
        `}</pre>
      </div>
      <div class="mt-4">
        Vue
        <pre
          class="bg-accent whitespace-pre-wrap p-4 border rounded-md text-xs text-muted-foreground">{`const count = ref(0)
  const double = computed(() => count.value * 2)
  
  watchEffect(() => {
      console.log('Count: ' + count.value)
      localStorage.setItem('count', count.value)
  })  
        `}</pre>
      </div>
    </div>
  </div>
</div>

<style></style>
