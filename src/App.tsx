import { useState } from "react";

function App() {
  const [letter, setLetter] = useState("");
  const [unlockDate, setUnlockDate] = useState("");
  const [sealed, setSealed] = useState(false);
  const tomorrow = new Date(Date.now() + 86400000).toLocaleDateString("en-CA");

  if (sealed) {
    return <h2>Your promise is sealed until {unlockDate} 🔒</h2>;
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSealed(true);
      }}
    >
      <h1>Promise to Myself</h1>
      <p>
        <textarea
          rows={8}
          cols={40}
          required
          value={letter}
          placeholder="Dear future me..."
          onChange={(e) => setLetter(e.target.value)}
        />
      </p>
      <p>
        Open on:{" "}
        <input
          type="date"
          required
          min={tomorrow}
          value={unlockDate}
          onChange={(e) => setUnlockDate(e.target.value)}
        />
      </p>
      <button type="submit">Seal my promise</button>
    </form>
  );
}

export default App;
