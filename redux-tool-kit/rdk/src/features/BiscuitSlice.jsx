import { createSlice } from "@reduxjs/toolkit";

const BiscuitSlice=createSlice({
    name:"biscuit",
    initialState:0,
    reducers:{
        increment_b:state=>state+1,
        decrement_b:state=>state-1
    }
})

export const{increment_b,decrement_b}=BiscuitSlice.actions
export default BiscuitSlice.reducer