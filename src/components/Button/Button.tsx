import s from './Button.module.scss'

type ButtonProps = {
  onClick: () => void
  disabled: boolean
  timeLeft: number
}

const Button = ({ onClick, disabled, timeLeft }: ButtonProps) => {
  return (
    <button className={s.startBtn} onClick={onClick} disabled={disabled}>
      {disabled && timeLeft > 0 ? timeLeft : 'START'}
    </button>
  )
}

export default Button
