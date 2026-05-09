<script lang="ts">
import { ArrowLeft01FreeIcons } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/svelte";

let { href = "/", label = "Back" }: { href?: string; label?: string } =
	$props();
</script>

<div>
  <div class="flex items-start">
    <a {href} class="flex items-center gap-2">
      <HugeiconsIcon
        icon={ArrowLeft01FreeIcons}
        size={20}
        color="currentColor"
        strokeWidth={1.5}
      />
      <span class="text-sm">{label}</span>
    </a>
  </div>
</div>

<style></style>
