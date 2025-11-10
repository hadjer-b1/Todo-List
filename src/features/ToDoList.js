import {createSlice} from '@reduxjs/toolkit';
// useDispatch is used to dispatch actions to the store, means to send actions to the store to update the state
// useSelector is used to select a part of the state from the store, means to get a part of the state from the store
// useStore is used to get the store itself, means to get the store object

const todoList = createSlice({
    name: 'todoList',
    initialState: {
        value: [
            // initialState is the state of the slice, it can be an object or an array,
            //  in this case it's an object with a value property that is an array of todo items
            {id: 1, text: 'Drop Your Task', completed: false},
            {id: 2, text: 'Nothing to do!? ', completed: false},
        ],
    },
    // reducers are functions that take the current state and an action, and return a new state
    // each reducer function is responsible for updating a part of the state, in this case we have three reducers: addTodo, toggleTodo, and removeTodo
    // addTodo is used to add a new todo item to the state
    // toggleTodo is used to toggle the completed state of a todo item
    // removeTodo is used to remove a todo item from the state
    // action.payload is used to get the data we need to add, remove or toggle
    // we can use the action.payload to get the data we need to add, remove or toggle
    reducers: {
        addTodo: (state, action) => {
            state.value.push({id: Date.now(), text: action.payload, completed: false});
            
        },
        // Date.now() is used to generate a unique id for the todo item, it returns the current timestamp in milliseconds
        // action.payload is used to get the text of the todo item to be added
        // state.value.push is used to add the new todo item to the state, it adds the new todo item to the end of the array
        toggleTodo: (state, action) => {
            const todo = state.value.find(todo => todo.id === action.payload);
            if (todo) {
                todo.completed = !todo.completed;
            }
        },
        removeTodo: (state, action) => {
            state.value = state.value.filter(todo => todo.id !== action.payload);
        },
    },
});
// splice can used like this:
// state.value.splice(index, 1);
// or like this:
// state.value = state.value.filter(todo => todo.id !== action.payload);
export const {addTodo, toggleTodo, removeTodo} = todoList.actions;
export default todoList.reducer;