import React, { useEffect, useState } from "react";
import SignalRService from "../Services/SignalRService";

function Chat() {

  const [messages, setMessages] = useState([]);

  useEffect(() => {

    SignalRService.startConnection();

    SignalRService.onMessage((msg) => {
      setMessages(prev => [...prev, msg]);
    });

    return () => {
      SignalRService.stopConnection();
    };

  }, []);

  const [text, setText] = useState("");

const send = () => {
  SignalRService.sendMessage("WebUser", text);
  setText("");
};

  return (
    <div style={{ width: "400px", margin: "auto" }}>
      <h3>Telegram Live Chat</h3>

      <div
        style={{
          border: "1px solid gray",
          height: "300px",
          overflowY: "auto",
          padding: "10px"
        }}
      >
        {messages.map((msg, index) => (
          <div key={index}>
            <b>{msg.user}</b>: {msg.message}
          </div>
        ))}
      </div>

      <div style={{ marginTop: "10px" }}>
  <input
    value={text}
    onChange={(e) => setText(e.target.value)}
    placeholder="Type message"
  />

  <button onClick={send}>Send</button>
</div>

    </div>
  );
}

export default Chat;