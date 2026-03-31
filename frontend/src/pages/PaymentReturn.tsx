import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { getRegistrationPaymentStatus, getMerchPaymentStatus } from '../services/api'
import type { PaymentStatusResponse } from '../types'

type OrderType = 'registration' | 'merch'

function detectOrderType(orderId: string): OrderType {
  return orderId.includes('MERCH') ? 'merch' : 'registration'
}

async function pollStatus(
  orderId: string,
  type: OrderType,
  attempts = 3,
  delayMs = 2000
): Promise<PaymentStatusResponse> {
  const fetchFn =
    type === 'merch' ? getMerchPaymentStatus : getRegistrationPaymentStatus

  for (let i = 0; i < attempts; i++) {
    const result = await fetchFn(orderId)
    if (result.status !== 'PENDING') return result
    if (i < attempts - 1) await new Promise((r) => setTimeout(r, delayMs))
  }
  return fetchFn(orderId) // final attempt
}

export function PaymentReturn() {
  const [params] = useSearchParams()
  const orderId = params.get('order_id') ?? ''
  const [status, setStatus] = useState<'loading' | 'success' | 'failure' | 'pending'>('loading')
  const [detail, setDetail] = useState<PaymentStatusResponse | null>(null)

  useEffect(() => {
    if (!orderId) {
      setStatus('failure')
      return
    }

    const type = detectOrderType(orderId)
    pollStatus(orderId, type)
      .then((data) => {
        setDetail(data)
        if (data.status === 'PAID') {
          setStatus('success')
          confetti({
            particleCount: 120,
            spread: 80,
            colors: ['#8A2BE2', '#9d45f5', '#c084fc', '#ffffff'],
            origin: { y: 0.5 },
          })
        } else if (data.status === 'FAILED') {
          setStatus('failure')
        } else {
          setStatus('pending')
        }
      })
      .catch(() => setStatus('failure'))
  }, [orderId])

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-bg">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md text-center"
      >
        {status === 'loading' && (
          <div className="space-y-6">
            <div className="w-16 h-16 border-2 border-[#8A2BE2] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="font-display text-lg text-white tracking-wider">
              Verifying Payment…
            </p>
            <p className="text-sm text-text-muted">Please wait, this may take a moment.</p>
          </div>
        )}

        {status === 'success' && (
          <div className="space-y-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 250, damping: 18 }}
              className="w-20 h-20 rounded-full bg-[#8A2BE2]/20 border-2 border-[#8A2BE2] flex items-center justify-center mx-auto shadow-glow"
            >
              <svg className="w-10 h-10 text-[#8A2BE2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </motion.div>
            <div>
              <h2 className="font-display text-2xl font-bold text-white tracking-wider">
                Payment Successful!
              </h2>
              {detail?.participant_name && (
                <p className="mt-2 text-text-muted">
                  Welcome, <span className="text-white">{detail.participant_name}</span>!
                </p>
              )}
              {detail?.event_name && (
                <p className="mt-1 text-sm text-text-muted">
                  Registered for: <span className="text-[#8A2BE2]">{detail.event_name}</span>
                </p>
              )}
              <p className="mt-2 font-mono text-xs text-text-muted">Order ID: {orderId}</p>
            </div>
            <p className="text-sm text-text-muted">
              A confirmation email has been sent to your registered email address.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/#events">
                <button className="font-display text-sm tracking-wider uppercase px-6 py-3 bg-[#8A2BE2] text-white border border-[#8A2BE2] hover:bg-[#6a1eb0] shadow-glow-sm transition-all cursor-pointer rounded-sm">
                  Register Another
                </button>
              </Link>
              <Link to="/">
                <button className="font-display text-sm tracking-wider uppercase px-6 py-3 bg-transparent text-[#8A2BE2] border border-[#8A2BE2]/50 hover:border-[#8A2BE2] transition-all cursor-pointer rounded-sm">
                  Go Home
                </button>
              </Link>
            </div>
          </div>
        )}

        {(status === 'failure' || status === 'pending') && (
          <div className="space-y-6">
            <div className="w-20 h-20 rounded-full bg-red-500/10 border-2 border-red-500/60 flex items-center justify-center mx-auto">
              <svg className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-white tracking-wider">
                {status === 'pending' ? 'Payment Pending' : 'Payment Failed'}
              </h2>
              <p className="mt-2 text-sm text-text-muted">
                {status === 'pending'
                  ? 'Your payment is still being processed. Please check back shortly or contact support.'
                  : 'Something went wrong with your payment. No amount has been charged.'}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/#events">
                <button className="font-display text-sm tracking-wider uppercase px-6 py-3 bg-[#8A2BE2] text-white border border-[#8A2BE2] hover:bg-[#6a1eb0] transition-all cursor-pointer rounded-sm">
                  Try Again
                </button>
              </Link>
              <Link to="/">
                <button className="font-display text-sm tracking-wider uppercase px-6 py-3 bg-transparent text-text-muted border border-[#2a2a2a] hover:border-[#8A2BE2]/50 transition-all cursor-pointer rounded-sm">
                  Go Home
                </button>
              </Link>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
