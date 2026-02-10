declare module '*.webp'
declare module '*.gif'
declare module '*.png'
declare module '*.jpg'
declare module '*.jpeg'
declare module '*.mp4'
declare module '*.webm'
declare module '*.module.css'
declare module '*.module.scss'
declare module '*.svg' {
  import React = require('react')
  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>
  const src: string
  export default src
}
