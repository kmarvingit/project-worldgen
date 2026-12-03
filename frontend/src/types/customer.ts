export type CustomerType = 'private' | 'business'

export interface Customer {
  customerType: CustomerType
  companyName: string
  vatId: string
  firstName: string
  lastName: string
  email: string
  street: string
  postalCode: string
  city: string
  country: string
}
