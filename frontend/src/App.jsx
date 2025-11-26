import React, { useState } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  async function sendMessage() {
    const response = await fetch("http://localhost:8080/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });

    const data = await response.json();

    setMessages(prev => [
      ...prev,
      { user: "you", text: input },
      { user: "ai", text: data.reply },
    ]);

    setInput("");
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>ChatGPT Clone</h1>

      <div style={{
        border: "1px solid #ccc",
        padding: 10,
        height: 300,
        overflowY: "scroll",
        marginBottom: 10
      }}>
        {messages.map((m, i) => (
          <div key={i}>
            <b>{m.user}:</b> {m.text}
          </div>
        ))}
      </div>

      <input
      value={input}
      onChange={e => setInput(e.target.value)}
      onKeyDown={e => {
        if (e.key === "Enter") {
          e.preventDefault();   // prevents accidental form submission
          sendMessage();
        }
      }}
      style={{ width: "80%" }}
    />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;
