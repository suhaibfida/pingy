import "./App.css";
import { useEffect, useRef, useState } from "react";

function App() {
  const [ws, setws] = useState<WebSocket | null>(null);
  const inputref = useRef<HTMLInputElement | null>(null);
  function message() {
    if (ws && ws.readyState === WebSocket.OPEN && inputref.current) {
      ws.send(inputref.current?.value);
      inputref.current.value = "";
    } else {
      console.log("websocket is not open");
    }
  }
  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    setws(ws);
    ws.onmessage = (ev) => {
      console.log(ev.data);
    };
  }, []);
  return (
    <>
      <input ref={inputref} type="text" placeholder="type you message"></input>
      <button onClick={message}>send</button>
    </>
  );
}

export default App;
