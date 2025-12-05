import {useEffect, useState,useRef} from "react"
function App() {
  // to store chat message with initial "hello from server"
  const [messages,setMessages]=useState([]);
// @ts-ignore
  const wsRef=useRef()// ref to store websocket connection
// @ts-ignore
  const inputRef=useRef();//input field reference to directly get the value of input box

  useEffect(()=>{//connect to server once the page mounts on the screen
    // to create new socket connection to  websocket server
    const ws=new WebSocket("ws://localhost:8080");

    // on getting a mssg from server
    ws.onmessage=(event)=>{
      setMessages(m=>[...m,event.data]);//pick old mssgs and add new one
    }
    wsRef.current=ws;//to be displayed on screen 

    // only when connection opens , send mssg to join red room
    ws.onopen=()=>{
      ws.send(JSON.stringify({
          type:"join",
          payload:{
            roomId:"red"
          }
      }))
    }
    // cleanup :close socket when component unmounts
    return()=>{
      ws.close()
    }
  },[])
  return (
  <div className="h-screen w-screen flex items-center justify-center bg-gray-200">

    {/* Chat Container */}
    <div className="bg-black border border-gray-500 h-[80vh] w-[70vw] rounded-lg flex flex-col overflow-hidden">

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, i) => (
          <div key={i} className="flex">
            <span className="bg-white text-black rounded px-4 py-2">
              {message}
            </span>
          </div>
        ))}
      </div>

      {/* Input + Button */}
      <div className="w-full bg-gray-900 p-3 flex gap-2">
        <input
          ref={inputRef}
          id="message"
          className="flex-1 p-3 bg-gray-200 rounded outline-none"
        />

        <button
          onClick={() => {
            const message = inputRef.current?.value;
            wsRef.current.send(
              JSON.stringify({
                type: "chat",
                payload: { message: message }
              })
            );
            inputRef.current.value = "";
          }}
          className="bg-purple-600 text-white px-5 py-3 rounded"
        >
          Send
        </button>
      </div>

    </div>
  </div>
)
}

export default App
