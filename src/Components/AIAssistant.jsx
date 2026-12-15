import { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, Trash2, X } from "lucide-react";
import { APIsRequestService } from "../Services/APIsRequestService";

const getSessionId = () => {
  const key = "portfolio-ai-session-v2";
  let value = localStorage.getItem(key);
  if (!value) {
    value = crypto.randomUUID();
    localStorage.setItem(key, value);
  }
  return value;
};

const suggestedQuestions = [
  "What kinds of applications does Jackson build?",
  "Which technologies are used in his projects?",
  "How can I discuss a project?",
];

export default function AIAssistant() {
  const [sessionId] = useState(getSessionId);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [config, setConfig] = useState(null);
  const [visitorEmail, setVisitorEmail] = useState("");
  const [feedbackState, setFeedbackState] = useState("");
  const launcherRef = useRef(null);
  const inputRef = useRef(null);
  const transcriptRef = useRef(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      APIsRequestService.GetAIHistoryAPI(sessionId).then((response) => response.json()),
      APIsRequestService.GetAIConfigAPI().then((response) => response.json()),
    ]).then(([history, status]) => {
      if (!active) return;
      setMessages(history.data?.messages || []);
      setConfig(status.data || null);
    }).catch(() => {});
    return () => { active = false; };
  }, [sessionId]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (transcriptRef.current) transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
  }, [messages, busy, open]);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const send = async (event) => {
    event?.preventDefault();
    const value = message.trim();
    if (!value || busy) return;
    if (config && !config.configured) {
      setError("The portfolio assistant is not configured right now.");
      return;
    }

    setMessage("");
    setError("");
    setMessages((current) => [...current, { role: "user", content: value }]);
    setBusy(true);
    try {
      const response = await APIsRequestService.SendAIMessageAPI(sessionId, value);
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || payload.message || "Assistant unavailable");
      setMessages((current) => [...current, { role: "assistant", content: payload.data.reply }]);
    } catch (requestError) {
      setError(requestError.message || "The assistant could not respond.");
    } finally {
      setBusy(false);
    }
  };

  const sendFeedback = async () => {
    if (busy || !messages.some((item) => item.role === "assistant") || feedbackState === "sending") return;
    const email = visitorEmail.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError("Enter a valid email address, or leave the field blank.");
      return;
    }
    setFeedbackState("sending");
    setError("");
    try {
      const response = await APIsRequestService.SendAIFeedbackAPI(sessionId, email);
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || payload.message || "Unable to send follow-up request");
      setFeedbackState("sent");
    } catch (requestError) {
      setFeedbackState("");
      setError(requestError.message || "Unable to send follow-up request.");
    }
  };

  const clear = async () => {
    try {
      const response = await APIsRequestService.ClearAIHistoryAPI(sessionId);
      if (!response.ok) throw new Error("Unable to clear this conversation");
      setMessages([]);
      setFeedbackState("");
      setError("");
    } catch (requestError) {
      setError(requestError.message || "Unable to clear this conversation.");
    }
  };

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen(true)}
        className="ai-launcher"
        aria-label="Open portfolio assistant"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <MessageCircle size={22} aria-hidden="true" /><span>Ask about my work</span>
      </button>

      {open && (
        <section className="ai-panel" role="dialog" aria-modal="false" aria-labelledby="ai-panel-title">
          <header className="ai-header">
            <div className="ai-header__identity">
              <span className="ai-header__icon"><Bot size={20} aria-hidden="true" /></span>
              <div>
                <h2 id="ai-panel-title">Portfolio assistant</h2>
                <p>{config?.configured ? "Ask about skills, projects, and services" : "Assistant availability"}</p>
              </div>
            </div>
            <div className="ai-header__actions">
              <button type="button" onClick={clear} aria-label="Clear conversation"><Trash2 size={18} aria-hidden="true" /></button>
              <button type="button" onClick={() => { setOpen(false); launcherRef.current?.focus(); }} aria-label="Close assistant"><X size={20} aria-hidden="true" /></button>
            </div>
          </header>

          <div className="ai-transcript" ref={transcriptRef} aria-live="polite" aria-relevant="additions text">
            {config && !config.configured && <p className="ai-status">The assistant is unavailable while its provider is not configured.</p>}
            {messages.length === 0 && (
              <div className="ai-suggestions">
                <p>What would you like to know?</p>
                {suggestedQuestions.map((question) => (
                  <button key={question} type="button" onClick={() => setMessage(question)}>{question}</button>
                ))}
              </div>
            )}
            {messages.map((item, index) => (
              <p key={`${item.createdAt || "message"}-${index}`} className={`ai-message ${item.role === "user" ? "ai-message--user" : "ai-message--assistant"}`}>
                <span className="ai-message__role">{item.role === "user" ? "You" : "Assistant"}</span>
                {item.content}
              </p>
            ))}
            {busy && <p className="ai-message ai-message--assistant">Preparing a response…</p>}
            {error && <p className="ai-error" role="alert">{error}</p>}
            {messages.some((item) => item.role === "assistant") && (
              <div className="ai-follow-up">
                <p>Would you like Jackson to follow up?</p>
                <label htmlFor="ai-visitor-email">Your email (optional)</label>
                <input id="ai-visitor-email" type="email" autoComplete="email" value={visitorEmail} onChange={(event) => setVisitorEmail(event.target.value)} placeholder="name@example.com" />
                <button type="button" onClick={sendFeedback} disabled={feedbackState === "sending" || feedbackState === "sent"}>
                  {feedbackState === "sent" ? "Request sent" : feedbackState === "sending" ? "Sending…" : "Request a follow-up"}
                </button>
              </div>
            )}
          </div>

          <form onSubmit={send} className="ai-composer">
            <label className="sr-only" htmlFor="ai-message">Ask about the portfolio</label>
            <input ref={inputRef} id="ai-message" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask about projects or skills…" maxLength={12000} />
            <button type="submit" disabled={busy || config?.configured === false || !message.trim()} aria-label="Send message"><Send size={18} aria-hidden="true" /></button>
          </form>
        </section>
      )}
    </>
  );
}
