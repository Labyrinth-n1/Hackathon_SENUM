import React, { useEffect, useRef, useState } from "react";

/**
 * Chatbot.tsx
 * - Couleur principale : #00bf63
 * - Taille de police modérée
 * - Animations légères
 * - Scroll automatique vers le bas
 * - Logs pour debug de la réponse API
 *
 * NOTE: j'utilise l'image que tu as uploadée comme logo (local path).
 * Path utilisé : /mnt/data/ee3b07a1-0445-4c79-bf02-a0c2ac8265dd.png
 *
 * Dépendances recommandées : TailwindCSS (pour classes utilisées).
 */

const PRIMARY = "#00bf63";

type Message = {
  sender: "user" | "bot";
  text: string | null;
  data?: any;
};

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  // auto scroll to bottom when messages change
  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text) return;

    // push user message
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("https://oluyewo-ia.onrender.com/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      // debug: log status
      console.debug("API status:", res.status, res.statusText);

      // if non-ok, try to read text body
      if (!res.ok) {
        const textBody = await res.text();
        console.error("API error body:", textBody);
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "❌ Erreur serveur : " + res.status },
        ]);
        setLoading(false);
        return;
      }

      const data = await res.json();
      console.debug("API returned:", data);

      // figure out content shape: if object with single key -> use its value
      let content = data;
      if (data && typeof data === "object") {
        const keys = Object.keys(data);
        if (keys.length === 1) content = data[keys[0]];
      }

      // if content seems to be a string, push plain text; if structured, push data
      if (typeof content === "string") {
        setMessages((prev) => [...prev, { sender: "bot", text: content }]);
      } else {
        setMessages((prev) => [...prev, { sender: "bot", text: null, data: content }]);
      }
    } catch (err) {
      console.error("Network/Fetch error:", err);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "❌ Une erreur réseau est survenue. Vérifiez la console." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!loading) sendMessage();
    }
  };

  return (
    <div className="w-full h-screen flex flex-col bg-gray-50 text-gray-800" style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: "14px" }}>
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 md:px-8 py-3 bg-white/80 backdrop-blur-sm shadow-sm border-b">
        <div className="flex items-center gap-3">
          {/* logo: using uploaded image path */}
          
          <div>
            <div className="text-sm font-semibold" style={{ color: "#0f172a" }}>
              Oluyewo
            </div>
            <div className="text-xs text-gray-500">Vérificateur de rumeurs</div>
          </div>
        </div>

        <nav className="flex items-center gap-4">
          <a href="/" className="text-sm hover:text-[rgb(0,191,99)] transition">Accueil</a>
          <a href="/about" className="text-sm hover:text-[rgb(0,191,99)] transition">À propos</a>
          <a href="/contact" className="text-sm hover:text-[rgb(0,191,99)] transition">Contact</a>
          <button
            onClick={() => window.location.reload()}
            className="ml-2 px-3 py-1 rounded-md border text-sm"
            style={{ borderColor: PRIMARY }}
          >
            Recharger
          </button>
        </nav>
      </header>

      {/* fancy background shapes (subtle) */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <svg className="w-full h-full" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={PRIMARY} stopOpacity="0.06" />
              <stop offset="100%" stopColor="#00a86b" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#g)" />
          {/* floating circle */}
          <circle cx="85%" cy="12%" r="120" fill={PRIMARY} fillOpacity="0.04" />
          <circle cx="20%" cy="85%" r="200" fill={PRIMARY} fillOpacity="0.02" />
        </svg>
      </div>

      {/* Chat area */}
      <main className="flex-1 flex flex-col max-w-4xl mx-auto w-full" style={{ padding: "18px 14px" }}>
        <div className="flex-1 overflow-auto rounded-2xl p-4 md:p-6 bg-white/70 backdrop-blur-sm border border-gray-100 shadow-sm" ref={listRef}>
          <div className="flex flex-col gap-4">
            {messages.length === 0 && (
              <div className="text-center py-12">
                <h2 className="text-lg font-semibold" style={{ color: "#0f172a" }}>Salut 👋</h2>
                <p className="mt-2 text-sm text-gray-500 max-w-xl mx-auto">
                  Écris une rumeur dans la barre en bas et clique sur <strong>Lancer</strong>. Le système analysera la rumeur et retournera un verdict clair, des sources et une recommandation.
                </p>

                <div className="mt-6 inline-flex gap-2 items-center justify-center">
                  <span className="px-3 py-2 rounded-full text-xs bg-[rgb(0,191,99)]/12 text-[rgb(0,191,99)] border border-[rgb(0,191,99)]/12">Rapide</span>
                  <span className="px-3 py-2 rounded-full text-xs bg-gray-100 text-gray-600">FIABLE</span>
                  <span className="px-3 py-2 rounded-full text-xs bg-gray-100 text-gray-600">IA</span>
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                {msg.sender === "user" ? (
                  <div className="max-w-[72%] bg-[rgb(0,191,99)] text-white px-4 py-2 rounded-2xl rounded-br-none shadow-md animate-fade-in-right" style={{ fontSize: "14px", lineHeight: 1.4 }}>
                    {msg.text}
                  </div>
                ) : (
                  <div className="max-w-[78%] bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-bl-none shadow-sm animate-fade-in-left" style={{ fontSize: "14px", lineHeight: 1.45 }}>
                    {/* bot plain text */}
                    {msg.text && <p className="text-gray-800">{msg.text}</p>}

                    {/* structured data */}
                    {msg.data && (
                      <div className="mt-1 space-y-3 text-gray-700">
                        <div className="flex items-center gap-3">
                          <div className="px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ backgroundColor: msg.data?.verdict === "FAUX" ? "#ff6b6b" : PRIMARY }}>
                            {msg.data?.verdict === "FAUX" ? "❌ Rumeur fausse" : "✔️ Rumeur vraie"}
                          </div>
                          <div className="text-xs text-gray-500">Score : <span className="font-semibold text-gray-700">{typeof msg.data?.score_veracite === "number" ? `${Math.round(msg.data.score_veracite * 100)}%` : "N/A"}</span></div>
                        </div>

                        {msg.data?.explication && (
                          <div>
                            <div className="text-sm font-medium text-gray-800">Explication</div>
                            <div className="text-sm text-gray-600 mt-1" style={{ whiteSpace: "pre-line" }}>{msg.data.explication}</div>
                          </div>
                        )}

                        {Array.isArray(msg.data?.sources_utilisees) && (
                          <div>
                            <div className="text-sm font-medium text-gray-800">Sources</div>
                            <div className="flex flex-wrap gap-2 mt-2">
                              {msg.data.sources_utilisees.map((src: string, idx: number) => (
                                <a
                                  key={idx}
                                  href={src}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[13px] px-3 py-1 rounded-lg border bg-[rgba(0,191,99,0.06)] border-[rgba(0,191,99,0.12)] text-[rgb(0,120,60)] hover:shadow-md transition"
                                  style={{ color: "rgb(0,120,60)" }}
                                >
                                  🔗 Source {idx + 1}
                                </a>
                              ))}
                            </div>
                          </div>
                        )}

                        {msg.data?.recommandation && (
                          <div>
                            <div className="text-sm font-medium text-gray-800">Recommandation</div>
                            <div className="text-sm text-gray-600 mt-1">{msg.data.recommandation}</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* typing indicator */}
            {loading && (
              <div className="flex justify-start items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border" style={{ borderColor: PRIMARY }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <circle cx="6" cy="12" r="2" fill="#b7b7b7" className="animate-bounce" />
                    <circle cx="12" cy="12" r="2" fill="#b7b7b7" className="animate-bounce delay-150" />
                    <circle cx="18" cy="12" r="2" fill="#b7b7b7" className="animate-bounce delay-300" />
                  </svg>
                </div>
                <div className="bg-white border px-4 py-2 rounded-2xl shadow-sm">
                  <div className="text-sm text-gray-600">Analyse en cours…</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Input area */}
        <div className="mt-4 bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Écris une rumeur à vérifier et appuie sur Entrée..."
            className="flex-1 px-4 py-3 rounded-lg border border-gray-100 focus:outline-none focus:ring-2"
            style={{
              fontSize: "14px",
              borderColor: "#eef5ef",
              boxShadow: "inset 0 1px 0 rgba(16,24,40,0.02)",
            }}
            disabled={loading}
          />

          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className="px-4 py-2 rounded-lg font-semibold transition transform active:scale-95"
            style={{
              background: PRIMARY,
              color: "#fff",
              boxShadow: "0 6px 18px rgba(0,191,99,0.14)",
            }}
          >
            {loading ? "Analyse…" : "Lancer"}
          </button>
        </div>

        {/* small footer under chat */}
        <div className="mt-3 text-center text-xs text-gray-400">
          Powered by TruthTracker • Les sources sont fournies lorsque possible.
        </div>
      </main>

      {/* CSS animations inline for quick usage (Tailwind utilities plus custom) */}
      <style jsx>{`
        .animate-fade-in-right {
          animation: fadeInRight 350ms ease;
        }
        .animate-fade-in-left {
          animation: fadeInLeft 350ms ease;
        }
        @keyframes fadeInRight {
          from {
            transform: translateY(6px) translateX(10px);
            opacity: 0;
          }
          to {
            transform: translateY(0) translateX(0);
            opacity: 1;
          }
        }
        @keyframes fadeInLeft {
          from {
            transform: translateY(6px) translateX(-10px);
            opacity: 0;
          }
          to {
            transform: translateY(0) translateX(0);
            opacity: 1;
          }
        }
        .animate-bounce {
          animation: bounceDots 1s infinite;
        }
        .animate-bounce.delay-150 {
          animation-delay: 0.15s;
        }
        .animate-bounce.delay-300 {
          animation-delay: 0.3s;
        }
        @keyframes bounceDots {
          0% { transform: translateY(0); opacity: 0.5; }
          40% { transform: translateY(-6px); opacity: 1; }
          80% { transform: translateY(0); opacity: 0.6; }
          100% { transform: translateY(0); opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default Chatbot;
