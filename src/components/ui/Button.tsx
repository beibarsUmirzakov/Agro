import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string
  size?: 'small' | 'md' | 'lg'
  variant?: 'default' | 'outline' | 'green'
}

const Button: React.FC<ButtonProps> = ({
  text,
  size = 'small',
  variant = 'default',
  className = '',
  disabled = false,
  type = 'button',
  ...props
}) => {
  const sizeStyles: Record<string, string> = {
    small: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg font-bold',
  }

  const variantStyles: Record<string, string> = {
    default: 'bg-stone-900 text-white hover:bg-stone-800 disabled:bg-stone-300',
    outline:
      'border border-stone-200 text-stone-900 hover:bg-stone-50 disabled:opacity-50',
    green: 'bg-green-600 text-white hover:bg-green-700 disabled:bg-green-300',
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={`
                inline-grid place-items-center rounded-xl transition-all 
                ${!disabled ? 'active:scale-95 cursor-pointer' : 'cursor-not-allowed'}
                ${sizeStyles[size]} 
                ${variantStyles[variant]} 
                ${className}
            `}
      {...props}
    >
      {text}
    </button>
  )
}

export default Button
