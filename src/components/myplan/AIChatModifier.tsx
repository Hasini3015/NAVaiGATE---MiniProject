import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Send, Bot, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface Props {
  onModify: (request: string) => Promise<void>;
  loading: boolean;
}

const AIChatModifier = ({ onModify, loading }: Props) => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I can help you customize your selected plan. Tell me what changes you'd like — swap activities, change hotels, adjust timing, add experiences, or anything else!",
    },
  ]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const msg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: msg }]);

    await onModify(msg);

    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: "✅ Plan updated! Check the changes above. Want anything else modified?" },
    ]);
  };

  return (
    <div className="glass-card p-5">
      <h3 className="font-display text-lg font-bold text-foreground mb-3 flex items-center gap-2">
        <MessageSquare className="h-5 w-5 text-primary" /> Modify with AI
      </h3>

      <div className="max-h-48 overflow-y-auto space-y-2 mb-3 scrollbar-hide">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-2 ${m.role === "user" ? "justify-end" : ""}`}
          >
            {m.role === "assistant" && <Bot className="h-4 w-4 text-primary mt-1 shrink-0" />}
            <p
              className={`text-xs px-3 py-2 rounded-xl max-w-[80%] ${
                m.role === "user"
                  ? "bg-primary/20 text-foreground"
                  : "bg-secondary/60 text-muted-foreground"
              }`}
            >
              {m.content}
            </p>
            {m.role === "user" && <User className="h-4 w-4 text-muted-foreground mt-1 shrink-0" />}
          </motion.div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="e.g. Replace river rafting with a spa day..."
          disabled={loading}
          className="flex-1 px-4 py-2.5 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm disabled:opacity-50"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || loading}
          className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all disabled:opacity-50"
        >
          {loading ? (
            <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
};

export default AIChatModifier;
