import { useEffect, useState, useRef } from "react";
import { Bot, MessageCircle, Send, Trash2, X } from "lucide-react";
import { APIsRequestService } from "../Services/APIsRequestService";

const getSessionId = () => {
  const key = "portfolio-ai-session-v2";
  let value = localStorage.getItem(key);
  if (!value) { value = crypto.randomUUID(); localStorage.setItem(key, value); }
  return value;
};

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [config, setConfig] = useState(null);
  const [visitorEmail, setVisitorEmail] = useState("");
  const [feedbackState, setFeedbackState] = useState("");
  const sessionId = getSessionId();

const launcherRef = useRef(null);

  useEffect(() => {
    APIsRequestService.GetAIHistoryAPI(sessionId).then((response) => response.json()).then((payload) => setMessages(payload.data?.messages || [])).catch(() => {});
    APIsRequestService.GetAIConfigAPI().then((response) => response.json()).then((payload) => setConfig(payload.data || null)).catch(() => {});
  }, [sessionId]);

  useEffect(() => {
    const handleKeydown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleKeydown);
    return () => document.removeEventListener("keydown", handleKeydown);
  }, [open]);

  const send = async (event) => {
    event?.preventDefault();
    const value = message.trim();
    if (!value || busy) return;
    if (config && !config.configured) { setError("AI is not configured on the server."); return; }
    setMessage(""); setError(""); setMessages((current) => [...current, { role: "user", content: value }]); setBusy(true);
    try {
      const response = await APIsRequestService.SendAIMessageAPI(sessionId, value);
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || payload.message || "Assistant unavailable");
      setMessages((current) => [...current, { role: "assistant", content: payload.data.reply }]);
    } catch (requestError) { setError(requestError.message); } finally { setBusy(false); }
  };

  const sendFeedback = async () => {
    if (busy || !messages.some((item) => item.role === "assistant") || feedbackState === "sending") return;
    const email = visitorEmail.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError("Please enter a complete email like name@example.com, or leave the email field blank");
      return;
    }
    setFeedbackState("sending"); setError("");
    try {
      const response = await APIsRequestService.SendAIFeedbackAPI(sessionId, email);
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || payload.message || "Unable to send feedback");
      setFeedbackState("sent");
    } catch (requestError) { setFeedbackState(""); setError(requestError.message); }
  };

  const clear = async () => { await APIsRequestService.ClearAIHistoryAPI(sessionId); setMessages([]); setFeedbackState(""); setError(""); };
  const questions = ["Why should I hire Jackson?", "What are his strongest skills?", "Which services can help my project?", "Tell me about his education and certificates."];

  return <>
    <button onClick={() => setOpen(true)} ref={launcherRef} className="fixed bottom-8 md:bottom-10 right-6 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-2xl hover:bg-green-700" aria-label="Open AI assistant"><MessageCircle /></button>
    {open && <div className="fixed bottom-5 right-5 z-[100] flex h-[min(82vh,650px)] w-[min(92vw,400px)] flex-col overflow-hidden rounded-3xl border border-green-100 bg-white shadow-2xl">
      <header className="flex items-center justify-between bg-green-600 p-4 text-white"><div className="flex items-center gap-2"><Bot size={20} /><div><h2 className="font-bold">Portfolio Assistant</h2><p className="text-xs text-green-200">{config?.configured ? "Ready to help you hire" : "Configuration check"}</p></div></div><div className="flex gap-2"><button onClick={clear} title="Clear conversation"><Trash2 size={17} /></button><button onClick={() => { setOpen(false); launcherRef.current?.focus(); }} title="Close"><X size={19} /></button></div></header>
      <div className="flex-1 space-y-3 overflow-y-auto bg-gray-50 p-4">
        {config && !config.configured && <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">The assistant is offline because the backend AI provider is not configured.</div>}
        {messages.length === 0 && <div className="space-y-3 py-6 text-center text-sm text-gray-500"><p className="font-semibold text-gray-700">Ask about the portfolio</p>{questions.map((question) => <button key={question} onClick={() => setMessage(question)} className="block w-full rounded-xl border bg-white px-3 py-2 text-left hover:border-green-400">{question}</button>)}</div>}
        {messages.map((item, index) => <div key={`${item.createdAt || "message"}-${index}`} className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${item.role === "user" ? "ml-auto bg-green-600 text-white" : "border bg-white text-gray-700"}`}>{item.content}</div>)}
        {busy && <div className="rounded-2xl border bg-white px-3 py-2 text-sm text-gray-500">Preparing a helpful answer…</div>}
        {error && <p className="rounded-xl bg-red-50 p-3 text-xs text-red-600">{error}</p>}
        {messages.some((item) => item.role === "assistant") && !busy && <div className="rounded-2xl border border-green-100 bg-green-50 p-3"><p className="text-xs font-semibold text-green-800">Would you like Jackson to follow up?</p><p className="mt-1 text-[11px] text-green-700">Send this conversation as a private lead brief about your need.</p><input type="email" value={visitorEmail} onChange={(event) => setVisitorEmail(event.target.value)} placeholder="Your email (optional)" title="Use a format like name@example.com, or leave blank" className="mt-2 w-full rounded-lg border border-green-200 bg-white px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-green-400" /><button type="button" onClick={sendFeedback} disabled={feedbackState === "sending" || feedbackState === "sent"} className="mt-2 w-full rounded-lg bg-green-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-60">{feedbackState === "sent" ? "Sent to Jackson" : feedbackState === "sending" ? "Sending…" : "Send feedback to Jackson"}</button></div>}
      </div>
      <form onSubmit={send} className="flex gap-2 border-t p-3"><input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask about skills, work, or hiring…" className="flex-1 rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-green-400" /><button disabled={busy || config?.configured === false} className="rounded-xl bg-green-600 p-3 text-white disabled:opacity-50" aria-label="Send message"><Send size={17} /></button></form>
    </div>}
  </>;
}
