import {createSlice} from '@reduxjs/toolkit';
// This code defines a Redux slice for a simple counter application.

const counter = createSlice({
    // createSlice is a function that creates a slice of the Redux store,
    //  it takes an object with three properties: name, initialState, and reducers
    name: 'counter',
    initialState: {
        value: 0,
    },
    // initialState is the state of the slice, it can be an object or an array,
    reducers: {
        increment: (state) => {
        state.value += 1;
        },
        // increment is a reducer function that takes the current state and an action,
        decrement: (state) => {
        state.value -= 1;
        },
        // decrement is a reducer function that takes the current state and an action,
        },  
})
// reducers are functions that take the current state and an action, and return a new state
export const {increment, decrement} = counter.actions; // export the actions so they can be used in components
export default counter.reducer; /// export the actions and the reducer