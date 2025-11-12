import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement_b, increment_b } from '../features/BiscuitSlice'
import { decrement_c, increment_c } from '../features/CakeSlice'

const BakeryAction = () => {
const biscuit=useSelector(state=>state.biscuit)
const cake=useSelector(state=>state.cake)
const dispatch=useDispatch();

  return (<>
  <h1>BISCUIT COUNT :{biscuit}</h1>
<button onClick={()=>dispatch(increment_b())}>increment</button>    
    <button onClick={()=>dispatch(decrement_b())}>decrement</button>

     <h1>CAKE COUNT : {cake}</h1>
<button onClick={()=>dispatch(increment_c())}>increment</button>    
    <button onClick={()=>dispatch(decrement_c())}>decrement</button>

  </>


  )
}

export default BakeryAction