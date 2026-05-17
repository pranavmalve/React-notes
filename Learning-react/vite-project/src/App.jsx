import { useState } from "react";
/*
useState  , count= 0 , setCount
setCount ki value ko update kar sakte ho  , and app function  ko re-render(dubara call) call sakte hoo

*/

function App () {
  

const [count , setCount] = useState(0);
function increaseNumber () 
{
  setCount(count+1);
}

 /* let count=0;
  function increaseNumber ()
  {
    count++;
    console.log(count); 
    const para = document.querySelector('p');
    para.textContent = `Counter:${count}`;
    const button = document.querySelector('button');
    button.textContent = `Increment:${count}`; 
  }*/
  return(
    <>
    <p>Counter : {count}</p>
    <button onClick={increaseNumber}>Increment {count}</button>

    
    </>
  )

}
export default App;