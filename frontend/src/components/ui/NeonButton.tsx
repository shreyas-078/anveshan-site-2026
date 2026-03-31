import React from 'react'
import { motion } from 'framer-motion'

interface NeonButtonProps {
  children: React.ReactNode
  onClick?: () => void
  type?: 'button' | 'submit'
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  className?: string
  fullWidth?: boolean
}

export function NeonButton({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  fullWidth = false,
}: NeonButtonProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  const variantClasses = {
    primary: `
      bg-[#8A2BE2] text-white border border-[#8A2BE2]
      hover:bg-[#6a1eb0] hover:shadow-glow
      active:scale-95
    `,
    outline: `
      bg-transparent text-[#8A2BE2] border border-[#8A2BE2]
      hover:bg-[#8A2BE2]/10 hover:shadow-glow-sm
      active:scale-95
    `,
    ghost: `
      bg-transparent text-text-muted border border-[#2a2a2a]
      hover:border-[#8A2BE2]/50 hover:text-text
      active:scale-95
    `,
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      className={`
        font-display font-semibold tracking-wider uppercase
        transition-all duration-200 rounded-sm cursor-pointer
        disabled:opacity-40 disabled:cursor-not-allowed
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {children}
    </motion.button>
  )
}
