const initState={count:0}

export function ReducerFun(state=initState,action)
{
    switch(action.type)
    {
        case "INCR" :{
            return {...state,count:state.count+1}
        }
        case "DECR" :{
            return {...state,count:state.count-1}
        }
        case "RESET" : {
            return {...state,count:0}
        }
        default :{
            return state
        }
    }
}