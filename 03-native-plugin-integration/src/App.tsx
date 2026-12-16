import { isPermissionGranted, requestPermission, sendNotification } from "@tauri-apps/plugin-notification";
import { useState } from "react";

const App = () => {

  const [status,setStatus]=useState("Ready");
  const [loading, setLoading]=useState(false);

  const handleNotification=async()=>{
    try{
      setLoading(true);
      setStatus("checking notification permission...");

      let permissionGranted=await isPermissionGranted();

      if(!permissionGranted){
        const permission =await requestPermission();
        permissionGranted=permission==="granted";;
      }


      if(!permissionGranted){
        setStatus("Notificaiotn permission denied!");
        return;
      }

      sendNotification({
        title:"Hello from Tauri!",
        body:"Your first native notfiication is working! hooo hoo haha",
      });

      setStatus("Notificaition sent successfully!")
    }catch(err){
      console.error("Notification Error:",err);
      setStatus(`Error: ${String(err)}`);
    }finally{
      setLoading(false);
    }
  }
  return (
    <main style={{ padding: "40px", textAlign: "center" }}>
      <h1>Tauri Native Plugin Demo</h1>

      <p>Project 3: Notification Plugin</p>

      <button
        onClick={handleNotification}
        disabled={loading}
      >
        {loading ? "Sending..." : "Send Notification"}
      </button>

      <p>Status: {status}</p>
    </main>
  )
}

export default App