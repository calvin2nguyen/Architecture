import { songs } from "../data/songs.js";

export function findSongs(query) {
  const searchTerm = query.toLowerCase();

  return songs.filter(song =>
    song.title.toLowerCase().includes(searchTerm) ||
    song.artist.toLowerCase().includes(searchTerm)
  );
}