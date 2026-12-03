import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Order } from '@/types/order'
import type { CartItem } from '@/types/cartItem'

export const useOrderStore = defineStore('order', () => {
  const lastOrder = ref<Order | null>(null)

  function createOrder(items: CartItem[]): Order | null {
    if (items.length === 0) {
      return null
    }

    const orderItems = items.map((item) => ({
      productId: item.product.id,
      name: item.product.name,
      edition: item.product.edition,
      priceInCents: item.product.priceInCents,
      quantity: item.quantity,
    }))

    const totalPrice = orderItems.reduce((sum, item) => sum + item.priceInCents * item.quantity, 0)

    const order: Order = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      items: orderItems,
      totalPrice,
    }

    lastOrder.value = order

    return order
  }

  return {
    lastOrder,
    createOrder,
  }
})
