import { useEffect, useReducer, type ReactNode } from "react";
import { TodoContextData } from "../hooks/useTodo";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { StateType } from "../context/types";

const initialState = {
  todos: [],
};

const todoReducer = (state: any, action: any) => {
  switch (action.type) {
    case "SET_TODOS":
      return { ...state, todos: action.payload };
    case "ADD_TODO":
      return { ...state, todos: [action.payload, ...state.todos] };
    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo: any) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };
    case "REMOVE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo: any) => todo.id !== action.payload),
      };
    case "REORDER_TODOS": {
      const { draggedId, targetId } = action.payload;
      const todos = [...state.todos];

      const draggedIndex = todos.findIndex((t) => t.id === draggedId);
      const targetIndex = todos.findIndex((t) => t.id === targetId);

      if (draggedIndex === -1 || targetIndex === -1) return state;

      const [draggedTodo] = todos.splice(draggedIndex, 1);
      todos.splice(targetIndex, 0, draggedTodo);

      return { ...state, todos };
    }

    default:
      return state;
  }
};

const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [persistedState, setPersistedState] = useLocalStorage<StateType>(
    "todos",
    initialState
  );
  const [state, dispatch] = useReducer(todoReducer, persistedState);

  // Sync reducer state -> localStorage
  useEffect(() => {
    setPersistedState(state);
  }, [state, setPersistedState]);

  useEffect(() => {
    // only fetch if there are no persisted todos
    if (persistedState.todos.length === 0) {
      const fetchTodos = async () => {
        try {
          const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos?_limit=5"
          );
          const data = await response.json();
          dispatch({ type: "SET_TODOS", payload: data });
        } catch (error) {
          console.error("Failed to fetch todos:", error);
        }
      };

      fetchTodos();
    }
  }, [persistedState.todos.length]);

  return (
    <TodoContextData.Provider
      value={{
        state,
        dispatch,
      }}
    >
      {children}
    </TodoContextData.Provider>
  );
};

export default TodoProvider;
