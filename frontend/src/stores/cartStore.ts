import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { Product } from '@/types/product'
import type { CartItem } from '@/types/cartItem'

const STORAGE_KEY = 'worldgen-cart'

// Load saved shopping cart
function loadCart(): CartItem[] {
  try {
    const savedCart = localStorage.getItem(STORAGE_KEY)

    if (savedCart) {
      const parsedCart = JSON.parse(savedCart)

      if (Array.isArray(parsedCart)) {
        return parsedCart as CartItem[]
      }
    }
  } catch {
    console.warn('Could not load shopping cart')
  }

  return []
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>(loadCart())

  // Automatically save shopping cart
  watch(
    items,
    (newItems) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems))
      } catch {
        console.warn('Could not save shopping cart')
      }
    },
    { deep: true, flush: 'sync' },
  )

  function addProduct(product: Product) {
    const cartItem = items.value.find((item) => item.product.id === product.id)

    if (cartItem) {
      cartItem.quantity++
    } else {
      items.value.push({ product, quantity: 1 })
    }
  }

  function removeProduct(productId: string) {
    const index = items.value.findIndex((item) => item.product.id === productId)

    if (index !== -1) {
      items.value.splice(index, 1)
    }
  }

  function clearCart() {
    items.value = []
  }

  const totalPrice = computed(() => {
    return items.value.reduce((sum, item) => {
      return sum + item.product.priceInCents * item.quantity
    }, 0)
  })

  const totalQuantity = computed(() => {
    return items.value.reduce((sum, item) => {
      return sum + item.quantity
    }, 0)
  })

  function updateQuantity(productId: string, quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 0) {
      return
    }

    const cartItem = items.value.find((item) => item.product.id === productId)

    if (cartItem) {
      if (quantity === 0) {
        removeProduct(productId)
      } else {
        cartItem.quantity = quantity
      }
    }
  }

  return {
    items,
    addProduct,
    removeProduct,
    updateQuantity,
    clearCart,
    totalPrice,
    totalQuantity,
  }
})
