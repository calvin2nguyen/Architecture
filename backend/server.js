import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

const songs = [
  { id: 1, title: "Blinding Lights", artist: "The Weeknd" },
  { id: 2, title: "Starboy", artist: "The Weeknd" },
  { id: 3, title: "HUMBLE", artist: "Kendrick Lamar" },
  { id: 4, title: "N95", artist: "Kendrick Lamar" }
];

app.get("/api/search", (req, res) => {
  const query = req.query.q?.toLowerCase() || "";

  const results = songs.filter(song =>
    song.title.toLowerCase().includes(query)
  );

  res.json(results);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});