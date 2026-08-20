import React, { useState } from "react";
import {useEffect} from "react";
import Editor from "react-simple-code-editor";
import { highlight, languages } from "prismjs/components/prism-core";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import "prismjs/themes/prism.css";

export default function App() {
  const [users,setusers] = useState([])
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
    .then((response)=> response.json())
    .then((data) => {
      setusers(data);
      setLoading(false);
    })
    .catch((error) => {
      setError(true);
      setLoading(true);
    })
  },[]);


  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>Something went wrong</h2>;
  }

  return (
    <div>
      <h1>USER LIST</h1>
      <ul>
      {users.map((user) => (
        <li key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </li>
      ))}
      </ul>
    </div>
  );
}
