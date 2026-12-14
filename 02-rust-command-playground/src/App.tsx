import { invoke } from "@tauri-apps/api/core";
import { useState } from "react";
const App = () => {

  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);
  const [result, setResult] = useState("");
  const [total, setTotal] = useState(0);

  const greetRust = async () => {
    const res = await invoke("greet", { name: "Alex" });

    setMessage(res as string);
  }

  const processData = async () => {
    const res: string = await invoke<string>("process_data", {
      name,age
    })

    setResult(res as string);
  }

  const calculateData = async () => {
    const total = await invoke<number>("calculate_total", {
      price: 19.0,
      quantity: 3
    })

    setTotal(total);
  }
  return (
    <div>
      <h1>Rust Command Playground</h1>
      <div>
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label>Age:</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
        />
      </div>

      <button onClick={processData}>
        Process with Rust
      </button>

      <h3>Rust Response:</h3>
      <p>{result}</p>

      <button onClick={calculateData}>
        Calculate Total
      </button>

      <button onClick={greetRust}>
        Greet from Rust
      </button>

      <p>{message}</p>
      <p>Total: {total}</p>
    </div>
  )
}

export default App