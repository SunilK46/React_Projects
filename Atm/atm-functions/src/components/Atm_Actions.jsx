import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Atm_Actions = () => {
const state=useSelector(state=>state.balance)
const dispatch=useDispatch();

function deposit(){
        dispatch({type:"DEPOSIT" ,payload:1000})
}

function withdraw(){
    dispatch({type:"WITHDRAW" , payload:500})
}

function reset(){
    dispatch({type:"RESET"})
}


  return (
    <div>
        <h1>Balance:{state}</h1>
        <button onClick={deposit}>DEPOSIT</button>
        <button onClick={withdraw}>WITHDRAW</button>
        <button onClick={reset}>RESET</button>
    </div>
  )
}

export default Atm_Actions