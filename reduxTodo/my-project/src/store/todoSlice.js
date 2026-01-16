import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todos: [
    {
      id: 1,
      text: "hello world",
    },
  ],
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    //current state of store is given by state
    //to get values use action || action has data
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        text: action.payload,
      };
      state.todos.push(todo);
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((td) => td.id !== action.payload);
    },
    updateTodo: (state, action) => {
      state.todos = state.todos.map((todo) => {
        if (todo.id == action.payload.id) {
          //   td.text == action.payload;
          return { 
            ...todo,
            text: action.payload.text,
          };
        }
        return todo;
      });
    },
  },
});
//If you don't spread the todo object and directly modify its properties, you would be mutating the state, which can lead to unexpected behavior and bugs in your application, especially in a Redux environment. By spreading the object and creating a new object with the desired changes, you are adhering to the principle of immutability, which is a core concept in Redux.

export default todoSlice.reducer;
export const { addTodo, removeTodo, updateTodo } = todoSlice.actions;
