export type EventCategory = 'technical' | 'general' | 'gaming' | 'sports' | 'hackathon'

export interface Event {
  id: string
  name: string
  category: EventCategory
  day: number | null
  date: string
  time: string
  price: number
  priceUnit: 'team' | 'person'
  minTeams: number | null
  description: string
  isFree: boolean
  isStaffOnly: boolean
  teamSize?: string
  image?: string
  rules?: string[]
  maxTeams?: number | null
}

export interface TeamMember {
  id: string
  name: string
  role: string
  isFaculty?: boolean
  department?: string
  image?: string
  social?: {
    linkedin?: string
    github?: string
    instagram?: string
  }
}

export interface MerchProduct {
  id: string
  name: string
  description: string
  price: number
  image: string
  images?: string[]
  sizes?: string[]
  category: 'apparel' | 'accessories' | 'digital'
  badge?: string
}

export interface CartItem {
  product: MerchProduct
  quantity: number
  size?: string
}

export interface RegistrationPayload {
  event_id: string
  event_name: string
  participant_name: string
  email: string
  phone: string
  team_name?: string
  num_members: number
  member_names?: string[]
  college: string
  amount: number
}

export interface MerchOrderPayload {
  buyer_name: string
  email: string
  phone: string
  shipping_address: string
  items: CartItem[]
  subtotal: number
  shipping_fee: number
  total_amount: number
}

export interface PaymentOrderResponse {
  payment_session_id: string
  order_id: string
  cf_order_id: string
  amount: number
}

export interface PaymentStatusResponse {
  status: 'PENDING' | 'PAID' | 'FAILED'
  event_name?: string
  participant_name?: string
  order_type?: 'registration' | 'merch'
}

export interface Sponsor {
  id: string
  name: string
  type: 'title' | 'co' | 'event'
  description?: string
  logo?: string
  website?: string
}
