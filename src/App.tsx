import { useRef } from 'react'

import Block from './components/Block/Block.tsx'
import Button from './components/Button/Button.tsx'
import Circle from './components/Circle/Circle.tsx'

import './App.css'
import { useCircleAnimation } from './hook/useCircleAnimation.ts'

function App() {
  const block1Ref = useRef<HTMLDivElement>(null)

  const block2Ref = useRef<HTMLDivElement>(null)

  const circleRef = useRef<HTMLDivElement>(null)

  const { isAnimating, timeLeft, startAnimation } = useCircleAnimation({
    fromRef: block1Ref,
    toRef: block2Ref,
    circleRef,
  })

  return (
    <div className="container">
      <div className="blocks-container">
        <Block label={'1'} ref={block1Ref} animated />
        <Block label={'2'} ref={block2Ref} />
      </div>

      <Circle ref={circleRef} />

      <div className="button-container">
        <Button
          onClick={startAnimation}
          disabled={isAnimating || timeLeft > 0}
          timeLeft={timeLeft}
        />
      </div>
    </div>
  )
}

export default App