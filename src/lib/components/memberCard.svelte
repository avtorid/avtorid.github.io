<script lang="ts">
  import * as Card from "./ui/card/index.ts";
  import Badge from "./ui/badge/badge.svelte";

  import type { MemberType } from "$lib/types.ts";


  let {member}: { member: MemberType} = $props()
</script>

<Card.Root class="w-88 hover:-translate-y-2 hover:rotate-0 border hover:border-foreground hover:scale-[1.03]">
  <img src={member.image} alt={member.name + "'s image"} />
  <Card.Header class="text-start">
    <Card.Title>{member.name}</Card.Title>
    <Card.Description>{member.desc}</Card.Description>
    <Card.Action>
      <Badge>{member.title}</Badge>
    </Card.Action>
  </Card.Header>
  <Card.Content>
    <p class="text-wrap">{member.text}</p>
  </Card.Content>
</Card.Root>
