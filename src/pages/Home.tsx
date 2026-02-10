import React from 'react'
import Card from '../components/ui/Card'
import { ICategory, IAd } from '../types/Type'
import Traktor from '../media/images/Traktor.png'
import Button from '../components/ui/Button'

const categories: ICategory[] = [
  { id: 1, title: 'Тракторы', image: '🚜', variant: 'active' },
  { id: 2, title: 'Посевная', image: '🌱' },
  { id: 3, title: 'Уборка', image: '🌾' },
  { id: 4, title: 'Другие услуги', image: '🛠' },
]

const ads: IAd[] = [
  {
    id: 1,
    title: 'Аренда трактора с сеялкой',
    subtitle: 'Мощный трактор 250 л.с.',
    image:
      'https://images.unsplash.com/photo-1592919016381-f07eba52922e?q=80&w=400',
  },
  {
    id: 2,
    title: 'Ремонт комбайнов',
    subtitle: 'Выезд мастера за 2 часа',
    image:
      'https://images.unsplash.com/photo-1530268577195-23f790c64985?q=80&w=400',
  },
]

const Home: React.FC = () => {
  return (
    <main>
      <section className="relative w-full min-h-[250px] md:h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full object-cover h-full"
            alt="Background"
            src={Traktor}
          ></img>
          <div className="h-auto absolute inset-0 bg-black/40"></div>
        </div>
        <div className="container px-4 relative z-20 text-white">
          <h1 className="text-lg md:text-hero md:text-4xl font-bold leading-tight mb-2 md:mb-4">
            Найдите сельхоз-услуги рядом рядом с собой
          </h1>
          <p className="hidden sm:block text-sm md:text-xl opacity-90 mb-6 md:mb-8">
            {' '}
            Платформа для поиска тракторов и агро-уелус Без посредников.
          </p>
          <div className="flex justify-start border-box gap-3">
            <Button
              className="md:px-10 md:py-5 md:text-xl"
              size="small"
              text="Я Фермер"
              variant="green"
            />
            <Button
              className="!text-white border-white md:px-10 md:py-5 md:text-xl"
              text="Я Владелец техники"
              size="small"
              variant="default"
            />
          </div>
        </div>
      </section>

      <section className="relative w-full min-h-[250px] md:h-[500px] items-center overflow-hidden mt-10">
        <h1 className="text-xl text-center md:text-hero md:text-4xl font-bold leading-tight mb-2 md:mb-4">
          Популярные услуги
        </h1>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((el) => (
            <Card key={el.id} title={el.title} image={el.image} />
          ))}
        </div>

        <div className="container mx-full px-4 my-4 mx-auto">
          <div className="relative flex items-center">
            <span className="absolute left-4 text-stone-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <input
              className="w-full bg-gray-200 border-stone-200 py-3 pl-12 pr-4 rounded-2xl text-brand-dark placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all shadow-sm"
              placeholder="Поиск техники"
            ></input>
            <Button
              variant="green"
              className="!text-white ml-5 border-white md:px-10 md:py-3 md:text-xl"
              text="Найти"
              size="md"
            ></Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 my-16">
        <div className="grid grid-cols-2 gap-12">
          <div className="border-box text-center">
            <h3 className="font-bold text-lg mb-6 text-brand-dark">
              Для фермеров
            </h3>
            <ul className="space-y-4 ">
              <li className="flex items-center gap-3">
                <a href="#" className="flex items-center gap-3 group">
                  <span className="w-4 h-4 rounded-full bg-green-900 shrink-0" />
                  <span className="text-stone-600 group-hover:text-brand-green transition-colors">
                    Быстрый поиск
                  </span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-3 group">
                  <span className="w-4 h-4 rounded-full bg-green-900 shrink-0" />
                  <span className="text-stone-600 group-hover:text-brand-green transition-colors">
                    Прозрачные цены
                  </span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-3 group">
                  <span className="w-4 h-4 rounded-full bg-green-900 shrink-0" />
                  <span className="text-stone-600 group-hover:text-brand-green transition-colors">
                    Без посредников
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div className="border-box">
            <h3 className="font-bold text-center text-lg mb-6 text-brand-dark">
              Для Водителей
            </h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="flex items-center gap-3 group">
                  <span className="w-4 h-4 rounded-full bg-green-900 shrink-0" />
                  <span className="text-stone-600 group-hover:text-brand-green transition-colors">
                    Больше клиентов
                  </span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-3 group">
                  <span className="w-4 h-4 rounded-full bg-green-900 shrink-0" />
                  <span className="text-stone-600 group-hover:text-brand-green transition-colors underline decoration-brand-green/30 underline-offset-4">
                    Удобный календарь
                  </span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-3 group">
                  <span className="w-4 h-4 rounded-full bg-green-900 shrink-0" />
                  <span className="text-stone-600 group-hover:text-brand-green transition-colors">
                    Гарантия заявок
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
