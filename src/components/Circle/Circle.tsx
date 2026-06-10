import { forwardRef } from 'react'
import s from './Circle.module.scss'

const Circle = forwardRef<HTMLDivElement>((_, ref) => {
  return <div ref={ref} className={s.circle}></div>
})

export default Circle
