import { useState } from "react";

const customDictionary = {
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example"
};

function App() {
  const [text, setText] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);

    // If empty input → remove suggestion
    if (!value.trim()) {
      setSuggestion("");
      return;
    }

    const words = value.split(/\s+/);

    for (let word of words) {
      const lowerWord = word.toLowerCase();

      if (customDictionary[lowerWord]) {
        setSuggestion(
          `Did you mean: ${customDictionary[lowerWord]}?`
        );
        return; // stop at first wrong word
      }
    }

    // If no wrong words
    setSuggestion("");
  };

  return (
    <div>
      <h1>Spell Check and Auto-Correction</h1>

      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Enter text..."
      />

      {suggestion && <p>{suggestion}</p>}
    </div>
  );
}

export default App;