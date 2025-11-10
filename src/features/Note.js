import {createSlice} from '@reduxjs/toolkit';

const note = createSlice({
    name: 'note',
    initialState: {
        value: [
            {id: 1, text: 'First Note', pinned: false},
            {id: 2, text: 'Second Note', pinned: false},
            {id: 3, text: 'Third Note', pinned:false}
        ]},
    reducers: {
        // we need to add action to call it only when we want to add a note, 
        // the things we need to do is to add a note, remove a note, and toggle a note
        // the cases we don't need to add action is when we want to toggle a note, or in genral far from this example, we don't need to add action when we don't need to nav somthing inside the state.
        // we can use the action.payload to get the data we need to add, remove or toggle

        addNote(state, action){
            state.value.push({
                id: Date.now(),
                 text: action.payload,
                  pinned:false});
        },
        removeNote(state, action){ 
            state.value = state.value.filter(task => task.id !== action.payload);
        },
        //toggleNote(){
             
        //}
    }
});
export const {addNote, removeNote} = note.actions;
export default note.reducer;