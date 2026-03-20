import express from "express";
import { parseQuery } from "./utils/parser.js";
import { checkAvailability } from "./utils/availability.js";
import { generateSuggestions } from "./utils/suggestions.js";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.send("Bino Smart Query Engine 🚀");
});

app.post("/process", (req, res) => {
  const { query } = req.body;

  if (!query) {
    return res.status(400).json({ error: "Query is required" });
  }

  // Step 1: Parse
  const parsed = parseQuery(query);

  // Step 2: Check availability
  const availability = checkAvailability(parsed);

  // Step 3: If unavailable → suggest alternatives
  let suggestions = null;
  if (!availability.available) {
    suggestions = generateSuggestions(parsed);
  }

  return res.json({
    original_query: query,
    parsed,
    availability,
    suggestions,
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
