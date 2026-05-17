import React from 'react'
import Navbar from './components/Navbar'
const [theme, setTheme] = useState('light')

const App = () => {
  return (
    <div>
      <Navbar theme={theme} />



    </div>
  )
}

export default App