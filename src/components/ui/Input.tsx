import { forwardRef, type InputHTMLAttributes } from 'react'

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
  type?: 'text' | 'number' | 'tel' | 'date'
  error?: string
  helperText?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, type = 'text', error, helperText, className = '', ...props }, ref) => {
    return (
      <div className={className}>
        <div className="relative">
          <input
            ref={ref}
            type={type}
            placeholder=" "
            className={`peer w-full rounded-lg border bg-white px-3 pb-2 pt-5 text-text outline-none transition-colors ${error ? 'border-error focus:ring-2 focus:ring-error/20' : 'border-border focus:border-primary focus:ring-2 focus:ring-primary/20'} disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-text-muted`}
            {...props}
          />
          <label
            className={`absolute left-3 top-1 text-xs transition-all duration-200 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs ${error ? 'text-error peer-focus:text-error' : 'text-text-muted peer-focus:text-primary'}`}
          >
            {label}
          </label>
        </div>
        {error && <p className="mt-1 text-sm text-error">{error}</p>}
        {helperText && !error && <p className="mt-1 text-sm text-text-muted">{helperText}</p>}
      </div>
    )
  },
)

Input.displayName = 'Input'

export { Input }
