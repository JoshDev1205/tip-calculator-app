import { Input, Button, Total } from '../components'
import { useCalculatorStore } from '../store'

const tips = [5, 10, 15, 25, 50]

const Page = () => {
  const store = useCalculatorStore()

  const handleClick = (newPercent: number) => {
    store.setHasCustomValue(false)
    store.setTipPercent(newPercent)
  }

  return (
    <div className='bg-white p-8 rounded-[25px] m-auto my-10 md:w-[608px] md:px-20 md:py-12 lg:w-[920px] lg:p-8 lg:flex lg:gap-12'>
      <div className='flex-1'>
        <Input
          label='Bill'
          variant='bill'
          value={store.bill}
          setValue={store.setBill}
          iconUrl='/images/icon-dollar.svg'
        />

        <h2 className='font-bold text-Grey-500 pb-2'>Select Tip %</h2>

        <div className='grid grid-cols-2 gap-4 mb-8'>
          {tips.map((tip) => (
            <Button.Percent
              key={tip}
              percent={tip}
              percentSelected={store.tipPercent}
              onClick={() => handleClick(tip)}
            />
          ))}

          <Button.Custom setTipPercent={(percent: number) => store.setTipPercent(percent)} />
        </div>
        <Input
          variant='people'
          value={store.people}
          label='Number of people'
          setValue={store.setPeople}
          iconUrl='/images/icon-person.svg'
        />
      </div>
      <Total
        reset={() => store.reset()}
        tipAmount={() => store.tipAmount()}
        total={() => store.total()}
      />
    </div>
  )
}

export default Page
