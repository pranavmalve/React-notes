import React from 'react'

const Card = (Propshai) => {
        
  return (
    <div className='parent'>
   <div className='card'>
    <img src={Propshai.img}/>
    <h1>{Propshai.user} , {Propshai.age}</h1>
     <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Culpa, est?</p>
     <button>View Profile</button>
      </div>
      
   </div>
  )
}

export default Card;