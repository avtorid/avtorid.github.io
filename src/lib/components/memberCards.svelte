<script lang="ts">
  import MemberCard from "./memberCard.svelte";
  import * as Dialog from "./ui/dialog/index.ts";

  import type { MemberType} from "$lib/types.ts"
  import Button from "./ui/button/button.svelte";

  let { members }: {members: MemberType[]} = $props();
</script>

{#each members as member}
  <Dialog.Root>
    <Dialog.Trigger>
      <MemberCard member={member} />
    </Dialog.Trigger>
    <Dialog.Content class="border border-foreground">
      <Dialog.Header>
        {#if member.info}
          <section class="text-center">
            <h1 class="font-bold">{member.info.name}</h1>
            <details class="my-2 text-muted-foreground">
              <summary class="cursor-pointer">A.K.A.</summary>
              {#each member.info.aka as aka}
                <p>{aka}</p>
              {/each}
            </details>
            <p>{member.info.bio}</p>
            {#if member.info.link}
              <p class="mt-4 font-bold">Link</p>
              <Button variant="link" href={member.info.link.url}>{member.info.link.title ?? member.info.link.url}</Button>
            {/if}
          </section>
        {:else}
          <p>classified information 🤫</p>
        {/if}
      </Dialog.Header>
    </Dialog.Content>
  </Dialog.Root>
{/each}
