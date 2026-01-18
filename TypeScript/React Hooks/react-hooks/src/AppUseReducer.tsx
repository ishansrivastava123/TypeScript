import { useReducer } from "react";

type StateType = {
    count: number;
}

type ActionType = {
    type: "Increment" | "Decrement";
    payload: number;
}

const reducer = (state: StateType, action: ActionType): StateType => {
    switch (action.type) {
        case "Increment":
            return {count: (state.count + action.payload)};

        case "Decrement":
            return {count: (state.count - action.payload)};
    
        default:
            return state;
    }
}

const initialState: StateType = {
    count: 0
}

function AppUseReducer() {
    const [state, dispatch] = useReducer(reducer, initialState);

    const increment = () => {
        dispatch({
            type: "Increment",
            payload: 1
        })
    }

    const decrement = () => {
        dispatch({
            type: "Decrement",
            payload: 1
        })
    }

    return (
        <div>
            <p>Counter</p>
            <p>Count: {state.count}</p>
            <button onClick={increment}>
                +1
            </button>
            <button onClick={decrement}>
                -1
            </button>
        </div>
    )
}

export default AppUseReducer