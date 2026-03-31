import { useState } from 'react'
import { load } from '@cashfreepayments/cashfree-js'
import type { PaymentOrderResponse } from '../types'

type PaymentState = 'idle' | 'loading' | 'redirecting' | 'error'

export function usePayment() {
  const [state, setState] = useState<PaymentState>('idle')
  const [error, setError] = useState<string | null>(null)

  const initiatePayment = async (orderData: PaymentOrderResponse) => {
    setState('loading')
    setError(null)

    try {
      const mode = (import.meta.env.VITE_CASHFREE_ENV as 'sandbox' | 'production') || 'sandbox'
      const cashfree = await load({ mode })

      setState('redirecting')

      await cashfree.checkout({
        paymentSessionId: orderData.payment_session_id,
        redirectTarget: '_self',
      })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Payment initialisation failed'
      setError(message)
      setState('error')
    }
  }

  const reset = () => {
    setState('idle')
    setError(null)
  }

  return { initiatePayment, state, error, reset }
}
