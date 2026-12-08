import { invoke } from "@tauri-apps/api/core";
import { useState } from "react";
const App = () => {

  const [message,setMessage]=useState("");
  const [name, setName] = useState("");
  const [age,setAge]=useState(0);
  const [result,setResult]=useState("");


  const greetRust=async()=>{
    const res=await invoke("greet",{name:"Alex"});

    setMessage(res as string);
  }

  const processData=async()=>{
    const res=await invoke<string>("process_data",{
      name:name,
      age:age,
    })

    setResult(res as string);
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
    </div>
  )
}

export default App