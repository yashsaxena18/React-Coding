import React, { useState } from "react";
import Editor from "react-simple-code-editor";
import { highlight, languages } from "prismjs/components/prism-core";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import "prismjs/themes/prism.css";

export default function App() {
  const [input,setInput] = useState("")
  const [todos,setTodos] = useState([])

  const addTodo = () => {
    if(input.trim() === ""){
      return;
    }

    setTodos((prevTodos) => [...prevTodos , input])
    setInput("")
  }

  const deletetodo=(indextodelete) => {
    setTodos((prevTodos) => prevTodos.filter((_,index) => index !== indextodelete))
  }

  return (
    <div>
      <h1>TODO LIST</h1>

      <input type="text" value={input} placeholder="enter the todo" 
         onChange = {(e) => setInput(e.target.value)}
      />
      <button onClick={addTodo}>Add</button>

      <ul >
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => deletetodo(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
