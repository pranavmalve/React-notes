import React, { useState } from 'react'

const App = () => {
  const [scrollSpeed, setScrollSpeed] = useState(0)

  const onscrolling = (val) => {
    setScrollSpeed(val)
  }

  return (
    <div>
      <h2>Hello</h2>

      <button
        onWheel={(e) => {
          onscrolling(e.deltaY)
        }}
      >
        Scroll here
      </button>

      <p>Scrolling at speed {scrollSpeed}</p>
    </div>
  )
}

export default App