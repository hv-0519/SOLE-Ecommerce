<script setup>
import { ref, useId } from 'vue'
import { ArrowRight, CircleAlert, MailCheck } from 'lucide-vue-next'

const email = ref('')
const error = ref('')
const done = ref(false)
const id = useId()
const RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate() {
  if (!email.value.trim()) error.value = 'Enter your email address.'
  else if (!RE.test(email.value.trim())) error.value = 'Enter a valid email, like name@example.com.'
  else error.value = ''
  return !error.value
}
function submit() {
  if (validate()) done.value = true // Demo: nothing is sent or stored.
}
</script>

<template>
  <section class="container-x py-16 lg:py-24" aria-labelledby="nl-title">
    <div class="grid gap-10 bg-primary px-6 py-14 text-white sm:px-12 lg:grid-cols-2 lg:items-center lg:px-16 lg:py-20">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">The SOLE letter</p>
        <h2 id="nl-title" class="mt-4 text-4xl font-extrabold sm:text-5xl">First look at new drops.</h2>
        <p class="mt-4 max-w-md text-white/85">New styles, restocks and the occasional colourway story. One email a fortnight.</p>
      </div>
      <div aria-live="polite">
        <div v-if="done" class="flex items-start gap-4 border border-white/25 p-6">
          <MailCheck class="mt-0.5 size-6 shrink-0 text-accent" aria-hidden="true" />
          <div>
            <p class="font-semibold">You're on the list (demo).</p>
            <p class="mt-1 text-sm text-white/80">This is a demo — {{ email }} has not been stored or sent anywhere.</p>
          </div>
        </div>
        <form v-else novalidate @submit.prevent="submit">
          <label :for="id" class="mb-2 block text-sm font-semibold">Email address</label>
          <div class="flex flex-col gap-3 sm:flex-row">
            <input
              :id="id"
              v-model="email"
              type="email"
              inputmode="email"
              autocomplete="email"
              placeholder="name@example.com"
              :aria-invalid="!!error"
              :aria-describedby="error ? `${id}-err` : `${id}-hint`"
              class="min-h-12 flex-1 border bg-transparent px-4 text-white placeholder:text-white/55 focus:outline-none"
              :class="error ? 'border-red-300' : 'border-white/40 focus:border-white'"
              @blur="email && validate()"
            />
            <button type="submit" class="btn-accent">Subscribe <ArrowRight class="size-4" aria-hidden="true" /></button>
          </div>
          <p v-if="error" :id="`${id}-err`" class="mt-2 flex items-center gap-1.5 text-sm text-red-200">
            <CircleAlert class="size-4" aria-hidden="true" /> {{ error }}
          </p>
          <p v-else :id="`${id}-hint`" class="mt-2 text-xs text-white/65">Demo form — your email is not sent or stored.</p>
        </form>
      </div>
    </div>
  </section>
</template>
