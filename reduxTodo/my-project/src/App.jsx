import AddTodo from "./components/AddTodo";

import { useSelector } from "react-redux";
import TodoItem from "./components/TodoItem";

function App() {
  const todos = useSelector((state) => state.todos);
  return (
    <>
      <div className="bg-slate-900 min-h-screen">
        <AddTodo />
        {/* <Todos /> */}

        <div className="mb-4 text-2xl font-bold leading-none tracking-tight text-white md:text-5xl lg:text-6xl dark:text-white flex items-center justify-center">
          My Todo List
        </div>
        {todos?.map((todo) => (
          <div key={todo.id}>
            <TodoItem todo={todo} />
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
