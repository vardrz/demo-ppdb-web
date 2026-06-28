import type { FC, ReactNode } from 'react'

interface BadgeProps {
  color?: 'blue' | 'green' | 'amber' | 'red' | 'gray'
  size?: 'sm' | 'md'
  children: ReactNode
  className?: string
}

const colorStyles: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-800',
  green: 'bg-green-100 text-green-800',
  amber: 'bg-amber-100 text-amber-800',
  red: 'bg-red-100 text-red-800',
  gray: 'bg-gray-100 text-gray-800',
}

const sizeStyles: Record<string, string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
}

const Badge: FC<BadgeProps> = ({ color = 'gray', size = 'md', children, className = '' }) => (
  <span className={`inline-flex items-center rounded-full font-medium ${colorStyles[color]} ${sizeStyles[size]} ${className}`}>
    {children}
  </span>
)

export { Badge }
