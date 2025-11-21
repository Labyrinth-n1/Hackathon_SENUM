import React, { useState } from "react";

const Chatbot: React.FC = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("https://oluyewo-ia.onrender.com/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });
      const data = await res.json();
      const key = Object.keys(data)[0];
      setResult(data[key]);
    } catch {
      setResult({ error: "Erreur lors de la vérification." });
    }

    setLoading(false);
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start p-4 bg-gray-50">
      <div className="w-full max-w-2xl bg-white shadow-xl rounded-3xl p-8 border border-gray-100 mt-10">
        <h1 className="text-3xl font-semibold text-gray-800 text-center mb-4">
          TruthTracker 🔍
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Vérifiez une rumeur en un clic — simple, rapide et fiable.
        </p>

        <div className="flex flex-col gap-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Entrez une rumeur…"
            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none min-h-[120px]"
          />

          <button
            onClick={handleVerify}
            disabled={!input || loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl text-lg font-medium hover:bg-blue-700 transition disabled:bg-gray-300"
          >
            {loading ? "Analyse en cours…" : "Vérifier la rumeur"}
          </button>
        </div>

        {/* RESULT */}
        {result && !loading && (
          <div className="mt-6 p-5 rounded-xl border border-gray-200 bg-gray-50">
            {result.error ? (
              <p className="text-red-500">{result.error}</p>
            ) : (
              <>
                <div
                  className={`inline-block px-4 py-2 rounded-full font-semibold text-white mb-3 ${
                    result.verdict === "FAUX" ? "bg-red-500" : "bg-green-500"
                  }`}
                >
                  {result.verdict === "FAUX" ? "❌ Rumeur fausse" : "✔️ Rumeur vraie"}
                </div>

                <p className="text-gray-700">
                  <strong>Score de véracité :</strong>{" "}
                  {(result.score_veracite * 100).toFixed(0)}%
                </p>

                <p className="text-gray-700 mt-2">
                  <strong>Explication :</strong> {result.explication}
                </p>

                <div className="mt-3">
                  <strong className="text-gray-800">Sources utilisées :</strong>
                  <ul className="list-disc pl-6 mt-1 text-sm text-blue-600">
                    {result.sources_utilisees.map((src: string, i: number) => (
                      <li key={i}>
                        <a
                          href={src}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          {src}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-gray-700 mt-3">
                  <strong>Recommandation :</strong> {result.recommandation}
                </p>
              </>
            )}
          </div>
        )}

        {loading && (
          <div className="flex justify-center mt-6">
            <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chatbot;
