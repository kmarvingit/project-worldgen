<script setup lang="ts">
import { useRouter } from 'vue-router'
import { computed, onMounted, reactive, ref } from 'vue'
import { useCartStore } from '@/stores/cartStore'
import { useCheckoutStore } from '@/stores/checkoutStore'
import { useOrderStore } from '@/stores/orderStore'
import { formatPrice } from '@/utils/formatPrice'
import CheckoutSteps from '@/components/checkout/CheckoutSteps.vue'
import type { Country } from '@/types/country'

import {
  UserRound,
  MapPin,
  CreditCard,
  Layers,
  ArrowLeft,
  ArrowRight,
  ShoppingCart,
  Building2,
  CircleCheck,
  Circle,
} from '@lucide/vue'
import { fetchCountries } from '@/services/countryService'

const countries = ref<Country[]>([])
const loadingCountries = ref(true)
const countryError = ref(false)

async function loadCountries() {
  loadingCountries.value = true
  countryError.value = false

  try {
    countries.value = await fetchCountries()
    if (countries.value.length === 0) {
      countryError.value = true
    }
  } catch {
    countryError.value = true
  } finally {
    loadingCountries.value = false
  }
}

onMounted(loadCountries)
const router = useRouter()
const cartStore = useCartStore()
const checkoutStore = useCheckoutStore()
const orderStore = useOrderStore()

const emailRegex =
  /^[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/

const emailValid = computed(() => emailRegex.test(checkoutStore.customer.email))

const countryValid = computed(() =>
  countries.value.some((country) => country.name === checkoutStore.customer.country),
)

const touched = reactive({
  companyName: false,
  firstName: false,
  lastName: false,
  email: false,
  street: false,
  postalCode: false,
  city: false,
  country: false,
})

type Field = keyof typeof touched

const errors = computed(() => ({
  companyName:
    checkoutStore.customer.customerType === 'business' && !checkoutStore.customer.companyName.trim()
      ? 'Please enter your company name.'
      : '',
  firstName: !checkoutStore.customer.firstName.trim() ? 'Please enter your first name.' : '',
  lastName: !checkoutStore.customer.lastName.trim() ? 'Please enter your last name.' : '',
  email: !checkoutStore.customer.email.trim()
    ? 'Please enter your email address.'
    : !emailValid.value
      ? 'Please enter a valid email address.'
      : '',
  street: !checkoutStore.customer.street.trim() ? 'Please enter your street and house number.' : '',
  postalCode: !checkoutStore.customer.postalCode.trim() ? 'Please enter your postal code.' : '',
  city: !checkoutStore.customer.city.trim() ? 'Please enter your city.' : '',
  country: !countryValid.value ? 'Please select your country.' : '',
}))

function showError(field: Field) {
  return (
    touched[field] &&
    !!errors.value[field] &&
    (field !== 'country' || (!loadingCountries.value && !countryError.value))
  )
}

const formValid = computed(() => Object.values(errors.value).every((error) => !error))

const canSubmit = computed(
  () =>
    !loadingCountries.value && !countryError.value && formValid.value && cartStore.items.length > 0,
)

async function submitOrder() {
  if (!canSubmit.value) {
    return
  }

  const order = orderStore.createOrder(cartStore.items)

  if (!order) {
    return
  }

  cartStore.clearCart()

  Object.assign(checkoutStore.customer, {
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

  for (const field of Object.keys(touched) as Field[]) {
    touched[field] = false
  }

  await router.push('/order-confirmation')
}
</script>

<template>
  <main class="checkout-page">
    <CheckoutSteps />

    <header class="page-heading">
      <span class="eyebrow">COMPLETE YOUR ORDER</span>

      <h1>Checkout</h1>

      <p>Enter your details and review your order.</p>
    </header>

    <!-- Empty shopping cart -->
    <div v-if="cartStore.items.length === 0" class="empty-cart">
      <ShoppingCart aria-hidden="true" :size="48" />

      <h2>Your cart is empty</h2>

      <RouterLink to="/product" class="primary-button">
        Explore Project WorldGen
        <ArrowRight aria-hidden="true" :size="20" />
      </RouterLink>
    </div>

    <!-- Checkout form -->
    <form v-else class="checkout-layout" novalidate @submit.prevent="submitOrder">
      <div class="checkout-details">
        <!-- Personal information -->
        <section class="checkout-card">
          <div class="section-heading">
            <UserRound aria-hidden="true" :size="24" />
            <h2>Personal information</h2>
          </div>

          <p class="simulation-note required-note">
            All fields are required unless marked optional.
          </p>

          <div class="customer-type-section">
            <span class="customer-type-label">Customer type</span>

            <div class="customer-type-selector">
              <button
                type="button"
                class="customer-type"
                :class="{ selected: checkoutStore.customer.customerType === 'private' }"
                :aria-pressed="checkoutStore.customer.customerType === 'private'"
                @click="checkoutStore.customer.customerType = 'private'"
              >
                <span class="customer-type-icons">
                  <span class="customer-icon"><UserRound aria-hidden="true" :size="26" /></span>
                  <CircleCheck
                    aria-hidden="true"
                    v-if="checkoutStore.customer.customerType === 'private'"
                    :size="22"
                  />
                  <Circle aria-hidden="true" v-else :size="22" />
                </span>
                <span class="customer-type-text">
                  <strong>Private customer</strong>
                  <span>For personal use</span>
                </span>
              </button>

              <button
                type="button"
                class="customer-type"
                :class="{ selected: checkoutStore.customer.customerType === 'business' }"
                :aria-pressed="checkoutStore.customer.customerType === 'business'"
                @click="checkoutStore.customer.customerType = 'business'"
              >
                <span class="customer-type-icons">
                  <span class="customer-icon"><Building2 aria-hidden="true" :size="26" /></span>
                  <CircleCheck
                    aria-hidden="true"
                    v-if="checkoutStore.customer.customerType === 'business'"
                    :size="22"
                  />
                  <Circle aria-hidden="true" v-else :size="22" />
                </span>
                <span class="customer-type-text">
                  <strong>Business customer</strong>
                  <span>For companies and studios</span>
                </span>
              </button>
            </div>
          </div>

          <div class="form-grid">
            <div
              v-if="checkoutStore.customer.customerType === 'business'"
              class="company-details full-width"
            >
              <div class="company-heading">
                <Building2 aria-hidden="true" :size="22" />
                <h3>Company details</h3>
              </div>

              <div class="form-field">
                <label for="companyName">Company name</label>
                <input
                  id="companyName"
                  v-model.trim="checkoutStore.customer.companyName"
                  type="text"
                  placeholder="Example Games GmbH"
                  required
                  @blur="touched.companyName = true"
                  :aria-invalid="showError('companyName')"
                  :aria-describedby="showError('companyName') ? 'companyName-error' : undefined"
                />
                <p
                  v-if="showError('companyName')"
                  id="companyName-error"
                  class="error-message"
                  role="alert"
                >
                  {{ errors.companyName }}
                </p>
              </div>

              <div class="form-field">
                <label for="vatId">VAT identification number (optional)</label>
                <input
                  id="vatId"
                  v-model.trim="checkoutStore.customer.vatId"
                  type="text"
                  placeholder="ATU12345678"
                />
              </div>
            </div>

            <div class="form-field">
              <label for="firstName">First name</label>

              <input
                id="firstName"
                v-model.trim="checkoutStore.customer.firstName"
                type="text"
                placeholder="John"
                required
                @blur="touched.firstName = true"
                :aria-invalid="showError('firstName')"
                :aria-describedby="showError('firstName') ? 'firstName-error' : undefined"
              />
              <p
                v-if="showError('firstName')"
                id="firstName-error"
                class="error-message"
                role="alert"
              >
                {{ errors.firstName }}
              </p>
            </div>

            <div class="form-field">
              <label for="lastName">Last name</label>

              <input
                id="lastName"
                v-model.trim="checkoutStore.customer.lastName"
                type="text"
                placeholder="Doe"
                required
                @blur="touched.lastName = true"
                :aria-invalid="showError('lastName')"
                :aria-describedby="showError('lastName') ? 'lastName-error' : undefined"
              />
              <p
                v-if="showError('lastName')"
                id="lastName-error"
                class="error-message"
                role="alert"
              >
                {{ errors.lastName }}
              </p>
            </div>

            <div class="form-field full-width">
              <label for="email">Email address</label>

              <input
                id="email"
                v-model.trim="checkoutStore.customer.email"
                type="email"
                placeholder="john@example.com"
                required
                @blur="touched.email = true"
                :aria-invalid="showError('email')"
                :aria-describedby="showError('email') ? 'email-error' : undefined"
              />
              <p v-if="showError('email')" id="email-error" class="error-message" role="alert">
                {{ errors.email }}
              </p>
            </div>
          </div>
        </section>

        <!-- Billing address -->
        <section class="checkout-card">
          <div class="section-heading">
            <MapPin aria-hidden="true" :size="24" />
            <h2>Billing address</h2>
          </div>

          <div class="form-grid">
            <div class="form-field full-width">
              <label for="street"> Street and house number </label>

              <input
                id="street"
                v-model.trim="checkoutStore.customer.street"
                type="text"
                placeholder="Example Street 12"
                required
                @blur="touched.street = true"
                :aria-invalid="showError('street')"
                :aria-describedby="showError('street') ? 'street-error' : undefined"
              />
              <p v-if="showError('street')" id="street-error" class="error-message" role="alert">
                {{ errors.street }}
              </p>
            </div>

            <div class="form-field">
              <label for="postalCode">Postal code</label>

              <input
                id="postalCode"
                v-model.trim="checkoutStore.customer.postalCode"
                type="text"
                placeholder="1010"
                required
                @blur="touched.postalCode = true"
                :aria-invalid="showError('postalCode')"
                :aria-describedby="showError('postalCode') ? 'postalCode-error' : undefined"
              />
              <p
                v-if="showError('postalCode')"
                id="postalCode-error"
                class="error-message"
                role="alert"
              >
                {{ errors.postalCode }}
              </p>
            </div>

            <div class="form-field">
              <label for="city">City</label>

              <input
                id="city"
                v-model.trim="checkoutStore.customer.city"
                type="text"
                placeholder="Vienna"
                required
                @blur="touched.city = true"
                :aria-invalid="showError('city')"
                :aria-describedby="showError('city') ? 'city-error' : undefined"
              />
              <p v-if="showError('city')" id="city-error" class="error-message" role="alert">
                {{ errors.city }}
              </p>
            </div>

            <div class="form-field full-width">
              <label for="country">Country</label>
              <select
                id="country"
                v-model="checkoutStore.customer.country"
                :disabled="loadingCountries || countryError"
                required
                @blur="touched.country = true"
                :aria-invalid="showError('country')"
                :aria-describedby="showError('country') ? 'country-error' : undefined"
              >
                <option disabled value="">
                  {{ loadingCountries ? 'Loading countries...' : 'Select country' }}
                </option>
                <option v-for="country in countries" :key="country.Iso2" :value="country.name">
                  {{ country.name }}
                </option>
              </select>
              <p v-if="showError('country')" id="country-error" class="error-message" role="alert">
                {{ errors.country }}
              </p>
              <div v-if="countryError" class="country-error">
                <p class="error-message" role="alert">Could not load countries.</p>
                <button type="button" @click="loadCountries">Try again</button>
              </div>
            </div>
          </div>
        </section>

        <!-- Payment simulation -->
        <section class="checkout-card">
          <div class="section-heading">
            <CreditCard aria-hidden="true" :size="24" />
            <h2>Payment simulation</h2>
          </div>

          <div class="payment-method">
            <CreditCard aria-hidden="true" :size="28" />

            <div>
              <strong>Demo payment</strong>
              <p>No actual payment will be processed.</p>
            </div>
          </div>
        </section>
      </div>

      <!-- Order summary -->
      <aside class="checkout-card order-summary">
        <h2>Order summary</h2>

        <div v-for="item in cartStore.items" :key="item.product.id" class="summary-item">
          <div class="product-icon">
            <Layers aria-hidden="true" :size="28" />
          </div>

          <div class="summary-product">
            <strong>{{ item.product.name }}</strong>

            <span>{{ item.product.edition }}</span>

            <span>Quantity: {{ item.quantity }}</span>
          </div>

          <strong>
            {{ formatPrice(item.product.priceInCents * item.quantity) }}
          </strong>
        </div>

        <div class="summary-total">
          <span>Total</span>

          <strong>
            {{ formatPrice(cartStore.totalPrice) }}
          </strong>
        </div>

        <!-- TODO: Independently implement legal checkout requirements -->

        <p v-if="!canSubmit" id="checkout-hint" class="simulation-note">
          Complete all required fields with valid information to enable the demo order.
        </p>
        <button
          type="submit"
          class="primary-button"
          :disabled="!canSubmit"
          :aria-describedby="!canSubmit ? 'checkout-hint' : undefined"
        >
          Run demo order
          <ArrowRight aria-hidden="true" :size="20" />
        </button>

        <p class="simulation-note">University project · Simulated purchase</p>

        <RouterLink to="/cart" class="back-link">
          <ArrowLeft aria-hidden="true" :size="18" />
          Back to cart
        </RouterLink>
      </aside>
    </form>
  </main>
</template>

<style scoped>
.checkout-page {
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

.page-heading p {
  color: var(--color-text-muted);
  font-size: 1.125rem;
}

.eyebrow {
  color: var(--color-accent);
  font-size: 0.875rem;
  letter-spacing: 0.12em;
  font-weight: 600;
}

.checkout-layout {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  gap: 2rem;
  align-items: start;
}

.checkout-details {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.checkout-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  padding: 2rem;
}

.section-heading {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.section-heading svg {
  color: var(--color-accent);
  flex-shrink: 0;
}

.section-heading h2 {
  margin: 0;
  font-size: 1.5rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.full-width {
  grid-column: 1 / -1;
}

.form-field label {
  font-weight: 600;
}

.payment-method {
  display: flex;
  align-items: center;
  gap: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1.25rem;
  background: var(--color-background);
}

.payment-method svg {
  color: var(--color-accent);
  flex-shrink: 0;
}

.payment-method p {
  color: var(--color-text-muted);
  margin: 0.25rem 0 0;
}

/* Order summary */

.order-summary {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.order-summary h2 {
  margin: 0;
  font-size: 1.5rem;
}

.summary-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.product-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #55d6a015;
  color: var(--color-accent);
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 0.75rem;
  flex-shrink: 0;
}

.summary-product {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}

.summary-product span {
  color: var(--color-text-muted);
  font-size: 0.875rem;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.25rem;
}

.summary-total strong {
  color: var(--color-accent);
  font-size: 2rem;
}

.primary-button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.5rem;
  background: var(--color-accent);
  color: #101c19;
  border: none;
  border-radius: 0.5rem;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  text-decoration: none;
}

.primary-button:not(:disabled):hover {
  filter: brightness(1.1);
}

.simulation-note {
  color: var(--color-text-muted);
  font-size: 0.875rem;
  margin: 0;
}

.order-summary .simulation-note {
  text-align: center;
}

.back-link {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text-muted);
  text-decoration: none;
}

.back-link:hover {
  color: var(--color-accent);
}

.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 4rem 1.5rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
}

.empty-cart svg {
  color: var(--color-accent);
}

@media (max-width: 1000px) {
  .checkout-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .checkout-card {
    padding: 1.25rem;
  }

  .page-heading h1 {
    font-size: 2rem;
  }
}

.form-field input,
.form-field select {
  width: 100%;
  min-width: 0;
  background: var(--color-background);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  padding: 0.9rem 1rem;
  font: inherit;
}

.form-field input:focus,
.form-field select:focus {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.form-field select {
  cursor: pointer;
}

.primary-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Field validation */
.form-field [aria-invalid='true'] {
  border-color: var(--color-error, #ef7777);
}

.form-field [aria-invalid='true']:focus {
  outline-color: var(--color-error, #ef7777);
}

.error-message {
  color: var(--color-error, #ef7777);
  font-size: 0.875rem;
  margin: 0;
}

.country-error {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

/* Customer type selection */
.customer-type-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.customer-type-label {
  font-weight: 600;
}

.customer-type-selector {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.customer-type-selector button.customer-type {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: stretch;
  gap: 1.25rem;
  width: 100%;
  min-width: 0;
  height: auto;
  padding: 1.25rem;
  background: var(--color-background);
  color: var(--color-text);
  border: 2px solid var(--color-border);
  border-radius: 0.75rem;
  font: inherit;
  text-align: left;
  white-space: normal;
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease;
}

.customer-type-icons {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--color-text-muted);
}

.customer-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  background: #55d6a00a;
  border-radius: 0.5rem;
}

.customer-type-text {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  overflow-wrap: anywhere;
}

.customer-type-text strong {
  font-size: 1.125rem;
}

.customer-type-text span {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.customer-type-selector button.customer-type:hover {
  border-color: var(--color-accent);
  background: var(--color-background);
}

.customer-type-selector button.customer-type.selected {
  background: #55d6a012;
  border-color: var(--color-accent);
}

.customer-type.selected .customer-type-icons,
.customer-type.selected .customer-type-text strong {
  color: var(--color-accent);
}

.customer-type.selected .customer-icon {
  background: #55d6a020;
}

/* Company details */
.company-details {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.5rem;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  min-width: 0;
}

.company-heading {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.company-heading svg {
  color: var(--color-accent);
  flex-shrink: 0;
}

.company-heading h3 {
  font-size: 1.125rem;
  margin: 0;
}

@media (max-width: 600px) {
  .customer-type-selector {
    grid-template-columns: 1fr;
  }

  .company-details {
    padding: 1rem;
  }
}
.required-note {
  margin-bottom: 1.5rem;
}
</style>
