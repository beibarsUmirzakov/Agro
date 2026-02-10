export interface ICategory {
  id: number
  title: string
  image: string
  variant?: 'active' | 'default'
}

export interface IAd {
  id: number
  title: string
  subtitle: string
  image: string
}
