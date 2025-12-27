<script lang="ts">
  export let type: string = 'text'
  export let placeholder: string = ''
  export let name: string = ''
  export let required: boolean = false
</script>

<input
  {type}
  {placeholder}
  {name}
  {required}
  class="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 placeholder-slate-500 transition-all outline-none focus:border-transparent focus:ring-2 focus:ring-primary-hover"
/>
