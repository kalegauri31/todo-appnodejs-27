import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const API = "http://localhost:5000/api/todos";

  useEffect(() => {
    axios.get(API).then(res => setTodos(res.data));
  }, []);

  const addTodo = async () => {
    if (!text) return;
    const res = await axios.post(API, { text });
    setTodos([...todos, res.data]);
    setText("");
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);
    setTodos(todos.filter(t => t._id !== id));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>ToDo App</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      
      <button onClick={addTodo}>Add</button>

      {todos.map(todo => (
        <div key={todo._id}>
          {todo.text}
          <button onClick={() => deleteTodo(todo._id)}></button>
        </div>
        
      ))}
    </div>
  );
}

export default App;