import React from 'react'

interface PercentButtonProps extends React.ComponentProps<'button'> {
  percent: number
  percentSelected: number
}

interface CustomButtonProps {
  setTipPercent: (value: number) => void
}

const DefaultButton = ({ onClick, ...props }: React.ComponentProps<'button'>) => {
  return (
    <button
      className='bg-Green-400 text-Green-900 uppercase font-bold text-center w-full rounded-[5px] text-[20px] h-12 cursor-pointer hover:bg-Green-200 transition-colors'
      onClick={onClick}
      {...props}
    />
  )
}

const PercentButton = ({ percent = 5, percentSelected = 0, ...props }: PercentButtonProps) => {
  const isActive = percent === percentSelected

  return (
    <DefaultButton
      className={`text-2xl font-bold h-12 rounded-[5px] cursor-pointer ${
        isActive
          ? 'bg-Green-200 text-Green-900'
          : 'bg-Green-900 text-Grey-50 hover:bg-Green-200 hover:text-Green-900'
      } transition-colors`}
      {...props}
    >
      {percent}%
    </DefaultButton>
  )
}

const CustomButton = ({ setTipPercent }: CustomButtonProps) => {
  const [isEditable, setIsEditable] = React.useState(false)
  const [buttonValue, setButtonValue] = React.useState('Custom')
  const [inputValue, setInputValue] = React.useState('')

  const handleClick = () => {
    setIsEditable(true)
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value

    if (value.trim() !== '') {
      setNewValue(value)
    } else {
      setNewValue('0')
    }
  }

  const handleEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setNewValue(e.currentTarget.value)
    }
  }

  const setNewValue = (value: string) => {
    if (value.trim() === '') {
      setButtonValue('0%')
      setTipPercent(0)
    } else {
      setTipPercent(Number(value))
      setButtonValue(`${value}%`)
    }

    setIsEditable(false)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const currentInputValue = e.target.value
    const decimalsRegExp = /^\d*\.?\d*$/

    const isValid = decimalsRegExp.test(currentInputValue)

    if (!isValid) return

    setInputValue(currentInputValue)
  }

  return (
    <>
      {isEditable ? (
        <input
          onChange={handleChange}
          className='p-2 focus:outline-Green-400 text-right caret-Green-400 text-2xl font-bold text-Green-900 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none'
          type='number'
          autoFocus
          onBlur={handleBlur}
          onKeyDown={handleEnter}
          value={inputValue}
        />
      ) : (
        <DefaultButton
          className={`text-2xl font-bold h-12 rounded-[5px] cursor-pointer bg-Grey-200 text-Grey-500 hover:bg-Grey-50 hover:text-Grey-500 transition-colors`}
          onClick={handleClick}
        >
          {buttonValue}
        </DefaultButton>
      )}
    </>
  )
}

const Button = {
  Percent: PercentButton,
  Default: DefaultButton,
  Custom: CustomButton,
}

export default Button
