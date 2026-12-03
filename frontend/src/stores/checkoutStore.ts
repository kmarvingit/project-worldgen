import { defineStore } from 'pinia'
import { reactive } from 'vue'
import type { Customer } from '@/types/customer'

export const useCheckoutStore = defineStore('checkout', () => {
  const customer = reactive<Customer>({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    postalCode: '',
    city: '',
    country: '',
  })

  return {
    customer,
  }
})
