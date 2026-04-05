// import { motion, AnimatePresence } from 'framer-motion'
// import { useForm } from 'react-hook-form'
// import { NeonButton } from '../ui/NeonButton'
// import { useCartStore } from '../../store/cartStore'
// import { usePayment } from '../../hooks/usePayment'
// import { createMerchOrder } from '../../services/api'
// import toast from 'react-hot-toast'

// interface ShippingFormData {
//   buyer_name: string
//   email: string
//   phone: string
//   address_line1: string
//   address_line2: string
//   city: string
//   state: string
//   pincode: string
// }

// const inputClass =
//   'bg-[#0f0f0f] border border-[#2a2a2a] rounded-sm px-3 py-2.5 text-sm text-text placeholder-text-muted focus:outline-none focus:border-[#8A2BE2] transition-colors w-full'

// const SHIPPING_FEE = 99

// interface MerchCheckoutProps {
//   open: boolean
//   onClose: () => void
// }

// export function MerchCheckout({ open, onClose }: MerchCheckoutProps) {
//   const { items, removeItem, updateQuantity, total, clearCart } = useCartStore()
//   const { initiatePayment, state: payState } = usePayment()
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<ShippingFormData>()

//   const subtotal = total()
//   const grandTotal = subtotal + SHIPPING_FEE

//   const onSubmit = async (data: ShippingFormData) => {
//     try {
//       const shippingAddress = `${data.address_line1}, ${data.address_line2 ? data.address_line2 + ', ' : ''}${data.city}, ${data.state} - ${data.pincode}`

//       const orderData = await createMerchOrder({
//         buyer_name: data.buyer_name,
//         email: data.email,
//         phone: data.phone,
//         shipping_address: shippingAddress,
//         items,
//         subtotal,
//         shipping_fee: SHIPPING_FEE,
//         total_amount: grandTotal,
//       })

//       await initiatePayment(orderData)
//     } catch {
//       toast.error('Order failed. Please try again.', {
//         style: { background: '#111111', color: '#f0f0f0', border: '1px solid rgba(138,43,226,0.4)' },
//       })
//     }
//   }

//   return (
//     <AnimatePresence>
//       {open && (
//         <>
//           {/* Backdrop */}
//           <motion.div
//             key="merch-backdrop"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={onClose}
//             className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
//           />

//           {/* Slide-over drawer */}
//           <motion.div
//             key="merch-drawer"
//             initial={{ x: '100%' }}
//             animate={{ x: 0 }}
//             exit={{ x: '100%' }}
//             transition={{ type: 'spring', damping: 28, stiffness: 280 }}
//             className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-lg glass border-l border-[#8A2BE2]/30 flex flex-col"
//           >
//             {/* Header */}
//             <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
//               <h3 className="font-display text-lg font-bold text-white tracking-wide">
//                 Your Cart
//               </h3>
//               <button
//                 onClick={onClose}
//                 className="text-text-muted hover:text-white transition-colors cursor-pointer"
//               >
//                 <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               </button>
//             </div>

//             {/* Scrollable body */}
//             <div className="flex-1 overflow-y-auto p-6 space-y-6">
//               {/* Cart items */}
//               {items.length === 0 ? (
//                 <p className="text-center text-text-muted py-10 font-mono text-sm">
//                   Your cart is empty
//                 </p>
//               ) : (
//                 <div className="space-y-3">
//                   {items.map((item) => (
//                     <div
//                       key={`${item.product.id}-${item.size}`}
//                       className="flex items-start gap-3 p-3 bg-surface rounded-sm border border-[#2a2a2a]"
//                     >
//                       <div className="flex-1">
//                         <p className="font-display text-sm text-white">{item.product.name}</p>
//                         {item.size && (
//                           <p className="font-mono text-xs text-text-muted mt-0.5">
//                             Size: {item.size}
//                           </p>
//                         )}
//                         <p className="font-mono text-sm text-[#8A2BE2] mt-1">
//                           ₹{item.product.price * item.quantity}
//                         </p>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <button
//                           onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.size)}
//                           className="w-6 h-6 rounded-sm border border-[#2a2a2a] text-text-muted hover:border-[#8A2BE2] hover:text-white text-xs cursor-pointer"
//                         >
//                           −
//                         </button>
//                         <span className="font-mono text-sm text-text w-4 text-center">
//                           {item.quantity}
//                         </span>
//                         <button
//                           onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.size)}
//                           className="w-6 h-6 rounded-sm border border-[#2a2a2a] text-text-muted hover:border-[#8A2BE2] hover:text-white text-xs cursor-pointer"
//                         >
//                           +
//                         </button>
//                       </div>
//                       <button
//                         onClick={() => removeItem(item.product.id, item.size)}
//                         className="text-text-muted hover:text-red-400 transition-colors cursor-pointer ml-1"
//                       >
//                         <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                         </svg>
//                       </button>
//                     </div>
//                   ))}

//                   {/* Totals */}
//                   <div className="space-y-2 pt-2 border-t border-[#2a2a2a]">
//                     <div className="flex justify-between text-sm text-text-muted">
//                       <span>Subtotal</span>
//                       <span className="font-mono">₹{subtotal}</span>
//                     </div>
//                     <div className="flex justify-between text-sm text-text-muted">
//                       <span>Shipping</span>
//                       <span className="font-mono">₹{SHIPPING_FEE}</span>
//                     </div>
//                     <div className="flex justify-between font-semibold text-white border-t border-[#2a2a2a] pt-2">
//                       <span className="font-display text-sm">Total</span>
//                       <span className="font-mono text-[#8A2BE2]">₹{grandTotal}</span>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* Shipping form */}
//               {items.length > 0 && (
//                 <form id="merch-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//                   <p className="font-display text-sm font-bold text-white tracking-wide pt-2 border-t border-[#2a2a2a]">
//                     Shipping Details
//                   </p>

//                   <div className="grid grid-cols-2 gap-3">
//                     <div className="col-span-2">
//                       <input {...register('buyer_name', { required: true })} className={inputClass} placeholder="Full name *" />
//                     </div>
//                     <input {...register('email', { required: true })} type="email" className={inputClass} placeholder="Email *" />
//                     <input {...register('phone', { required: true })} type="tel" className={inputClass} placeholder="Phone *" />
//                     <div className="col-span-2">
//                       <input {...register('address_line1', { required: true })} className={inputClass} placeholder="Address Line 1 *" />
//                     </div>
//                     <div className="col-span-2">
//                       <input {...register('address_line2')} className={inputClass} placeholder="Address Line 2" />
//                     </div>
//                     <input {...register('city', { required: true })} className={inputClass} placeholder="City *" />
//                     <input {...register('state', { required: true })} className={inputClass} placeholder="State *" />
//                     <input
//                       {...register('pincode', {
//                         required: true,
//                         pattern: { value: /^\d{6}$/, message: 'Invalid pincode' },
//                       })}
//                       className={inputClass}
//                       placeholder="Pincode *"
//                     />
//                   </div>

//                   {Object.keys(errors).length > 0 && (
//                     <p className="text-xs text-red-400">Please fill in all required fields.</p>
//                   )}
//                 </form>
//               )}
//             </div>

//             {/* Footer CTA */}
//             {items.length > 0 && (
//               <div className="p-6 border-t border-[#2a2a2a] space-y-2">
//                 <NeonButton
//                   type="submit"
//                   variant="primary"
//                   size="lg"
//                   fullWidth
//                   disabled={payState === 'loading' || payState === 'redirecting'}
//                   onClick={() => {
//                     document
//                       .getElementById('merch-form')
//                       ?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }))
//                   }}
//                 >
//                   {payState === 'redirecting'
//                     ? 'Redirecting…'
//                     : payState === 'loading'
//                     ? 'Processing…'
//                     : `Pay ₹${grandTotal}`}
//                 </NeonButton>
//                 <button
//                   onClick={clearCart}
//                   className="w-full text-center font-mono text-[10px] text-text-muted hover:text-red-400 transition-colors cursor-pointer"
//                 >
//                   Clear Cart
//                 </button>
//               </div>
//             )}
//           </motion.div>
//         </>
//       )}
//     </AnimatePresence>
//   )
// }
