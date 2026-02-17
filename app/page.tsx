"use client"
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {

  const [list, setList] = useState<Todo[]>([]);

  const [input, setInput] = useState("")

  useEffect(()=>{
    const saveData = localStorage.getItem("todo");

    if(saveData){
      const parsedData = JSON.parse(saveData);
      setList(parsedData);
    }
  },[]);

  useEffect(()=>{
    localStorage.setItem("todo", JSON.stringify(list));
  }, [list]);

  const addTodo = () => {

    if (input.trim() === "") return;

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: input,
    }

    setList([...list, newTodo]);

    setInput("");
  }

  const deleteTodo = (id: string) => {
    const filterdList = list.filter((todo) => {
      return todo.id !== id;
    });

    setList(filterdList)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div>
          <h1>ToDo</h1>
          <input type="text"
            placeholder="Enter Task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            className="cursor-pointer"
            onClick={addTodo}>
            Add
          </button>


          <ul>
            {list.map((todo) => (
              <li key={todo.id}>
                {todo.text}

                <button
                className="cursor-pointer  px-5"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>

        </div>
      </main>
    </div>
  );
}
