import { createContext, useContext, useState, ReactNode } from 'react';

export type Todo = {
  id: number;
  text: string;
  done: boolean;
};

type TodoContextType = {
  todos: Todo[];
  addTodo: (text: string) => void;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
};

const TodoContext = createContext<TodoContextType | null>(null);

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [nextId, setNextId] = useState(1);

  const addTodo = (text: string) => {
    setTodos(prev => [...prev, {id: nextId, text, done: false}]);
    setNextId(n => n + 1);
  };

  const toggleTodo = (id: number) => {
    setTodos(prev => prev.map(t => 
      (t.id === id ? {...t, done: !t.done} : t)
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, deleteTodo }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
    const context = useContext(TodoContext);
    if (!context) throw new Error('useTodos must be inside TodoProvider');
    return context;
}