import React, { useEffect } from 'react'
import { useState } from 'react'
const Example1 = () => {

    const [num, setnum] = useState(0)
    const [num2, setnum2] = useState(0)
    useEffect(function () {
        console.log('use effect is running...');

    }, [num])
    return (
        <div>
            <h1>num is{num}</h1>
            <h1>num 2 is {num2}</h1>
            <button onMouseEnter={() => {
                setnum(num + 1)

            }
            } onMouseLeave={() => {
                setnum2(num2 + 10)
            }}>click </button>
        </div>
    )
}

export default Example1