import React from 'react'
import Card from './component/Card'
import Navbar from './component/Navbar'



const App = () => {
  return (

<div className='parent'>
  <Card user="pranav" age={18} img="https://plus.unsplash.com/premium_photo-1774271492663-a7d50adbed56?q=80&w=415&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
    <Card user="Sarthak" age={20} img="https://plus.unsplash.com/premium_photo-1774271481336-845c3a07f690?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDMwfENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D"/>

</div>
    
  )
}

export default App