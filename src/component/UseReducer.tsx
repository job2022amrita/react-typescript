import React, { useReducer } from 'react'
const initialState = {
        count: 0
    }
type counterStateType = {
    count: number
}

const INCREMENT = "INCREMENT"
const DECREMENT = "DECREMENT"
const RESET = "RESET"
const INCREMENTBYVALUE = "INCREMENTBYVALUE"

type IncrementActionType = {type: "INCREMENT"}
type DecrementActionType = {type: "DECREMENT"}
type ResetActionType = {type: "RESET"}
type IncrementByValueActionType = {type: "INCREMENTBYVALUE"}

type CounterActionType = IncrementActionType |  DecrementActionType | ResetActionType | IncrementByValueActionType


const reducer = (state: counterStateType, action : CounterActionType) => {
 switch (action.type){
    case INCREMENT:
        return {count: state.count + 1}
    case DECREMENT:
        return {count: state.count - 1}
    case RESET:
        return {count: 0}
    case INCREMENTBYVALUE:
        return {count: state.count + 5}
    default:
        throw new Error();

 }
}
const UseReducer = () => {
    const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
        <h1>Counter by UseReducer Hook in TypeScript</h1>
        <h3>Count: {state.count}</h3>
        <button onClick={() => dispatch({type: INCREMENT})}>Increment</button>
        <button onClick={() => dispatch({type: DECREMENT})}>Decrement</button>
        <button onClick={() => dispatch({type: RESET})}>Reset</button>
        <button onClick={() => dispatch({type: INCREMENTBYVALUE})}>IncrementByValue</button>
    </div>
  )
}

export default UseReducer