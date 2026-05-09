import { findSongs } from "../services/searchService.js";

export function searchSongs(req, res) {
  const query = req.query.q || "";

  const results = findSongs(query);

  res.json(results);
}