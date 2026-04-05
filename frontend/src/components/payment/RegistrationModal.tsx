// import { useState } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import { useForm } from 'react-hook-form'
// import { NeonButton } from '../ui/NeonButton'
// import { usePayment } from '../../hooks/usePayment'
// import { createRegistrationOrder } from '../../services/api'
// import type { Event } from '../../types'
// import toast from 'react-hot-toast'

// interface FormData {
//   participant_name: string
//   email: string
//   phone: string
//   college: string
//   team_name: string
//   num_members: number
//   member_names: string
// }

// interface RegistrationModalProps {
//   event: Event | null
//   onClose: () => void
// }

// const InputField = ({
//   label,
//   error,
//   children,
// }: {
//   label: string
//   error?: string
//   children: React.ReactNode
// }) => (
//   <div className="flex flex-col gap-1">
//     <label className="font-mono text-[10px] text-text-muted tracking-widest uppercase">
//       {label}
//     </label>
//     {children}
//     {error && <p className="text-xs text-red-400">{error}</p>}
//   </div>
// )

// const inputClass =
//   'bg-[#0f0f0f] border border-[#2a2a2a] rounded-sm px-3 py-2.5 text-sm text-text placeholder-text-muted focus:outline-none focus:border-[#8A2BE2] transition-colors'

// export function RegistrationModal({ event, onClose }: RegistrationModalProps) {
//   const {
//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm<FormData>({ defaultValues: { num_members: 1 } })

//   const { initiatePayment, state: payState, error: payError } = usePayment()
//   const [submitting, setSubmitting] = useState(false)

//   const numMembers = watch('num_members') || 1
//   const isLoading = submitting || payState === 'loading' || payState === 'redirecting'

//   const onSubmit = async (data: FormData) => {
//     if (!event) return
//     setSubmitting(true)
//     try {
//       const membersList = data.member_names
//         ? data.member_names.split(',').map((n) => n.trim()).filter(Boolean)
//         : []

//       const orderData = await createRegistrationOrder({
//         event_id: event.id,
//         event_name: event.name,
//         participant_name: data.participant_name,
//         email: data.email,
//         phone: data.phone,
//         college: data.college,
//         team_name: data.team_name || undefined,
//         num_members: Number(data.num_members),
//         member_names: membersList,
//         amount: event.price,
//       })

//       await initiatePayment(orderData)
//     } catch {
//       toast.error('Registration failed. Please try again.', {
//         style: { background: '#111111', color: '#f0f0f0', border: '1px solid rgba(138,43,226,0.4)' },
//       })
//       setSubmitting(false)
//     }
//   }

//   if (!event) return null

//   const isTeamEvent = event.teamSize && event.teamSize !== 'Individual'

//   return (
//     <AnimatePresence>
//       {event && (
//         <>
//           {/* Backdrop */}
//           <motion.div
//             key="backdrop"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={onClose}
//             className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
//           />

//           {/* Modal */}
//           <motion.div
//             key="modal"
//             initial={{ opacity: 0, scale: 0.95, y: 20 }}
//             animate={{ opacity: 1, scale: 1, y: 0 }}
//             exit={{ opacity: 0, scale: 0.95, y: 20 }}
//             transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
//             className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
//           >
//             <div
//               className="pointer-events-auto w-full max-w-lg max-h-[90vh] overflow-y-auto glass border border-[#8A2BE2]/30 rounded-sm shadow-glow"
//               onClick={(e) => e.stopPropagation()}
//             >
//               {/* Header */}
//               <div className="sticky top-0 glass border-b border-[#2a2a2a] px-6 py-4 flex items-start justify-between gap-4">
//                 <div>
//                   <div className="flex items-center gap-2">
//                     <h3 className="font-display text-lg font-bold text-white tracking-wide">
//                       {event.name}
//                     </h3>
//                   </div>
//                   <div className="flex items-center gap-3 mt-1">
//                     <span className="font-mono text-xs text-text-muted">{event.date}</span>
//                     <span className="font-mono text-xs text-[#8A2BE2] font-semibold">
//                       {event.isFree ? 'Free' : `₹${event.price}/${event.priceUnit}`}
//                     </span>
//                   </div>
//                 </div>
//                 <button
//                   onClick={onClose}
//                   className="text-text-muted hover:text-white transition-colors mt-1 cursor-pointer"
//                 >
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="w-5 h-5"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                   </svg>
//                 </button>
//               </div>

//               {/* Form */}
//               <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
//                 <InputField label="Full Name *" error={errors.participant_name?.message}>
//                   <input
//                     {...register('participant_name', { required: 'Name is required' })}
//                     className={inputClass}
//                     placeholder="Your full name"
//                   />
//                 </InputField>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <InputField label="Email *" error={errors.email?.message}>
//                     <input
//                       {...register('email', {
//                         required: 'Email is required',
//                         pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
//                       })}
//                       type="email"
//                       className={inputClass}
//                       placeholder="you@example.com"
//                     />
//                   </InputField>

//                   <InputField label="Phone *" error={errors.phone?.message}>
//                     <input
//                       {...register('phone', {
//                         required: 'Phone is required',
//                         pattern: { value: /^[6-9]\d{9}$/, message: 'Invalid Indian phone number' },
//                       })}
//                       type="tel"
//                       className={inputClass}
//                       placeholder="10-digit mobile"
//                     />
//                   </InputField>
//                 </div>

//                 <InputField label="College / Institution *" error={errors.college?.message}>
//                   <input
//                     {...register('college', { required: 'College is required' })}
//                     className={inputClass}
//                     placeholder="Your college name"
//                   />
//                 </InputField>

//                 {isTeamEvent && (
//                   <>
//                     <InputField label="Team Name" error={errors.team_name?.message}>
//                       <input
//                         {...register('team_name')}
//                         className={inputClass}
//                         placeholder="Your team name"
//                       />
//                     </InputField>

//                     <InputField label="Number of Members *" error={errors.num_members?.message}>
//                       <input
//                         {...register('num_members', {
//                           required: true,
//                           min: 1,
//                           max: 15,
//                           valueAsNumber: true,
//                         })}
//                         type="number"
//                         min={1}
//                         max={15}
//                         className={inputClass}
//                       />
//                     </InputField>

//                     {numMembers > 1 && (
//                       <InputField label="Other Member Names (comma-separated)">
//                         <input
//                           {...register('member_names')}
//                           className={inputClass}
//                           placeholder="Alice, Bob, Charlie"
//                         />
//                       </InputField>
//                     )}
//                   </>
//                 )}

//                 {payError && (
//                   <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-sm px-3 py-2">
//                     {payError}
//                   </p>
//                 )}

//                 {/* Amount summary */}
//                 {!event.isFree && (
//                   <div className="flex items-center justify-between p-3 bg-[#8A2BE2]/10 border border-[#8A2BE2]/25 rounded-sm">
//                     <span className="text-sm text-text-muted">Registration Fee</span>
//                     <span className="font-mono font-semibold text-[#8A2BE2]">
//                       ₹{event.price}
//                     </span>
//                   </div>
//                 )}

//                 <NeonButton
//                   type="submit"
//                   variant="primary"
//                   size="lg"
//                   fullWidth
//                   disabled={isLoading}
//                 >
//                   {isLoading
//                     ? payState === 'redirecting'
//                       ? 'Redirecting to Payment…'
//                       : 'Processing…'
//                     : event.isFree
//                     ? 'Register for Free'
//                     : `Pay ₹${event.price} & Register`}
//                 </NeonButton>

//                 <p className="text-center font-mono text-[10px] text-text-muted">
//                   Powered by Cashfree Payments · Secure & Encrypted
//                 </p>
//               </form>
//             </div>
//           </motion.div>
//         </>
//       )}
//     </AnimatePresence>
//   )
// }
