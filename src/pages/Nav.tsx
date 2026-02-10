import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Nav: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { title: 'Услуги', path: '/' },
    { title: 'О нас', path: '/about' },
    { title: 'Контакты', path: '/contacts' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-stone-100 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 h-16 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🍃</span>
          <span className="font-bold text-xl tracking-tight text-stone-900">
            AGRO.KGZ
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <Link
              to={item.path}
              key={item.title}
              className="text-sm font-semibold text-stone-600 hover:text-green-600 transition-colors"
            >
              {item.title}
            </Link>
          ))}
        </nav>
        <button
          className="md:hidden p-2 text-stone-900 focus:outline-none"
          onClick={() => {
            setIsOpen(!isOpen)
          }}
        >
          <div className="w-6 h-5 flex flex-col justify-between">
            <span
              className={`h-0.5 bg-current transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}
            ></span>
            <span
              className={`h-0.5 bg-current transition-all ${isOpen ? 'opacity-0' : ''}`}
            ></span>
            <span
              className={`h-0.5 bg-current transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}
            ></span>
          </div>
        </button>
      </div>

      <div
        className={` absolute top-16 left-0 w-full bg-white border-b border-stone-100 transition-all duration-300 md:hidden${isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'}`}
      >
        <nav className="flex flex-col p-4">
          {menuItems.map((item) => (
            <Link
              to={item.path}
              key={item.title}
              onClick={() => setIsOpen(false)}
              className="py-3 text-base font-bold text-stone-900 border-b border-stone-50 last: border-0"
            >
              {item.title}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Nav
