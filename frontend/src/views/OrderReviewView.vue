<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cartStore'
import { useCheckoutStore } from '@/stores/checkoutStore'
import { useOrderStore } from '@/stores/orderStore'
import { fetchCountries } from '@/services/countryService'
import { formatPrice } from '@/utils/formatPrice'
import CheckoutSteps from '@/components/checkout/CheckoutSteps.vue'
import { ArrowRight, ArrowLeft, Layers } from '@lucide/vue'

const router = useRouter()
const cartStore = useCartStore()
const checkoutStore = useCheckoutStore()
const orderStore = useOrderStore()
const customer = checkoutStore.customer
const loading = ref(true)
const error = ref('')
const countryNames = ref<string[]>([])
const submitting = ref(false)
const valid = computed(
  () =>
    cartStore.items.length > 0 &&
    [
      customer.firstName,
      customer.lastName,
      customer.street,
      customer.postalCode,
      customer.city,
    ].every((value) => value.trim()) &&
    /^[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/.test(
      customer.email,
    ) &&
    countryNames.value.includes(customer.country) &&
    (customer.customerType !== 'business' || !!customer.companyName.trim()),
)

async function checkDetails() {
  loading.value = true
  error.value = ''
  try {
    countryNames.value = (await fetchCountries()).map((country) => country.name)
    if (!countryNames.value.length) throw new Error('No countries')
    if (!valid.value) error.value = 'Please return to checkout and complete your details.'
  } catch {
    error.value = 'Could not verify the billing country. Please try again.'
  } finally {
    loading.value = false
  }
}
onMounted(checkDetails)

async function confirmOrder() {
  if (loading.value || error.value || !valid.value || submitting.value) return
  submitting.value = true
  try {
    const order = orderStore.createOrder(cartStore.items)
    if (!order) {
      error.value = 'Could not create the demo order.'
      return
    }
    cartStore.clearCart()
    Object.assign(customer, {
      customerType: 'private',
      companyName: '',
      vatId: '',
      firstName: '',
      lastName: '',
      email: '',
      street: '',
      postalCode: '',
      city: '',
      country: '',
    })
    await router.push('/order-confirmation')
  } catch {
    error.value = 'Could not complete the demo order.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="review-page">
    <CheckoutSteps />
    <header class="page-heading">
      <span class="eyebrow">CHECK YOUR DETAILS</span>
      <h1>Review order</h1>
      <p>Review and correct your information before confirming your demo order.</p>
    </header>
    <p v-if="loading" role="status">Checking order details...</p>
    <div v-if="error" class="error-message" role="alert">{{ error }}</div>
    <button v-if="error && !loading" type="button" class="edit-link" @click="checkDetails">
      Try again
    </button>
    <div class="review-layout">
      <div class="details">
        <section class="review-card">
          <div class="section-heading">
            <h2>Personal information</h2>
            <RouterLink to="/checkout" class="edit-link">Edit personal information</RouterLink>
          </div>
          <dl>
            <dt>Customer type</dt>
            <dd>
              {{ customer.customerType === 'business' ? 'Business customer' : 'Private customer' }}
            </dd>
            <template v-if="customer.customerType === 'business'"
              ><dt>Company name</dt>
              <dd>{{ customer.companyName }}</dd>
              <dt>VAT identification number</dt>
              <dd>{{ customer.vatId || 'Not provided' }}</dd></template
            >
            <dt>First name</dt>
            <dd>{{ customer.firstName }}</dd>
            <dt>Last name</dt>
            <dd>{{ customer.lastName }}</dd>
            <dt>Email address</dt>
            <dd>{{ customer.email }}</dd>
          </dl>
        </section>
        <section class="review-card">
          <div class="section-heading">
            <h2>Billing address</h2>
            <RouterLink to="/checkout" class="edit-link">Edit billing address</RouterLink>
          </div>
          <dl>
            <dt>Street and house number</dt>
            <dd>{{ customer.street }}</dd>
            <dt>Postal code</dt>
            <dd>{{ customer.postalCode }}</dd>
            <dt>City</dt>
            <dd>{{ customer.city }}</dd>
            <dt>Country</dt>
            <dd>{{ customer.country }}</dd>
          </dl>
        </section>
        <section class="review-card">
          <h2>Payment simulation</h2>
          <p>No actual payment will be processed.</p>
        </section>
      </div>
      <section class="review-card summary">
        <div class="section-heading">
          <h2>Order summary</h2>
          <RouterLink to="/cart" class="edit-link">Edit cart</RouterLink>
        </div>
        <p v-if="!cartStore.items.length">Your cart is empty.</p>
        <div v-for="item in cartStore.items" :key="item.product.id" class="summary-item">
          <Layers :size="28" aria-hidden="true" />
          <div class="product">
            <strong>{{ item.product.name }}</strong
            ><span>{{ item.product.edition }}</span
            ><span>Quantity: {{ item.quantity }}</span>
          </div>
          <strong>{{ formatPrice(item.product.priceInCents * item.quantity) }}</strong>
        </div>
        <div class="total">
          <span>Total</span><strong>{{ formatPrice(cartStore.totalPrice) }}</strong>
        </div>
        <button
          type="button"
          class="primary-button"
          :disabled="loading || !!error || !valid || submitting"
          @click="confirmOrder"
        >
          Run demo order <ArrowRight :size="20" aria-hidden="true" />
        </button>
        <p class="note">University project · Simulated purchase</p>
        <RouterLink to="/checkout" class="edit-link back"
          ><ArrowLeft :size="18" aria-hidden="true" /> Back to checkout</RouterLink
        >
        <RouterLink to="/cart" class="edit-link back">Cancel and return to cart</RouterLink>
      </section>
    </div>
  </div>
</template>

<style scoped>
.review-page {
  width: var(--container-width, 90%);
  max-width: var(--max-width, 1600px);
  margin: 0 auto;
  padding-bottom: 5rem;
}
.page-heading {
  margin: 2rem 0;
}
.page-heading h1 {
  font-size: 2.75rem;
  margin: 0.5rem 0;
}
.page-heading p,
.note,
dt,
.product span {
  color: var(--color-text-muted);
}
.eyebrow {
  color: var(--color-accent);
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.12em;
}
.review-layout {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  gap: 2rem;
  align-items: start;
}
.details,
.summary {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-width: 0;
}
.review-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  padding: 2rem;
  min-width: 0;
  overflow-wrap: anywhere;
}
.section-heading,
.total,
.summary-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}
h2 {
  font-size: 1.5rem;
  margin: 0;
}
dl {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 0.75rem 1rem;
  margin-bottom: 0;
}
dd {
  margin: 0;
}
.edit-link {
  color: var(--color-text);
  text-decoration: underline;
  font: inherit;
}
.summary-item {
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 1.5rem;
}
.summary-item svg,
.total strong {
  color: var(--color-accent);
}
.product {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.total strong {
  font-size: 2rem;
}
.primary-button {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  background: var(--color-accent);
  color: #101c19;
  border: 0;
  border-radius: 0.5rem;
  padding: 1rem;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.primary-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.note {
  text-align: center;
  font-size: 0.875rem;
  margin: 0;
}
.back {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
.error-message {
  color: var(--color-error, #ef7777);
  margin: 1rem 0;
}
@media (max-width: 1000px) {
  .review-layout {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 600px) {
  .review-card {
    padding: 1.25rem;
  }
  .page-heading h1 {
    font-size: 2rem;
  }
  dl {
    grid-template-columns: 1fr;
  }
  dd {
    margin-bottom: 0.5rem;
  }
}
</style>
