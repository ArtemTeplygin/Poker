import { forwardRef } from 'react'
import clsx from 'clsx'

import s from './Block.module.scss'

type BlockProps = {
  label: string
  animated?: boolean
}

const Block = forwardRef<HTMLDivElement, BlockProps>(({ label, animated }, ref) => {
  return (
    <div ref={ref} className={clsx(s.block, animated && s.animated)}>
      {label}
    </div>
  )
})

Block.displayName = 'Block'

export default Block
