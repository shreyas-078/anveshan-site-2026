import axios from 'axios'
import type {
  RegistrationPayload,
  MerchOrderPayload,
  PaymentOrderResponse,
  PaymentStatusResponse,
} from '../types'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  headers: { 'Content-Type': 'application/json' },
})

export const createRegistrationOrder = (
  data: RegistrationPayload
): Promise<PaymentOrderResponse> =>
  api.post('/api/registrations/create-order', data).then((r) => r.data)

export const getRegistrationPaymentStatus = (
  orderId: string
): Promise<PaymentStatusResponse> =>
  api
    .get(`/api/registrations/payment-status/${orderId}`)
    .then((r) => r.data)

export const createMerchOrder = (
  data: MerchOrderPayload
): Promise<PaymentOrderResponse> =>
  api.post('/api/merch/create-order', data).then((r) => r.data)

export const getMerchPaymentStatus = (
  orderId: string
): Promise<PaymentStatusResponse> =>
  api.get(`/api/merch/payment-status/${orderId}`).then((r) => r.data)
