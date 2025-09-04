import { createContext, useContext } from "react";

export const TodoContextData = createContext<any>(null);

export const useTodos = () => {
  const context = useContext(TodoContextData);
  if (!context) {
    throw new Error("useTodos must be used within a TodoProvider");
  }
  return context;
};