const InitBal={balance:0}
export function Reducer_Atm(state=InitBal,action) {
switch(action.type)
{
    case "DEPOSIT" :{
        return {...state,balance:state.balance+action.payload}
    }
    case "WITHDRAW" :{
        if(state.balance>=action.payload)
            {return {...state,balance:state.balance-action.payload}}
        else{
            return state
        } 
    }
    case "RESET" : {
        return {balance:0}
    }
    default :
        return state
    

}
}