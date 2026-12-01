<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { CircleAlert, Lock, LoaderCircle, ShoppingBag } from 'lucide-vue-next'
import OrderTotals from '../components/cart/OrderTotals.vue'
import EmptyState from '../components/ui/EmptyState.vue'
import { formatINR, saveJSON } from '../lib/format'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
const router = useRouter()

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Madhya Pradesh', 'Maharashtra',
  'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands', 'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu', 'Lakshadweep',
]

const form = reactive({ email: '', phone: '', firstName: '', lastName: '', address1: '', address2: '', city: '', state: '', pin: '', delivery: 'standard' })
const errors = reactive({})
const submitting = ref(false)
const summary = ref(null)
const showSummary = ref(false)

const FIELDS = {
  email: { label: 'Email', test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Enter a valid email, like name@example.com.' },
  phone: { label: 'Mobile number', test: (v) => /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '').replace(/^(\+91|0)/, '')) || 'Enter a 10-digit Indian mobile number.' },
  firstName: { label: 'First name', test: (v) => v.trim().length > 0 || 'Enter your first name.' },
  lastName: { label: 'Last name', test: (v) => v.trim().length > 0 || 'Enter your last name.' },
  address1: { label: 'Address', test: (v) => v.trim().length >= 5 || 'Enter your house number and street.' },
  city: { label: 'City', test: (v) => v.trim().length > 1 || 'Enter your city.' },
  state: { label: 'State', test: (v) => !!v || 'Choose your state or union territory.' },
  pin: { label: 'PIN code', test: (v) => /^[1-9]\d{5}$/.test(v.trim()) || 'Enter a 6-digit PIN code.' },
}

function check(name) {
  const res = FIELDS[name].test(form[name] || '')
  errors[name] = res === true ? '' : res
  return res === true
}
const blur = (name) => form[name] !== '' && check(name)
const errorList = computed(() => Object.keys(FIELDS).filter((k) => errors[k]))

const expressFee = 99
const total = computed(() => cart.total + (form.delivery === 'express' ? expressFee : 0))

async function submit() {
  const ok = Object.keys(FIELDS).map(check).every(Boolean)
  if (!ok) {
    await nextTick()
    summary.value?.focus()
    return
  }
  submitting.value = true
  await new Promise((r) => setTimeout(r, 1200)) // simulated processing
  const orderId = `SOLE-${Date.now().toString(36).toUpperCase().slice(-6)}`
  saveJSON('sole.lastOrder', {
    id: orderId,
    placedAt: new Date().toISOString(),
    name: `${form.firstName} ${form.lastName}`,
    email: form.email,
    city: form.city,
    state: form.state,
    delivery: form.delivery,
    items: cart.items.map((i) => ({ id: i.id, name: i.product.name, size: i.size, qty: i.qty, price: i.product.price, image: i.product.images.details[1] })),
    subtotal: cart.subtotal,
    shipping: cart.shipping + (form.delivery === 'express' ? expressFee : 0),
    total: total.value,
  })
  cart.clear()
  router.replace({ name: 'order', params: { orderId } })
}

const fieldClass = (n) => ['field', errors[n] ? '!border-danger' : '']
</script>

<template>
  <div class="container-x pt-10 lg:pt-14">
    <div class="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-8">
      <h1 class="text-4xl font-bold sm:text-5xl lg:text-6xl">Checkout</h1>
      <span class="demo-tag !text-xs"><Lock class="size-3" aria-hidden="true" /> Demo checkout · no payment taken</span>
    </div>

    <EmptyState v-if="!cart.items.length" :icon="ShoppingBag" title="Your bag is empty" body="Add a style to your bag before checking out.">
      <RouterLink to="/shop" class="btn-primary">Shop styles</RouterLink>
    </EmptyState>

    <div v-else class="grid gap-12 pt-8 lg:grid-cols-12">
      <form class="space-y-10 lg:col-span-7" novalidate @submit.prevent="submit">
        <div
          v-if="errorList.length"
          ref="summary"
          tabindex="-1"
          role="alert"
          aria-labelledby="err-title"
          class="border-l-4 border-danger bg-danger-soft p-5"
        >
          <h2 id="err-title" class="flex items-center gap-2 font-sans text-base font-bold tracking-normal text-danger">
            <CircleAlert class="size-5" aria-hidden="true" /> Please fix {{ errorList.length }} {{ errorList.length === 1 ? 'field' : 'fields' }}
          </h2>
          <ul class="mt-2 list-disc space-y-1 pl-6 text-sm">
            <li v-for="k in errorList" :key="k"><a :href="`#f-${k}`" class="underline underline-offset-2">{{ FIELDS[k].label }}: {{ errors[k] }}</a></li>
          </ul>
        </div>

        <fieldset>
          <legend class="mb-5 flex items-center gap-3 text-xl font-bold"><span class="grid size-8 place-items-center rounded-full bg-primary font-sans text-sm text-on-primary">1</span> Contact</legend>
          <div class="grid gap-5 sm:grid-cols-2">
            <div>
              <label for="f-email" class="label">Email</label>
              <input id="f-email" v-model="form.email" type="email" inputmode="email" autocomplete="email" :class="fieldClass('email')" :aria-invalid="!!errors.email" :aria-describedby="errors.email ? 'e-email' : undefined" @blur="blur('email')" />
              <p v-if="errors.email" id="e-email" class="mt-1.5 text-sm text-danger">{{ errors.email }}</p>
            </div>
            <div>
              <label for="f-phone" class="label">Mobile number</label>
              <input id="f-phone" v-model="form.phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="98765 43210" :class="fieldClass('phone')" :aria-invalid="!!errors.phone" :aria-describedby="errors.phone ? 'e-phone' : 'h-phone'" @blur="blur('phone')" />
              <p v-if="errors.phone" id="e-phone" class="mt-1.5 text-sm text-danger">{{ errors.phone }}</p>
              <p v-else id="h-phone" class="mt-1.5 text-xs text-muted-ink">For delivery updates (demo — not used).</p>
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend class="mb-5 flex items-center gap-3 text-xl font-bold"><span class="grid size-8 place-items-center rounded-full bg-primary font-sans text-sm text-on-primary">2</span> Delivery address</legend>
          <div class="grid gap-5 sm:grid-cols-2">
            <div>
              <label for="f-firstName" class="label">First name</label>
              <input id="f-firstName" v-model="form.firstName" autocomplete="given-name" :class="fieldClass('firstName')" :aria-invalid="!!errors.firstName" :aria-describedby="errors.firstName ? 'e-firstName' : undefined" @blur="blur('firstName')" />
              <p v-if="errors.firstName" id="e-firstName" class="mt-1.5 text-sm text-danger">{{ errors.firstName }}</p>
            </div>
            <div>
              <label for="f-lastName" class="label">Last name</label>
              <input id="f-lastName" v-model="form.lastName" autocomplete="family-name" :class="fieldClass('lastName')" :aria-invalid="!!errors.lastName" :aria-describedby="errors.lastName ? 'e-lastName' : undefined" @blur="blur('lastName')" />
              <p v-if="errors.lastName" id="e-lastName" class="mt-1.5 text-sm text-danger">{{ errors.lastName }}</p>
            </div>
            <div class="sm:col-span-2">
              <label for="f-address1" class="label">Address</label>
              <input id="f-address1" v-model="form.address1" autocomplete="address-line1" placeholder="House no., building, street" :class="fieldClass('address1')" :aria-invalid="!!errors.address1" :aria-describedby="errors.address1 ? 'e-address1' : undefined" @blur="blur('address1')" />
              <p v-if="errors.address1" id="e-address1" class="mt-1.5 text-sm text-danger">{{ errors.address1 }}</p>
            </div>
            <div class="sm:col-span-2">
              <label for="f-address2" class="label">Apartment, landmark <span class="font-normal text-muted-ink">(optional)</span></label>
              <input id="f-address2" v-model="form.address2" autocomplete="address-line2" class="field" />
            </div>
            <div>
              <label for="f-city" class="label">City</label>
              <input id="f-city" v-model="form.city" autocomplete="address-level2" :class="fieldClass('city')" :aria-invalid="!!errors.city" :aria-describedby="errors.city ? 'e-city' : undefined" @blur="blur('city')" />
              <p v-if="errors.city" id="e-city" class="mt-1.5 text-sm text-danger">{{ errors.city }}</p>
            </div>
            <div>
              <label for="f-pin" class="label">PIN code</label>
              <input id="f-pin" v-model="form.pin" inputmode="numeric" maxlength="6" autocomplete="postal-code" :class="fieldClass('pin')" :aria-invalid="!!errors.pin" :aria-describedby="errors.pin ? 'e-pin' : undefined" @blur="blur('pin')" />
              <p v-if="errors.pin" id="e-pin" class="mt-1.5 text-sm text-danger">{{ errors.pin }}</p>
            </div>
            <div class="sm:col-span-2">
              <label for="f-state" class="label">State / Union territory</label>
              <select id="f-state" v-model="form.state" autocomplete="address-level1" :class="fieldClass('state')" :aria-invalid="!!errors.state" :aria-describedby="errors.state ? 'e-state' : undefined" @change="check('state')">
                <option value="" disabled>Select…</option>
                <option v-for="s in STATES" :key="s" :value="s">{{ s }}</option>
              </select>
              <p v-if="errors.state" id="e-state" class="mt-1.5 text-sm text-danger">{{ errors.state }}</p>
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend class="mb-5 flex items-center gap-3 text-xl font-bold"><span class="grid size-8 place-items-center rounded-full bg-primary font-sans text-sm text-on-primary">3</span> Delivery method <span class="demo-tag">Demo</span></legend>
          <div class="grid gap-3 sm:grid-cols-2">
            <label v-for="opt in [
              { v: 'standard', t: 'Standard', d: '3–6 working days', p: cart.shipping ? formatINR(cart.shipping) : 'Free' },
              { v: 'express', t: 'Express', d: '1–2 working days', p: `+${formatINR(expressFee)}` },
            ]" :key="opt.v" class="relative">
              <input v-model="form.delivery" type="radio" name="delivery" :value="opt.v" class="peer sr-only" />
              <span class="flex min-h-16 items-center justify-between gap-4 border border-line p-4 transition-colors hover:border-primary peer-checked:border-primary peer-checked:ring-1 peer-checked:ring-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                <span><span class="block font-semibold">{{ opt.t }}</span><span class="text-sm text-muted-ink">{{ opt.d }}</span></span>
                <span class="font-semibold">{{ opt.p }}</span>
              </span>
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend class="mb-5 flex items-center gap-3 text-xl font-bold"><span class="grid size-8 place-items-center rounded-full bg-primary font-sans text-sm text-on-primary">4</span> Payment</legend>
          <div class="flex items-start gap-3 border border-dashed border-line-strong bg-muted p-5 text-sm">
            <Lock class="mt-0.5 size-5 shrink-0 text-secondary" aria-hidden="true" />
            <p>
              <strong>This is a demo store.</strong> No card or UPI details are collected and nothing is charged. Placing the order simulates a
              confirmation only.
            </p>
          </div>
        </fieldset>

        <button type="submit" class="btn-accent min-h-14 w-full text-base" :disabled="submitting">
          <LoaderCircle v-if="submitting" class="size-5 animate-spin" aria-hidden="true" />
          {{ submitting ? 'Placing demo order…' : `Place demo order · ${formatINR(total)}` }}
        </button>
      </form>

      <aside class="lg:col-span-5" aria-label="Order summary">
        <div class="bg-surface p-6 ring-1 ring-line lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:p-8">
          <button type="button" class="flex w-full items-center justify-between lg:pointer-events-none" :aria-expanded="showSummary" @click="showSummary = !showSummary">
            <h2 class="text-2xl font-bold">Order summary</h2>
            <span class="text-sm font-semibold lg:hidden">{{ showSummary ? 'Hide' : 'Show' }} ({{ cart.count }})</span>
          </button>
          <ul class="mt-6 space-y-4 lg:!block" :class="showSummary ? 'block' : 'hidden'">
            <li v-for="item in cart.items" :key="item.key" class="flex items-center gap-4">
              <div class="relative shrink-0">
                <img :src="item.product.images.details[1]" :alt="item.product.name" width="64" height="80" class="h-20 w-16 bg-muted object-cover" />
                <span class="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-primary text-xs font-bold text-on-primary">{{ item.qty }}</span>
              </div>
              <div class="min-w-0 flex-1">
                <p class="truncate font-semibold">{{ item.product.name }}</p>
                <p class="text-sm text-muted-ink">UK {{ item.size }}</p>
              </div>
              <p class="font-semibold tabular-nums">{{ formatINR(item.lineTotal) }}</p>
            </li>
          </ul>
          <div class="mt-6 border-t border-line pt-6">
            <OrderTotals />
            <p v-if="form.delivery === 'express'" class="mt-2 flex justify-between text-sm">
              <span class="text-muted-ink">Express upgrade</span><span class="tabular-nums">+{{ formatINR(expressFee) }}</span>
            </p>
            <p class="mt-3 flex justify-between border-t border-line pt-3 font-semibold">
              <span>Order total</span><span class="text-xl font-bold tabular-nums">{{ formatINR(total) }}</span>
            </p>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>
