import { configureStore } from "@reduxjs/toolkit";
import BiscuitSliceReducer from "../features/BiscuitSlice"
import CakeSliceReducer from "../features/CakeSlice"

export const store=configureStore({
    reducer:{
        biscuit:BiscuitSliceReducer,
        cake:CakeSliceReducer
        
    }
})

