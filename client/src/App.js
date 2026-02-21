import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

export default function App() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);
  const recognitionRef = useRef(null);

  const send = async (textOverride) => {
    const text = textOverride || msg;
    if (!text) return;

    setChat(prev => [...prev, { role: "user", text }]);

    try {
      const res = await axios.post("http://localhost:5000/api/ask", {
        message: text
      });
      const reply = res.data.reply;
      setChat(prev => [...prev, { role: "jarvis", text: reply }]);
      speak(reply);
    } catch (e) {
      setChat(prev => [...prev, { role: "jarvis", text: "Server error" }]);
    }
    setMsg("");
  };

  const speak = (text) => {
    const utter = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utter);
  };

  useEffect(() => {
    if (!("webkitSpeechRecognition" in window)) return;

    const rec = new window.webkitSpeechRecognition();
    rec.continuous = true;
    rec.interimResults = false;
    rec.lang = "en-US";

    rec.onresult = (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.toLowerCase();

      if (transcript.includes("jarvis")) {
        const cleaned = transcript.replace("jarvis", "").trim();
        if (cleaned.length > 0) send(cleaned);
      }
    };

    rec.onerror = () => rec.start();
    rec.onend = () => rec.start();

    rec.start();
    recognitionRef.current = rec;
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h2>Jarvis</h2>

      <div style={{ height: 360, overflow: "auto", border: "1px solid #ddd", padding: 10 }}>
        {chat.map((c, i) => (
          <div key={i}>
            <b>{c.role}:</b> {c.text}
          </div>
        ))}
      </div>

      <input
        value={msg}
        onChange={e => setMsg(e.target.value)}
        placeholder="Type or say 'Jarvis ...'"
        style={{ width: "70%", padding: 8 }}
      />
      <button onClick={() => send()}>Send</button>
    </div>
  );
}
