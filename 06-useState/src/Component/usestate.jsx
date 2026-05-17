import React from 'react'

const usestate = () => {
  const [num, setNum] = useState(20)
  const [text, settext] = useState('Pranav')
  const [first, setfirst] = useState(second)
  const changeText = () => {
    settext('Rahul')
  }

  return (
    <div>
      <h1>Value of a is {num}</h1>
      <h1>Value of a is {text}</h1>
      <button onClick={changeText}>click to change text</button>
      <button onClick={() => { setNum(30) }}>click</button>


    </div>
  )
}

export default usestate