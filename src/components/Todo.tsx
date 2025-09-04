import type { Todo } from "../context/types";
import { useTodos } from "../hooks/useTodo";

const TodoCard = ({ todo }: { todo: Todo }) => {
  const { dispatch } = useTodos();

  const handleToggle = (id: number) => {
    dispatch({ type: "TOGGLE_TODO", payload: id });
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ completed: !todo.completed }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => response.json())
      .then((json) => console.log(json))
      .catch((error) => console.error("Error updating todo:", error));
  };

  const handleDelete = async (id: number) => {
    dispatch({ type: "REMOVE_TODO", payload: id });
    try {
      await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        method: "DELETE",
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          console.log(`Todo with id ${id} deleted`);
        })
        .catch((error) => console.error("Error deleting todo:", error));
    } catch (error) {
      console.error("Error:", error);
    }
  };

  // Drag Handlers
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData("todoId", todo.id.toString());
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const draggedId = Number(e.dataTransfer.getData("todoId"));
    if (draggedId !== todo.id) {
      dispatch({
        type: "REORDER_TODOS",
        payload: { draggedId, targetId: todo.id },
      });
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); // necessary to allow drop
  };

  return (
    <div
      className="todo-item"
      draggable
      onDragStart={handleDragStart}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <h4>{todo.title}</h4>
      <div className="todo-actions">
        <div onClick={() => handleToggle(todo.id)} className="checkbox-wrapper">
          <label htmlFor="checkBox">
            {todo.completed ? "Completed" : "Mark as completed"}
          </label>
          <input type="checkbox" checked={todo.completed} />
        </div>

        <div onClick={() => handleDelete(todo.id)}>
          <button>Delete</button>
        </div>
      </div>
    </div>
  );
};

export default TodoCard;
