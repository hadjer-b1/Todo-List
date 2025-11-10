// to create a store for the application, we need to start by importing the following function
import {configureStore} from '@reduxjs/toolkit';
import TodoList from './features/ToDoList';
import Counter from './features/count'

const store = configureStore({
    reducer: {
        todoList: TodoList,
        counter: Counter
    }
})

export default store;