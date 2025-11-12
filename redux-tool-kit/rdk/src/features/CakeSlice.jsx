import { createSlice } from "@reduxjs/toolkit";

const CakeSlice=createSlice({
    name:"cake",
    initialState:0,
    reducers:{
        increment_c:state=>state+1,
        decrement_c:state=>state-1
    }
})

export const{increment_c,decrement_c}=CakeSlice.actions
export default CakeSlice.reducer