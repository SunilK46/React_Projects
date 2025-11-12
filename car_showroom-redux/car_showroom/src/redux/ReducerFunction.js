const InitCars={car800:100,
    defender:100
}

 export function ReducerFunction(state=InitCars,action){
    switch(action.type){
        case "BUY_800":{
            return {...state,car800:state.car800-action.payload}
        }
         case "BUY_DEFENDER":{
            return {...state,defender:state.defender-action.payload}
        }
        default :
        return state
    }

}
 