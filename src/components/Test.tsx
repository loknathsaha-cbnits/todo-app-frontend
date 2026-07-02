import { useCounterStore } from '@/count'
import React from 'react'

const Test = () => {

    const count = useCounterStore(state => state.count)
    const increment = useCounterStore(state => state.increment)
    const decrement = useCounterStore(state => state.decrement)
    return (
        <div className='flex flex-col justify-center items-center mt-5'>
            Counter: {count}
            <div>
                <button onClick={increment} className=' border bg-amber-400 p-1'>increment</button>
                <button onClick={decrement} className='border bg-amber-400 p-1'>decrement</button>
            </div>
        </div>
    )
}

export default Test