<script lang="ts">
  import type { PageProps } from './$types'
  import { enhance } from '$app/forms' // for progressive enhancement
  import Button from '$lib/components/form/Button.svelte'
  import Input from '$lib/components/form/Input.svelte'
  import Label from '$lib/components/form/z_Label.svelte'

  let { data, form }: PageProps = $props()
</script>

<div class="grid h-screen place-items-center bg-slate-950">
  <div
    class="w-full max-w-md overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl"
  >
    <div class="px-8 pt-6 pb-7">
      <!-- <div class="mb-7 text-center"> -->
      <div class="mb-3 text-center">
        <h1 class="text-4xl text-white">Login</h1>
      </div>

      {#if form?.message}
        <p class="mb-3 text-[1rem] text-rose-500 text-center">{form?.message}</p>
      {/if}

      <form class="space-y-4" method="POST" use:enhance>
        <div>
          <Label text="Email Address" />
          <Input type="email" placeholder="name@company.com" name="email" required />
        </div>

        <div>
          <Label text="Password" />
          <Input type="password" placeholder="••••••••" name="password" required />
        </div>

        <div class="pt-2">
          <Button type="submit" text="Sign In" />
        </div>
      </form>
    </div>
  </div>
</div>
