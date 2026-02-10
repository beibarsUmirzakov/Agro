import React from 'react'
import Button from './Button' // Твой новый компонент

interface CardProps {
  id?: number | string
  title: string
  image: string
  subtitle?: string
  variant?: 'default' | 'active'
  className?: string
  onClick?: () => void
}

const Card: React.FC<CardProps> = ({
  title,
  image,
  subtitle,
  variant = 'default',
  className = '',
  onClick,
}) => {
  const isEmoji = image.length <= 2

  return (
    <div
      onClick={onClick}
      className={`
        group cursor-pointer transition-all duration-300 rounded-xl border p-4
        ${variant === 'active' ? 'bg-blue-50/50 border-blue-200' : 'bg-white border-stone-100 shadow-sm'}
        ${className}
      `}
    >
      {/* Твоя структура flex-col для мобилки и flex-row для md */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
        {/* Твой контейнер изображения */}
        <div
          className="
          w-16 h-16 md:w-20 md:h-20 
          bg-stone-100 rounded-xl flex-shrink-0 
          grid place-items-center overflow-hidden
        "
        >
          {isEmoji ? (
            <span className="text-3xl md:text-4xl">{image}</span>
          ) : (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform"
            />
          )}
        </div>

        {/* Твоя контентная часть */}
        <div className="flex-1 min-w-0 text-center md:text-left">
          <h3 className="text-card-title font-bold text-stone-900 truncate">
            {title}
          </h3>

          {subtitle && (
            <p className="text-caption text-stone-500 line-clamp-2 mt-1">
              {subtitle}
            </p>
          )}

          {/* Вместо простого текста теперь твоя Кнопка */}
          <div className="mt-3 md:mt-2">
            <Button
              text="Подробнее"
              size="small"
              variant={variant === 'active' ? 'green' : 'outline'}
              className="w-full md:w-auto" // На мобилке кнопка на всю ширину для удобства
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Card
