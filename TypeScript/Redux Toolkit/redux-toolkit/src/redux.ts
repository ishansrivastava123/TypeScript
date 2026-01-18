// import { configureStore, createAction, createReducer } from '@reduxjs/toolkit';

// interface StateType {
//     count: number;
// }

// const initialState: StateType = {
//     count: 0
// }

// const increment = createAction("increment");
// const decrement = createAction("decrement");

// let reducer = createReducer(initialState, (builder) => {
//     builder
//     .addCase(increment, (state) => {
//         state.count += 1;
//     })
//     .addCase(decrement, (state) => {
//         state.count -= 1;
//     })
// });

// export const store = configureStore({reducer});

// --------------------- Using createSlice ---------------------

import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface StateType {
    count: number;
}

const initialState: StateType = {
    count: 0
}

const rootSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        increment: (state) => {
            state.count += 1;
        },
        decrement: (state) => {
            state.count -= 1;
        },
        modifyByValue: (state, action: PayloadAction<number>) => {
            state.count += action.payload
        }
    }
})

export const { increment, decrement, modifyByValue } = rootSlice.actions;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const store = configureStore({reducer: rootSlice.reducer});