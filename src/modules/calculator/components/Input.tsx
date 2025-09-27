import React from 'react'

type InputVariant = 'bill' | 'people'

interface Props extends React.ComponentProps<'input'> {
  label: string
  iconUrl?: string
  variant: InputVariant
  setValue: (value: number) => void
}

const decimalsRegExp = /^\d*\.?\d*$/
const numbersRegExp = /^\d*$/

const Input = ({ value, label, iconUrl, variant, setValue }: Props) => {
  const [localValue, setLocalValue] = React.useState(value?.toString())
  const [error, setError] = React.useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value

    const regExp = variant === 'bill' ? decimalsRegExp : numbersRegExp

    const isValid = regExp.test(newValue)

    if (!isValid) return

    setLocalValue(newValue)

    if (newValue === '' || newValue === '0') {
      setValue(0)
      setError(true)
    } else {
      setError(false)
      setValue(Number(newValue))
    }
  }

  React.useEffect(() => {
    setLocalValue(value?.toString())
  }, [value])

  return (
    <div className='flex flex-col mb-8'>
      <div className='flex justify-between mb-2'>
        <label
          className='font-bold text-Grey-500'
          htmlFor={variant}
        >
          {label}
        </label>
        {variant === 'people' && (
          <p className={`text-Orange-400 font-bold ${error ? 'block' : 'hidden'}`}>Can't be zero</p>
        )}
      </div>
      <div className='relative'>
        <input
          id={variant}
          type='number'
          value={localValue}
          onChange={handleChange}
          className={`
            bg-Grey-50 rounded-[5px] focus:ouline-1 focus:outline-Green-400 input-none cursor-pointer h-12 w-full text-right pr-4 text-2xl font-bold text-Green-900 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none
            ${error && 'focus:outline-Orange-400'} 
          `}
        />
        {iconUrl && (
          <img
            className='absolute top-4 left-2'
            src={iconUrl}
            alt='icon'
          />
        )}
      </div>
    </div>
  )
}

export default Input
