import type { FC, ReactNode } from 'react'

interface CardProps {
  title?: string
  children: ReactNode
  className?: string
}

const Card: FC<CardProps> = ({ title, children, className = '' }) => (
  <div className={`bg-white border border-border shadow-sm rounded-lg p-6 ${className}`}>
    {title && <h3 className="text-lg font-semibold text-text mb-4">{title}</h3>}
    {children}
  </div>
)

export { Card }
