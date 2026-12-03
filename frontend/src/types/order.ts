export interface OrderItem {
  productId: string
  name: string
  edition: string
  priceInCents: number
  quantity: number
}

export interface Order {
  id: string
  createdAt: string
  items: OrderItem[]
  totalPrice: number
}
