import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

 const Counter = () => {
    const count=useSelector(state=>state.count)
    const dispatch=useDispatch();
    console.log(count);
    
    function increment(){
        dispatch({type:"INCR"})
    }
    
    function decrement(){
         dispatch({type:"DECR"})
    }
    function reset()
    {
                dispatch({type:"RESET"})
    }

  return (
    <>
    <h1>COUNTER:{count}</h1>
    <button onClick={increment}>INCREMENT</button>
    <button onClick={decrement}>DECREMENT</button>
    <button onClick={reset}>RESET</button>
    </>
    
  )
}

export default Counter