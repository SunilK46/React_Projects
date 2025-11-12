import React from 'react'
import { createStore } from 'redux'
import { Reducer_Atm } from './Reducer_Atm'

const Store = createStore(Reducer_Atm)
export default Store