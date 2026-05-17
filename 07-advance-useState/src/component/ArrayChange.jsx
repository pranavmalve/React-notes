import React, { useState } from 'react'

const ArrayChange = () => {
    const [number, setnumber] = useState({user:'Pranav' , age:20})
    const btnClicked1  = () =>
    {
        const newNum  = {...number}
        newNum.user='Shiv'
        newNum.age=1000
        setnumber(newNum)
    }

  return (
    <div>
<h1>{number.user}{number.age}</h1>
<button onClick={btnClicked1}>Click To see magic</button>

    </div>
  )
}

export default ArrayChange