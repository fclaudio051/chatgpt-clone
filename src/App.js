import { useState } from "react";

import "./styles/App.css";
import "./styles/reset.css";

import { makeRequest } from "./api/api";

import { SideMenu } from "./components/SideMenu/SideMenu";
import { ChatMessage } from "./components/ChatMessage/ChatMessage";

function App() {
  const [input, setInput] = useState("");
  const [chatlog, setChatlog] = useState([
    { user: "gpt", message: "Olá, eu sou a Gemine. Como posso ajudar?" },
  ]);

  async function handleSubmit(e) {
    e.preventDefault();

    let response = await makeRequest(input);

    setChatlog([
      ...chatlog,
      { user: "me", message: input },
      { user: "gpt", message: response.result },
    ]);

    setInput("");
  }

  const handleNewChat = () => {
    setChatlog([
      { user: "gpt", message: "Olá, eu sou a Gemine. Como posso ajudar?" },
    ]);
  };

  return (
    <div className="App">
      <SideMenu handleNewChat={handleNewChat} />
      <section className="chatbox">
        <div className="chat-log">
          {chatlog.map((message, index) => (
            <ChatMessage key={index} message={message} />
          ))}
        </div>

        <div className="chat-input-holder">
          <form onSubmit={handleSubmit}>
            <input
              rows="1"
              className="chat-input-textarea"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Digite sua mensagem"
            />
          </form>
        </div>
      </section>
    </div>
  );
}

export default App;
