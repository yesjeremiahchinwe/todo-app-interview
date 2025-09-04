import { createContext } from "react";

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

// export interface TodoContextType extends Todo {
//   todos: Todo[];
//   addTodo: (text: string) => void;
//   toggleTodo: (id: number) => void;
//   removeTodo: (id: number) => void;
// }


export interface StateType {
  todos: Todo[];
}

export type TodoAction =
  | { type: "ADD_TODO"; payload: string }
  | { type: "TOGGLE_TODO"; payload: number }
  | { type: "REMOVE_TODO"; payload: number };

export const TodoContextData = createContext<any>({});
