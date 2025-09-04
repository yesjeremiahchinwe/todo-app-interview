import { useState } from "react";
import { useTodos } from "../hooks/useTodo";
import TodoCard from "./Todo";

const TodoList = () => {
  const { state, dispatch } = useTodos();
    const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
  });
  const [error, setError] = useState("");

  const handleSubit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    setSuccessMessage("");

    const newTodo = {
      title: formData.title,
      completed: false,
      userId: 1,
      id: Math.floor(Math.random() * 10000)
    };

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos",
        {
          method: "POST",
          body: JSON.stringify(newTodo),
          headers: {
            "Content-type": "application/json; charset=UTF-8",
          },
        }
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      dispatch({ type: "ADD_TODO", payload: newTodo });
      setSuccessMessage("Todo added successfully!");
      setFormData({ title: "" });
    } catch (error) {
      console.error("Error:", error);
      setError("Failed to add todo. Please try again.");
    }
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }; 

  return (
    <div className="todo-list">
      <h1>Add Todo</h1>
       <form onSubmit={handleSubit}>
        <div className="form-group">
          <label htmlFor="title">Todo Body</label>
          <textarea
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <button type="submit" className="form-btn" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>

        {successMessage && <p className="success">{successMessage}</p>}
        {error && <p className="error">{error}</p>}
      </form>

      {state?.todos?.map((todo: any) => (
        <TodoCard key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
