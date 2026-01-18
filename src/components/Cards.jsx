import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Buttons from "./Buttons";
import { useEffect, useState } from "react";

const Cards = () => {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAction = () => {
    if (text.trim() === "") return;

    if (editId) {
      const updatedTodos = todos.map((item) =>
        item.id === editId ? { ...item, text: text } : item
      );
      setTodos(updatedTodos);
      setEditId(null);
    } else {
      const newTodo = { id: Date.now(), text: text };
      setTodos([...todos, newTodo]);
    }
    setText("");
  };

  const startEdit = (todo) => {
    setText(todo.text);
    setEditId(todo.id);
  };

  
  const deleteTodo = (id) => {
    
    const filteredTodos = todos.filter((item) => item.id !== id);
    setTodos(filteredTodos);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-800 p-4">
      <Card className="w-96 rounded-2xl text-white bg-gray-900 border-none shadow-2xl">
        <CardHeader>
          <CardTitle className="text-center text-2xl mb-2 text-blue-400">Todo App</CardTitle>
          <CardDescription className="flex flex-col gap-3">
            <input
              className="text-white p-2 rounded-md border-2 border-blue-500 outline-none"
              placeholder="Kuch likhein..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <Buttons
              name={editId ? "Update Task" : "Add Task"}
              onClick={handleAction}
              className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded-lg"
            />
          </CardDescription>
        </CardHeader>

        <CardContent className="max-h-64 overflow-y-auto">
          {todos.length === 0 ? (
            <p className="text-center text-gray-500 text-sm">List khali hai!</p>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className="bg-gray-800 p-3 my-2 rounded-lg flex justify-between items-center border border-gray-700"
              >
                <span className="text-sm font-medium">{todo.text}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(todo)}
                    className="text-xs bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded-md font-bold"
                  >
                    Edit
                  </button>
                  
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md font-bold"
                  >
                    Del
                  </button>
                </div>
              </div>
            ))
          )}
        </CardContent>

        <CardFooter className="text-center text-xs text-gray-400">
           Productivity App 🚀
        </CardFooter>
      </Card>
    </div>
  );
};

export default Cards;