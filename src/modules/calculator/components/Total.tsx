import React from 'react'
import Button from './Button'

interface Props {
  reset: () => void
  tipAmount: () => number
  total: () => number
}

interface TotalItemProps extends React.ComponentProps<'p'> {
  value: number
}

const Total = ({ reset, tipAmount, total }: Props) => {
  const handleReset = () => {
    reset()
  }

  return (
    <div className='bg-Green-900 rounded-[15px] py-6 px-8 text-White lg:w-[413px] lg:p-8 lg:flex lg:flex-col lg:justify-between'>
      <div>
        <TotalItem value={tipAmount()}>Tip Amount</TotalItem>
        <TotalItem value={total()}>Total</TotalItem>
      </div>

      <Button.Default onClick={handleReset}>reset</Button.Default>
    </div>
  )
}

const TotalItem = ({ value, ...props }: TotalItemProps) => {
  return (
    <div className='flex justify-between mb-7 lg:mb-[52px]'>
      <div>
        <p
          className='font-bold'
          {...props}
        />
        <p className='text-[13px] text-Grey-400'>/ person</p>
      </div>
      <p className='font-bold text-[32px] text-Green-400 md:text-5xl'>${value.toFixed(2)}</p>
    </div>
  )
}

export default Total
