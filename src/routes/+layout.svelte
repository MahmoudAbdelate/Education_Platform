<script lang="ts">
  import './layout.css'
  import favicon from '$lib/assets/favicon.svg'

  let { children } = $props()
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div
  class="min-h-screen bg-gray-800 font-['Open+Sans','Tajawal',sans-serif] font-medium text-white"
>
  {@render children()}
</div>
