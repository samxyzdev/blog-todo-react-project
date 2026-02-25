export function TodoList({
  todoTitle,
  completed,
}: {
  todoTitle: string;
  completed: boolean;
}) {
  return <li className={completed ? "strike-through" : ""}>{todoTitle}</li>;
}
