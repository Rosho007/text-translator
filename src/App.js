import { useState } from "react";

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "mr", name: "Marathi" },
  { code: "hi", name: "Hindi" },
  { code: "fr", name: "French" },
  { code: "es", name: "Spanish" },
];

function App() {
  const [text, setText] = useState("");
  const [translated, setTranslated] = useState("");
  const [fromLang, setFromLang] = useState("en");
  const [toLang, setToLang] = useState("mr");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const swapLanguages = () => {
    setFromLang(toLang);
    setToLang(fromLang);
    setText(translated);
    setTranslated(text);
  };

  const translate = async () => {
    if (!text.trim()) {
      setError("Please type some text first.");
      return;
    }
    if (fromLang === toLang) {
      setError("Choose two different languages.");
      return;
    }

    setLoading(true);
    setError("");
    setTranslated("");

    try {
      const res = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${fromLang}&tl=${toLang}&dt=t&q=${encodeURIComponent(text)}`
      );
      const data = await res.json();
      // Joins every sentence, so long text is not cut off
      const result = data[0].map((part) => part[0]).join("");
      setTranslated(result);
    } catch (e) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const selectClass =
    "p-2.5 rounded-xl border-2 border-pink-200 text-base focus:outline-none focus:border-pink-400";

  return (
    <div className="min-h-screen bg-pink-100 flex justify-center items-start p-5">
      <div className="bg-white w-full max-w-lg p-6 rounded-3xl shadow-xl text-center">
        <h1 className="text-3xl font-bold text-pink-600 mb-4">🌍 Text Translator</h1>

        <div className="flex justify-center items-center gap-3 my-4">
          <select value={fromLang} onChange={(e) => setFromLang(e.target.value)} className={selectClass}>
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>{l.name}</option>
            ))}
          </select>

          <button
            onClick={swapLanguages}
            title="Swap languages"
            className="text-xl px-3 py-1 rounded-full hover:bg-pink-100"
          >
            ⇄
          </button>

          <select value={toLang} onChange={(e) => setToLang(e.target.value)} className={selectClass}>
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>{l.name}</option>
            ))}
          </select>
        </div>

        <textarea
          placeholder="Type here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-28 p-3 rounded-xl border-2 border-pink-200 text-base resize-none focus:outline-none focus:border-pink-400"
        />

        <button
          onClick={translate}
          disabled={loading}
          className="bg-pink-600 hover:bg-pink-700 disabled:bg-pink-300 disabled:cursor-not-allowed text-white text-lg px-8 py-3 rounded-full mt-4"
        >
          {loading ? "Translating..." : "Translate"}
        </button>

        {error && <p className="text-red-600 mt-3">{error}</p>}

        <div className="bg-pink-50 mt-5 p-4 rounded-2xl text-left min-h-[60px]">
          <h3 className="font-semibold text-gray-700 mb-1">Translation:</h3>
          <p className="text-gray-800 whitespace-pre-wrap">{translated}</p>
        </div>
      </div>
    </div>
  );
}

export default App;