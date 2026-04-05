import { motion, AnimatePresence } from 'framer-motion'
import { useCountdown } from '../../hooks/useCountdown'

interface DigitProps {
  value: number
  label: string
  delay: number
}

function Digit({ value, label, delay }: DigitProps) {
  const display = String(value).padStart(2, '0')

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      className="flex flex-col items-center"
    >
      <div className="relative overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={display}
            initial={{ y: '-100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="block font-mono text-5xl sm:text-6xl lg:text-7xl leading-none font-black text-white tabular-nums"
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1.5 font-mono text-[0.6rem] text-text-muted tracking-[0.35em] uppercase">
        {label}
      </span>
    </motion.div>
  )
}

export function CountdownTimer() {
  const { days, hours, minutes, seconds, isExpired } = useCountdown()

  if (isExpired) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-3"
      >
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8A2BE2] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8A2BE2]" />
          </span>
          <span className="font-mono text-[0.6rem] text-[#8A2BE2] tracking-[0.4em] uppercase">
            Live now
          </span>
        </div>
        <p className="font-azurite text-4xl sm:text-5xl lg:text-6xl text-white leading-none text-center">
          Enjoy the Fest!
        </p>
        <p className="font-mono text-[0.6rem] text-text-muted tracking-[0.3em] uppercase">
          Apr 09 – 11 &middot; JSSATE Bangalore
        </p>
      </motion.div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="font-mono text-[0.6rem] text-text-muted tracking-[0.35em] uppercase">
        Countdown to April 9, 2026
      </p>
      <div className="flex items-start gap-2 sm:gap-4">
        <Digit value={days} label="Days" delay={0.1} />
        <span className="font-mono text-4xl sm:text-5xl lg:text-6xl leading-none text-[#8A2BE2]/30 font-black select-none">
          :
        </span>
        <Digit value={hours} label="Hours" delay={0.2} />
        <span className="font-mono text-4xl sm:text-5xl lg:text-6xl leading-none text-[#8A2BE2]/30 font-black select-none">
          :
        </span>
        <Digit value={minutes} label="Mins" delay={0.3} />
        <span className="font-mono text-4xl sm:text-5xl lg:text-6xl leading-none text-[#8A2BE2]/30 font-black select-none">
          :
        </span>
        <Digit value={seconds} label="Secs" delay={0.4} />
      </div>
    </div>
  )
}
