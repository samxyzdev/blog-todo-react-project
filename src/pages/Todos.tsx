import { useLoaderData } from "react-router-dom";
import { TodoList } from "../components/TodoCard";

type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

type UserTodosData = {
  userTodosData?: Todo[];
};

export function Todos({ userTodosData }: UserTodosData) {
  let todos;
  console.dir(userTodosData);
  if (userTodosData === undefined) {
    todos = useLoaderData<Todo[]>();
  } else {
    todos = userTodosData;
  }

  return (
    <div>
      <div className="container">
        <h1 className="page-title">Todos</h1>
        <ul>
          {todos.map((todo) => (
            <TodoList {...todo} todoTitle={todo.title} />
          ))}

          <li className="">et porro tempora</li>
        </ul>
      </div>
    </div>
  );
}
