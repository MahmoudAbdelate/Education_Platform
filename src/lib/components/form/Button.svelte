<script lang="ts">
  export let type: 'button' | 'submit' | 'reset' = 'button'
  export let disabled: boolean = false
  export let text: string
</script>

<button
  {type}
  {disabled}
  class="w-full cursor-pointer rounded-lg bg-primary py-3 font-semibold shadow-lg shadow-primary-hover/20 transition-all hover:bg-primary-hover active:scale-[0.98]"
>
  {text}
</button>
