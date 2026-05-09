import { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState([]);

  async function searchSongs() {
    const response = await fetch(
      `http://localhost:5000/api/search?q=${query}`
    );

    const data = await response.json();
    setSongs(data);
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Soundwaves</h1>

      <input
        type="text"
        placeholder="Search song..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={searchSongs}>
        Search
      </button>

      <div>
        {songs.map(song => (
          <div key={song.id}>
            <h3>{song.title}</h3>
            <p>{song.artist}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;